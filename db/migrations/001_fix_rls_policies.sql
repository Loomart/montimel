-- MIGRATION 001: fix RLS policies
-- Only needed if db/supabase_schema.sql was already run on the database
-- BEFORE this fix. A fresh database should just run db/supabase_schema.sql.
-- Run it in the Supabase SQL editor. It is safe to run more than once.

BEGIN;

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Remove the old policies (some were recursive) before recreating them
DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Admins can manage profiles" ON profiles;
DROP POLICY IF EXISTS "Public categories are viewable by everyone" ON categories;
DROP POLICY IF EXISTS "Active categories are viewable by everyone" ON categories;
DROP POLICY IF EXISTS "Admin can manage categories" ON categories;
DROP POLICY IF EXISTS "Public products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Active products are viewable by everyone" ON products;
DROP POLICY IF EXISTS "Admin can manage products" ON products;
DROP POLICY IF EXISTS "Users can view own orders" ON orders;
DROP POLICY IF EXISTS "Admins can manage all orders" ON orders;
DROP POLICY IF EXISTS "Users can view own order items" ON order_items;
DROP POLICY IF EXISTS "Admins can manage order items" ON order_items;
DROP POLICY IF EXISTS "Settings are public" ON site_settings;
DROP POLICY IF EXISTS "Admin can update settings" ON site_settings;

-- Helper: is the current user an admin?
-- SECURITY DEFINER lets it read profiles without going through RLS, which avoids
-- the "infinite recursion detected in policy" error that happens when a policy
-- on profiles queries profiles itself.
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- Profiles: users read/update their own profile, admins manage all
CREATE POLICY "Users can view own profile"
ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can manage profiles"
ON profiles FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Users may only change their own contact fields, never role or email.
-- Without this, any user could promote themselves to admin.
REVOKE UPDATE ON profiles FROM authenticated, anon;
GRANT UPDATE (full_name, phone, address) ON profiles TO authenticated;

-- Categories: public read of active ones, admin write
CREATE POLICY "Active categories are viewable by everyone"
ON categories FOR SELECT USING (is_active OR public.is_admin());

CREATE POLICY "Admin can manage categories"
ON categories FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Products: public read of active ones, admin write
CREATE POLICY "Active products are viewable by everyone"
ON products FOR SELECT USING (is_active OR public.is_admin());

CREATE POLICY "Admin can manage products"
ON products FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Orders: users see their own orders, admins manage all.
-- Orders are created on the server (checkout flow), not directly by the browser.
CREATE POLICY "Users can view own orders"
ON orders FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage all orders"
ON orders FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Order items: users see items of their own orders, admins manage all
CREATE POLICY "Users can view own order items"
ON order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid())
);

CREATE POLICY "Admins can manage order items"
ON order_items FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

-- Site settings: public read, admin write
CREATE POLICY "Settings are public"
ON site_settings FOR SELECT USING (true);

CREATE POLICY "Admin can update settings"
ON site_settings FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (new.id, new.email, new.raw_user_meta_data->>'full_name', 'customer');
  RETURN new;
END;
$$;

COMMIT;
