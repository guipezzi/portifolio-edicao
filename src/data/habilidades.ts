import type { Texto } from './tipos';

/**
 * Habilidades, agrupadas em trilhas como na timeline do Resolve.
 * inicio e fim: posição do bloco na trilha, de 1 a 25 (só muda o desenho).
 */
export interface Habilidade { nome: Texto; inicio: number; fim: number }
export interface Trilha { nome: Texto; itens: Habilidade[] }

export const trilhas: Trilha[] = [
  {
    nome: { pt: 'Edição', en: 'Editing' },
    itens: [
      { nome: { pt: 'Edição multicâmera', en: 'Multicam editing' }, inicio: 1, fim: 10 },
      { nome: { pt: 'B-rolls', en: 'B-roll' }, inicio: 10, fim: 17 },
      { nome: { pt: 'Transições', en: 'Transitions' }, inicio: 18, fim: 25 },
    ],
  },
  {
    nome: { pt: 'Imagem', en: 'Image' },
    itens: [
      { nome: { pt: 'Composição de imagens', en: 'Compositing' }, inicio: 3, fim: 11 },
      { nome: { pt: 'Legendas dinâmicas', en: 'Animated captions' }, inicio: 11, fim: 18 },
      { nome: { pt: 'Color grading', en: 'Color grading' }, inicio: 18, fim: 24 },
    ],
  },
  {
    nome: { pt: 'Áudio', en: 'Audio' },
    itens: [
      { nome: { pt: 'Normalização de áudio', en: 'Audio normalization' }, inicio: 1, fim: 13 },
      { nome: { pt: 'Efeitos sonoros', en: 'Sound effects' }, inicio: 14, fim: 22 },
    ],
  },
  {
    nome: { pt: 'IA', en: 'AI' },
    itens: [
      { nome: { pt: 'Fluxo de trabalho com IA', en: 'AI-assisted workflow' }, inicio: 5, fim: 21 },
    ],
  },
];
