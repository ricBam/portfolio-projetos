import olistOverview from '../assets/images/olist-dashboard-overview.png';
import olistMap from '../assets/images/olist-dashboard-map.png';
import olistSeverity from '../assets/images/olist-severity-curve.png';
import cyclisticChart from '../assets/images/cyclistic-chart-rides-by-day.png';
import schipholAirport from '../assets/images/schiphol-airport.avif';
import leetcodeBadge from '../assets/images/leetcode-sql50-badge.png';

const projects = [
  {
    slug: 'olist-ecommerce',
    name: 'Análise de Atrasos de Entrega no Olist E-commerce',
    description:
      'SQL/DuckDB sobre 100 mil+ pedidos, quantificando R$1,35M em receita em risco por atraso de entrega.',
    category: 'Análise Exploratória de Dados',
    dataset: 'Olist Brazilian E-Commerce (Kaggle, 100 mil+ pedidos)',
    date: 'Julho de 2026',
    tags: ['SQL', 'DuckDB', 'Power BI', 'Tableau'],
    githubUrl: 'https://github.com/ricBam/olist-ecommerce-analysis',
    demoUrl:
      'https://public.tableau.com/app/profile/ricardo.borges.almeida.moraes/viz/Projeto_ecommerce_atraso/Painel1',
    featured: true,
    images: [olistOverview, olistMap, olistSeverity],
    overview: [
      'Análise de mais de 100 mil pedidos do e-commerce brasileiro Olist, investigando a relação entre atraso na entrega e satisfação do cliente. Consultas em SQL sobre DuckDB para segmentar pedidos por status de entrega, região e categoria de produto.',
      'O resultado quantifica o risco de receita associado a atrasos: R$1,35M em pedidos concentrados nas regiões e categorias com maior taxa de atraso. Dashboard interativo (Tableau e Power BI) traduz a análise em visualizações acionáveis para decisão de negócio.',
    ],
    features: [
      {
        title: 'SQL/DuckDB sobre dataset real',
        description: 'Consultas complexas sobre mais de 100 mil pedidos, sem pré-tratamento de curso.',
      },
      {
        title: 'Dashboard interativo',
        description: 'Versões em Tableau Public e Power BI, com mapa de atraso por região.',
      },
      {
        title: 'Impacto de negócio quantificado',
        description: 'R$1,35M em receita em risco identificado e comunicado com recomendação de ação.',
      },
    ],
  },
  {
    slug: 'cyclistic-bike-share',
    name: 'Cyclistic Bike-Share: Capstone Google Data Analytics',
    description:
      'Python (Pandas, Matplotlib, Seaborn) sobre 6,12M viagens; 5 visualizações e 3 recomendações de marketing.',
    category: 'Capstone, Google Data Analytics',
    dataset: 'Divvy Bike-Share trip data (6,12M viagens)',
    date: 'Julho de 2026',
    tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/ricBam/cyclistic-bike-share-analysis',
    demoUrl: null,
    featured: false,
    images: [cyclisticChart],
    overview: [
      'Capstone do Google Data Analytics Professional Certificate: análise de 6,12 milhões de viagens de bike-share em Chicago, comparando comportamento entre membros anuais e ciclistas casuais.',
      'Identifiquei diferenças de padrão de uso (duração, dia da semana, tipo de bicicleta) e um segmento de ciclistas casuais com perfil próximo ao de membros, candidato natural para campanha de conversão. Entregue com 5 visualizações e 3 recomendações de marketing.',
    ],
    features: [
      {
        title: 'Pipeline Python completo',
        description: 'Limpeza e análise com Pandas sobre 6,12M linhas, visualizações com Matplotlib/Seaborn.',
      },
      {
        title: 'Segmento de conversão identificado',
        description: 'Isolei o grupo de casuais com maior probabilidade de virar membro anual.',
      },
    ],
  },
  {
    slug: 'schiphol-etl-pipeline',
    name: 'Pipeline de ETL de Voos do Aeroporto de Schiphol',
    description:
      'Pipeline de ETL em Python que extrai, transforma e carrega dados diários de voos a partir da API pública da Schiphol.',
    category: 'Engenharia de Dados (ETL)',
    dataset: 'Schiphol Public API (voos, companhias aéreas, aeronaves, destinos)',
    date: 'Março de 2026',
    tags: ['Python', 'Pandas', 'Requests', 'ETL'],
    githubUrl: 'https://github.com/ricBam/schiphol-etl-pipeline',
    demoUrl: null,
    featured: false,
    images: [schipholAirport],
    overview: [
      'Pipeline de ETL em Python construído durante a trilha de engenharia de dados da Asimov Academy, consumindo a API pública da Schiphol para extrair dados diários de voos, companhias aéreas, tipos de aeronave e destinos.',
      'Arquitetura modular em quatro etapas (extração, transformação, carga e orquestração): trata a paginação dinâmica da API, achata estruturas JSON aninhadas, padroniza datas para UTC e exporta os resultados em CSV prontos para análise.',
    ],
    features: [
      {
        title: 'Extração com paginação dinâmica',
        description: 'Autenticação via API e navegação automática pelas páginas de resposta, com log de execução.',
      },
      {
        title: 'Transformação estruturada',
        description: 'Achatamento de listas/dicionários aninhados e padronização de datas para UTC.',
      },
      {
        title: 'Arquitetura modular',
        description: 'Extração, transformação, carga e orquestração separadas em módulos Python independentes.',
      },
    ],
  },
  {
    slug: 'sql-estudos',
    name: 'SQL Estudos',
    description: 'Repositório de exercícios SQL organizados por tópico, com 18 queries destacadas.',
    category: 'Repositório de Estudo',
    dataset: '—',
    date: 'Junho de 2026',
    tags: ['SQL'],
    githubUrl: 'https://github.com/ricBam/SQL_estudos',
    demoUrl: null,
    featured: false,
    images: [leetcodeBadge],
    overview: [
      'Repositório de prática de SQL organizado por tópico (joins, window functions, CTEs, agregações), construído em paralelo ao LeetCode SQL 50 e aos cursos de fundamentos de dados.',
      'README estruturado por tópico com 18 queries destacadas, cada uma com o problema que resolve e o raciocínio por trás da solução, não só o código.',
    ],
    features: [
      {
        title: 'Organizado por tópico',
        description: 'README navegável por categoria de query (joins, window functions, CTEs, agregações).',
      },
      {
        title: '18 queries destacadas',
        description: 'Cada query documentada com o problema e o raciocínio da solução, não só o SQL puro.',
      },
    ],
  },
];

export default projects;
