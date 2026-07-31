// barWidth controla só o comprimento visual da barra — o usuário nunca
// forneceu percentuais reais de autoavaliação, então a UI exibe `level`
// (texto qualitativo), nunca um número.
const skills = [
  { name: 'Python & SQL', level: 'Avançado', barWidth: 90 },
  { name: 'Power BI & DAX', level: 'Avançado', barWidth: 90 },
  { name: 'ETL (Pipelines de Dados)', level: 'Avançado', barWidth: 90 },
  { name: 'BigQuery / Cloud', level: 'Intermediário', barWidth: 60 },
  { name: 'Git', level: 'Intermediário', barWidth: 60 },
];

export default skills;
