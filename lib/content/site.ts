/**
 * Textos do site institucional.
 *
 * Tudo o que está aqui é texto provisório: a cooperativa deve rever e
 * substituir pelos seus próprios textos, números e contactos reais.
 */

export const site = {
  name: 'Montimel',
  tagline: 'Cooperativa de apicultores',
  description:
    'A Montimel junta os apicultores da região para recolher, cuidar e enfrascar o seu mel, levando-o do campo à sua mesa com origem garantida.',
  contact: {
    email: 'geral@exemplo.pt',
    phone: '+351 200 000 000',
    address: ['Rua de Exemplo, 1', '0000-000 Localidade', 'Portugal'],
    hours: 'Segunda a sexta, das 9h00 às 17h00',
  },
}

export const nav = [
  { href: '/', label: 'Início' },
  { href: '/quem-somos', label: 'Quem somos' },
  { href: '/o-processo', label: 'Do apicultor ao frasco' },
  { href: '/os-nossos-meis', label: 'Os nossos méis' },
  { href: '/contactos', label: 'Contactos' },
]

export const values = [
  {
    title: 'Origem garantida',
    text: 'Cada frasco vem de apiários da região e pode ser seguido até ao lote que o originou.',
  },
  {
    title: 'Força coletiva',
    text: 'Juntos, os apicultores partilham equipamento, conhecimento e acesso a mercados que sozinhos não alcançariam.',
  },
  {
    title: 'Respeito pela abelha',
    text: 'Defendemos práticas apícolas que protegem as colónias e a paisagem de onde vem o mel.',
  },
]

export const processSteps = [
  {
    title: 'O apicultor entrega o mel',
    text: 'Os apicultores trazem o mel dos seus apiários à cooperativa. Cada entrega é pesada e registada com a origem e a data.',
  },
  {
    title: 'Análise e controlo de qualidade',
    text: 'Retiramos amostras de cada lote para verificar a humidade, a pureza e as características do mel antes de o aceitar.',
  },
  {
    title: 'Repouso e decantação',
    text: 'O mel descansa em maturadores para que as impurezas e o ar subam naturalmente, sem aquecimentos que lhe tirem qualidades.',
  },
  {
    title: 'Filtragem',
    text: 'Uma filtragem suave retira restos de cera e partículas, mantendo o pólen e o sabor próprios de cada mel.',
  },
  {
    title: 'Enfrascamento',
    text: 'O mel é enfrascado na nossa sala de embalamento, com regras de higiene e segurança alimentar.',
  },
  {
    title: 'Rotulagem e lote',
    text: 'Cada frasco recebe o rótulo com o número de lote, para que se saiba sempre de onde veio aquele mel.',
  },
  {
    title: 'Do armazém à sua mesa',
    text: 'Os frascos seguem para lojas, restaurantes e clientes, levando consigo o trabalho de todos os apicultores da cooperativa.',
  },
]

/** Exemplos mostrados enquanto a base de dados não tiver produtos. */
export const sampleHoneys = [
  {
    name: 'Mel multifloral',
    description: 'Mel de flores silvestres da região, de sabor equilibrado e aroma suave.',
    weight: '500 g',
  },
  {
    name: 'Mel de urze',
    description: 'Escuro e intenso, com notas amargas e um final prolongado.',
    weight: '500 g',
  },
  {
    name: 'Mel de rosmaninho',
    description: 'Claro e delicado, com aroma floral marcado.',
    weight: '250 g',
  },
]
