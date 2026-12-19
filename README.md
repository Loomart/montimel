# Montimel - Site da cooperativa

Site da Montimel, cooperativa de apicultores: apresenta a cooperativa, o seu propósito e o processo do apicultor ao frasco, com uma montra dos méis. A venda online (pagamento só por MB WAY) vem numa fase posterior.

Os textos do site estão em `lib/content/site.ts` e são provisórios.

## 🛠️ Características Principais
- **Next.js 13+**: Com foco em Server Components
- **TypeScript**: Desenvolvimento tipado rigoroso
- **Supabase**: Banco de dados PostgreSQL com autenticação e segurança integrada
- **Tailwind CSS**: Design responsivo e moderno

## 📦 Estrutura do Projeto
```
/app                    # Rotas e layouts Next.js
/components            # Componentes reutilizáveis
    /ui                # Componentes básicos (Buttons, Inputs)
    /features         # Componentes complexos com lógica de negócio
/lib                   # Clientes externos (Supabase, Stripe)
/hooks                 # Hooks personalizados
/types                 # Definições TypeScript globais
/services              # Lógica de negócio e API calls

```

## 🛠️ Instalação & Execução
1. Clone o repositório:
   ```bash
   git clone <repositorio-monti>
   ```

2. Instale as dependências:
   ```bash
   npm install
   # ou
   yarn install
   ```

3. Copie `.env.example` para `.env.local` e preencha com os dados do Supabase (sem isto, as páginas públicas funcionam com conteúdo de exemplo)

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   # ou
   yarn dev