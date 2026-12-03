const conteudo = [
  'Estudo da Crase - casos obrigatórios.',
  'Estudo da Crase - casos obrigatórios.',
  'A Semana de Arte Moderna - contexto histórico.',
  'A Semana de Arte Moderna - contexto histórico.',
  'Atividade de fixação sobre casos obrigatórios de crase.',
  'Produção de texto argumentativo : D1 .',
  'Produção de texto argumentativo : D1 .',
  'Denotação e conotação .',
  'Figuras de linguagem : as figuras de palavras.',
  'Figuras de linguagem : as figuras de palavras.',
  'Atividades de fixação sobre A Semana de Arte Moderna .',
  'Atividades de fixação sobre A Semana de Arte Moderna .',
  'Atividade de fixação sobre denotação e conotação.',
  'Primeira fase do Modernismo - contexto histórico.',
  'Primeira fase do Modernismo - contexto histórico.',
  'Produção de texto argumentativo .',
  'Produção de texto argumentativo .',
  'Atividade de fixação sobre figuras de palavras.',
  'Características da primeira fase do Modernismo.',
  'Características da primeira fase do Modernismo.',
  'Figuras de pensamento .',
  'Figuras de pensamento .',
  'Análise de poesias de Oswald de Andrade.',
  'Produção literária da primeira fase do Modernismo : Mário de Andrade e Oswald de Andrade.',
  'Produção literária da primeira fase do Modernismo : Mário de Andrade e Oswald de Andrade.',
  'Produção de texto argumentativo : D2 .',
  'Produção de texto argumentativo : D2 .',
  'Figuras de sintaxe.',
  'Figuras de sintaxe.',
  'Atividades de fixação sobre figuras de sintaxe.',
  'Atividades de fixação sobre figuras de sintaxe.',
  'Prosa da primeira fase do Modernismo.',
  'Vícios de linguagem.',
  'Vícios de linguagem.',
  'Atividades de fixação sobre vícios de linguagem.',
  'Atividades de fixação sobre vícios de linguagem.',
  'Segunda fase do Modernismo - poesia - contexto histórico.',
  'Características da segunda fase do MOdernismo - poesia - com trechos de poesias.',
  'Características da segunda fase do MOdernismo - poesia - com trechos de poesias.',
  'Produção de texto argumentativo.',
  'Produção de texto argumentativo.',
  'Atividades de revisão sobre denotação e conotação.',
  'Principais autores da segunda fase do Modernismo - Carlos Drummond, Cecília Meireles,Jorge de Lima,Murilo Mendes e Vinícius de Moraes.',
  'Principais autores da segunda fase do Modernismo - Carlos Drummond, Cecília Meireles,Jorge de Lima,Murilo Mendes e Vinícius de Moraes.',
  'Atividades de fixação sobre a segunda fase do Modernismo.',
  'Atividades de fixação sobre a segunda fase do Modernismo.',
  'Atividades de revisão sobre vícius de linguagem.',
  'Verificação de aprendizagem sobre figuras de linguagem e a segunda fase do Modernismo.',
  'Verificação de aprendizagem sobre figuras de linguagem e a segunda fase do Modernismo.',
];

module.exports = {
  conteudos: {
    '3º Ano - Manhã - Língua Portuguesa e suas Literaturas - 2º Bimestre':
      conteudo,
    '3º Ano - Tarde - Língua Portuguesa e suas Literaturas - 2º Bimestre':
      conteudo.slice(1), // Turmas da tarde possuem 1 aula a menos, portanto omitimos a primeira aula da turma modelo.
  },
  turmas: {
    '3º Ano - Manhã - Língua Portuguesa e suas Literaturas - 2º Bimestre': [
      'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170752&d=252&e=2', //REGULAR - 3EM - M - 7
      'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170753&d=252&e=2', //REGULAR - 3EM - M - 8
      'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170754&d=252&e=2', //REGULAR - 3EM - M - 9
    ],
    '3º Ano - Tarde - Língua Portuguesa e suas Literaturas - 2º Bimestre': [
      'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170863&d=252&e=2', //REGULAR - 3EM - T - 16
      'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170864&d=252&e=2', //REGULAR - 3EM - T - 17
      'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170865&d=252&e=2', //REGULAR - 3EM - T - 18
    ],
  },
};
