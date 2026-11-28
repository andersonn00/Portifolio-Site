export const AREAS = [
  { slug: 'linguagens', nome: 'Linguagens' },
  { slug: 'humanas', nome: 'Ciências Humanas' },
  { slug: 'naturezas', nome: 'Ciências da Natureza' },
  { slug: 'matematica', nome: 'Matemática' },
  { slug: 'informatica', nome: 'Itinerário de Informática' },
];

export const TIPOS = [
  { valor: 'projeto', nome: 'Projetos desenvolvidos' },
  { valor: 'codigo', nome: 'Códigos produzidos' },
  { valor: 'foto', nome: 'Registros fotográficos' },
  { valor: 'video', nome: 'Vídeos' },
  { valor: 'relatorio', nome: 'Relatórios técnicos' },
  { valor: 'aprendizado', nome: 'Aprendizagens construídas' },
  { valor: 'competencia', nome: 'Competências desenvolvidas' },
  { valor: 'autoavaliacao', nome: 'Autoavaliação' },
];

export function nomeDoTipo(valor) {
  for (let i = 0; i < TIPOS.length; i++) {
    if (TIPOS[i].valor === valor) {
      return TIPOS[i].nome;
    }
  }
  return valor;
}

export function tiposDaArea(slug) {
  if (slug === 'informatica') {
    return TIPOS;
  }
  return TIPOS.filter(function (tipo) {
    return tipo.valor !== 'codigo';
  });
}