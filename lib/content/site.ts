/**
 * Textos do site institucional.
 *
 * Tudo o que está aqui é texto provisório: a cooperativa deve rever e
 * substituir pelos seus próprios textos, números e contactos reais.
 */

export const site = {
  name: 'Montimel',
  tagline: 'Cooperativa de Apicultores do Alto Tâmega',
  legalName: 'Montimel – Cooperativa de Apicultores do Alto Tâmega, CRL',
  description:
    'A Montimel junta os apicultores do Alto Tâmega para recolher, cuidar e enfrascar o seu mel, levando-o do campo à sua mesa com origem garantida.',
  contact: {
    email: 'montimelcrl@sapo.pt',
    phone: '+351 276 346 440',
    address: ['Av. Dr. Manuel Chaves Sobrinho de Morais, 21', 'Valpaços', 'Portugal'],
    mapUrl: 'https://maps.app.goo.gl/rY68Mrf2Np4ytP3j7',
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
    image: '/images/processo-1-entrega.jpg',
    alt: 'Apicultor junto às colmeias',
  },
  {
    title: 'Análise e controlo de qualidade',
    text: 'Retiramos amostras de cada lote para verificar a humidade, a pureza e as características do mel antes de o aceitar.',
    image: '/images/processo-2-analise.jpg',
    alt: 'Apicultor a verificar um quadro de favo',
  },
  {
    title: 'Repouso e decantação',
    text: 'O mel descansa em maturadores para que as impurezas e o ar subam naturalmente, sem aquecimentos que lhe tirem qualidades.',
    image: '/images/processo-3-decantacao.jpg',
    alt: 'Mel a escorrer do maturador',
  },
  {
    title: 'Filtragem',
    text: 'Uma filtragem suave retira restos de cera e partículas, mantendo o pólen e o sabor próprios de cada mel.',
    image: '/images/processo-4-filtragem.jpg',
    alt: 'Mel a passar pelo filtro',
  },
  {
    title: 'Enfrascamento',
    text: 'O mel é enfrascado na nossa sala de embalamento, com regras de higiene e segurança alimentar.',
    image: '/images/processo-5-enfrascamento.jpg',
    alt: 'Mel a ser vertido num frasco',
  },
  {
    title: 'Rotulagem e lote',
    text: 'Cada frasco recebe o rótulo com o número de lote, para que se saiba sempre de onde veio aquele mel.',
    image: '/images/processo-6-rotulagem.jpg',
    alt: 'Frascos de mel de várias cores numa prateleira',
  },
  {
    title: 'Do armazém à sua mesa',
    text: 'Os frascos seguem para lojas, restaurantes e clientes, levando consigo o trabalho de todos os apicultores da cooperativa.',
    image: '/images/processo-7-mesa.jpg',
    alt: 'Mel a escorrer de uma colher de mel para um frasco',
  },
]

/** Exemplos mostrados enquanto a base de dados não tiver produtos. */
export const sampleHoneys = [
  {
    name: 'Mel multifloral',
    description: 'Mel de flores silvestres da região, de sabor equilibrado e aroma suave.',
    weight: '500 g',
    image_url: '/images/mel-multifloral.jpg',
    alt: 'Favo de mel cheio de mel dourado',
  },
  {
    name: 'Mel de urze',
    description: 'Escuro e intenso, com notas amargas e um final prolongado.',
    weight: '500 g',
    image_url: '/images/mel-urze.jpg',
    alt: 'Abelhão numa flor de urze',
  },
  {
    name: 'Mel de rosmaninho',
    description: 'Claro e delicado, com aroma floral marcado.',
    weight: '250 g',
    image_url: '/images/mel-rosmaninho.jpg',
    alt: 'Abelha num campo de rosmaninho em flor',
  },
]

/**
 * Fotografias provisórias do Unsplash (licença Unsplash: uso livre, sem
 * atribuição obrigatória). Não são da cooperativa: substituir por
 * fotografias próprias quando existirem.
 */
export const photoCredits = [
  { file: 'apicultor-quadro.jpg', author: 'alexandr Kornienko', url: 'https://unsplash.com/photos/BjRIDX3KHfI' },
  { file: 'apicultores-grupo.jpg', author: 'Douglas Raggio', url: 'https://unsplash.com/photos/vZGvVTO1pIg' },
  { file: 'frasco-favo.jpg', author: 'Arwin Neil Baichoo', url: 'https://unsplash.com/photos/yQzrDgU-KAI' },
  { file: 'processo-1-entrega.jpg', author: 'Jean Woloszczyk', url: 'https://unsplash.com/photos/7bSM-I8pP4U' },
  { file: 'processo-2-analise.jpg', author: 'Vitaly Gariev', url: 'https://unsplash.com/photos/0K9yfCe-yx4' },
  { file: 'processo-3-decantacao.jpg', author: 'Vitaly Gariev', url: 'https://unsplash.com/photos/bWso5d2Drlo' },
  { file: 'processo-4-filtragem.jpg', author: 'Vitaly Gariev', url: 'https://unsplash.com/photos/Dbbd36lhqk4' },
  { file: 'processo-5-enfrascamento.jpg', author: 'Tim Broadbent', url: 'https://unsplash.com/photos/YyxhUOgckcI' },
  { file: 'processo-6-rotulagem.jpg', author: 'Josip Ivanković', url: 'https://unsplash.com/photos/Y_3UR9KTTAg' },
  { file: 'processo-7-mesa.jpg', author: 'Benyamin Bohlouli', url: 'https://unsplash.com/photos/Rcj302Npzis' },
  { file: 'mel-multifloral.jpg', author: 'Giorgio Trovato', url: 'https://unsplash.com/photos/pY6B1RkFdfQ' },
  { file: 'mel-urze.jpg', author: 'Damon Carr', url: 'https://unsplash.com/photos/CWDbHLFAbFc' },
  { file: 'mel-rosmaninho.jpg', author: 'Abide Studios', url: 'https://unsplash.com/photos/bpVbdxIR4KU' },
]
