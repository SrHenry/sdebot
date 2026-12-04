const { ensureInstanceOf } = require('@srhenry/type-utils');
const { pipe, map } = require('@srhenry/type-utils/experimental');
const { arrayToObject } = require('@srhenry/type-utils/helpers');
const {
  string,
  array,
  object,
  record,
  asEnum,
} = require('@srhenry/type-utils/schema');

const conteudo = [
  'Variação linguística.',
  'Variação linguística.',
  'Pós-Modernismo : Concretismo - contexto histórico e características.',
  'Características do Concretismo com análise de poesias.',
  'Características do Concretismo com análise de poesias.',
  'Atividades sobre variação linguística .',
  'Atividades sobre variação linguística .',
  'Competência de área de Linguagens H25 .',
  'Sintaxe de concordância verbal - regras .',
  'Sintaxe de concordância verbal - regras .',
  'Atividade de fixação sobre a H25 da competência de área 8 .',
  'Produção de texto argumentativo .',
  'Produção de texto argumentativo .',
  'Pós-Modernismo : Tropicalismo .',
  'Pós-Modernismo : Tropicalismo .',
  'Competência de área 8 de Linguagens : H26 .',
  'Sintaxe de concordância nominal .',
  'Sintaxe de concordância nominal .', // --
  'Atividade de fixação sobre Concretismo .',
  'Atividade de fixação sobre concordância verbal e nominal .', // --
  'Atividade de fixação sobre concordância verbal e nominal .',
  'Atividades de fixação sobre Concretismo e Tropicalismo .',
  'Atividades de fixação sobre Concretismo e Tropicalismo .',
  'Competência de área 8 de Linguagens - H26 .',
  'Produção de texto argumentativo .', // --
  'Produção de texto argumentativo .', // --
  'Pós-Modernismo : Poesia Marginal .', // --
  'Pós-Modernismo : Poesia Marginal .',
  'Atividade de fixação sobre a habilidade 27 de Linguagens',
  'Atividades de fixação sobre variação linguística , e concordância verbal e nominal .', // --
  'Atividades de fixação sobre variação linguística , e concordância verbal e nominal .',
  'Literatura Contemporânea - os novos rumos da poesia .',
  'Literatura Contemporânea - os novos rumos da poesia .',
  'Competência de área 9 de Linguagens - H28 .',
  'Sintaxe de regência verbal .',
  'Sintaxe de regência verbal .',
  'Características da Literatura Contemporânea .',
  'Características da Literatura Contemporânea .',
  'Atividade de fixação sobre H28 de Linguagens .',
  'Produção de texto argumentativo .',
  'Produção de texto argumentativo .',
  'Competência de área 9 de Linguagens - H29.',
  'Competência de área 9 de Linguagens - H29.',
  'Conhecendo o movimento Slam de poesia periférica .',
  'Regência nominal .',
  'Atividade de fixação sobre regência verbal e nominal .',
  'Revisão sobre Pós-Modernismo , Literatura Contemporânea e concordâmcia verbal .',
  'Revisão sobre Pós-Modernismo , Literatura Contemporânea e concordâmcia verbal .',
  'Atividaades sobre as competências de área 7,8 e 9 de Linguagens .',
  'Verificação de aprendizagem sobre Concordância verbal ,Pós-Modernismo e Literatura Contempânea .',
  'Verificação de aprendizagem sobre Concordância verbal ,Pós-Modernismo e Literatura Contempânea .',
];

const turmas = {
  manha: {
    key: '3º Ano - Manhã - Língua Portuguesa e suas Literaturas - 4º Bimestre',
    value: [
      {
        turma: 'REGULAR - 3EM - M - 7',
        url: 'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170752&d=252&e=4',
      },
      {
        turma: 'REGULAR - 3EM - M - 8',
        url: 'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170753&d=252&e=4',
      },
      {
        turma: 'REGULAR - 3EM - M - 9',
        url: 'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170754&d=252&e=4',
      },
      {
        turma: 'REGULAR - 3EM - M - 10',
        url: 'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170755&d=252&e=4',
      },
    ],
  },
  tarde: {
    key: '3º Ano - Tarde- Língua Portuguesa e suas Literaturas - 4º Bimestre',
    value: [
      {
        turma: 'REGULAR - 3EM - T - 16',
        url: 'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170863&d=252&e=4',
      },
      {
        turma: 'REGULAR - 3EM - T - 17',
        url: 'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170864&d=252&e=4',
      },
      {
        turma: 'REGULAR - 3EM - T - 18',
        url: 'https://sde.seduc.ro.gov.br/professor/frequencia_busca.php?t=170865&d=252&e=4',
      },
    ],
  },
};

/** Aulas a serem puladas */
const toSkip = {
  [turmas.manha.key]: new Set([17, 19, 24, 25, 26, 29]), // Turmas da manhã possuem 45 aulas, portanto faz-se necessário pular algumas aulas selecionadas
  [turmas.tarde.key]: new Set(),
};

// Esquemas:
const expectedTurmas = pipe(Object.values(turmas))
  .pipe(map(({ key }) => key))
  .pipe(keys => asEnum(keys))
  .depipe();
const lessonsToSkipByClassSchema = record(
  expectedTurmas,
  ensureInstanceOf(Set),
);

/** @type {<K extends string>(key: K) => <TObject extends {[k in K]: unknown}>(o: TObject): TObject[K]} */
const unwrapKey = key => o => o[key];

/**
 * @param {string[]} lessons
 * @param {Set<number>} lessonsToSkip
 *
 * @returns {string[]}
 */
function skipLessons(lessons, lessonsToSkip) {
  return lessons.filter((_, i) => !lessonsToSkip.has(i));
}

/**
 * @template {string} T
 *
 * @param {string[]} lessons
 * @param {Record<T, Set<number>>} lessonsToSkipByClass
 *
 * @returns {Record<T, string[]>}
 */
function generateDoctoredContent(lessons, lessonsToSkipByClass) {
  lessonsToSkipByClassSchema.validator().validate(lessonsToSkipByClass);

  return pipe(lessonsToSkipByClass)
    .pipe(Object.entries)
    .pipe(map(([k, lessonsToSkip]) => [k, skipLessons(lessons, lessonsToSkip)]))
    .pipe(arrayToObject)
    .depipe();
}

/**
 *
 * @param {Record<string, { key: string, value: Array<{ turma: string, url: string }> }>} source
 * @returns {Record<string, string[]>}
 */
function generateTurmasForMemory(source) {
  const schema = record(
    string(),
    object({
      key: string(),
      value: array({ turma: string(), url: string().url() }),
    }),
  );

  schema.validator().validate(source);

  return pipe(Object.values(source))
    .pipe(map(({ key, value }) => [key, value.map(unwrapKey('url'))]))
    .pipe(arrayToObject)
    .depipe();
}

module.exports = {
  conteudos: generateDoctoredContent(conteudo, toSkip),
  turmas: generateTurmasForMemory(turmas),
};
