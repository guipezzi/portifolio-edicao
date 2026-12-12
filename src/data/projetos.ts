import type { Texto, Lista } from './tipos';

/**
 * Vídeos do portfólio, na ordem em que aparecem.
 *
 * Para adicionar um: coloque os três arquivos abaixo com o mesmo nome (slug)
 * e acrescente um item nesta lista. O README mostra como gerar os arquivos.
 *   public/videos/slug.mp4     vídeo completo
 *   public/previews/slug.mp4   6 segundos, sem som
 *   public/capas/slug.webp     imagem de capa
 */
export interface Projeto {
  slug: string;
  formato: 'horizontal' | 'vertical';
  duracao: string;
  /** Falado em português: a versão em inglês avisa o visitante. */
  emPortugues: boolean;
  titulo: Texto;
  cliente: Texto;
  resumo: Texto;
  /** O que você fez neste projeto. */
  papel: Lista;
  nota?: Texto;
  link?: { url: string; texto: Texto };
}

const papelComIA: Lista = {
  pt: ['Revisão do roteiro', 'Prompts das cenas', 'Correção das falhas geradas pela IA', 'Cortes e transições', 'Trilha sonora', 'Tratamento de áudio'],
  en: ['Script review', 'Scene prompts', 'Fixing AI generation errors', 'Cuts and transitions', 'Music', 'Audio clean-up'],
};
const notaIA: Texto = {
  pt: 'Cenas geradas com IA no Higgsfield. Edição final no DaVinci Resolve.',
  en: 'Scenes generated with AI in Higgsfield. Final edit in DaVinci Resolve.',
};
const hrx: Texto = { pt: 'HRx, consultoria de RH', en: 'HRx, HR consultancy' };

export const projetos: Projeto[] = [
  {
    slug: 'miserable-girl',
    formato: 'horizontal',
    duracao: '3:10',
    emPortugues: false,
    titulo: { pt: 'Miserable Girl', en: 'Miserable Girl' },
    cliente: { pt: 'Treinamento oficial do DaVinci Resolve', en: 'Official DaVinci Resolve training' },
    resumo: {
      pt: 'Clipe de uma banda gravado com várias câmeras. O trabalho foi escolher o melhor ângulo de cada momento e cortar no ritmo da música.',
      en: 'A band performance shot on several cameras. The job was picking the best angle for each moment and cutting to the music.',
    },
    papel: {
      pt: ['Edição multicâmera', 'Cortes no ritmo da música', 'Normalização de áudio'],
      en: ['Multicam editing', 'Cutting to the music', 'Audio normalization'],
    },
    nota: {
      pt: 'As imagens e a música são do material de treinamento da Blackmagic Design e pertencem aos seus autores. Meu trabalho aqui é a edição.',
      en: 'Footage and music come from Blackmagic Design training material and belong to their owners. My work here is the edit.',
    },
  },
  {
    slug: 'senha-nao-protege',
    formato: 'vertical',
    duracao: '2:00',
    emPortugues: true,
    titulo: { pt: 'A senha não protege', en: 'Your password won’t protect you' },
    cliente: { pt: 'Rabisco Tech, meu canal', en: 'Rabisco Tech, my own channel' },
    resumo: {
      pt: 'Por que a senha do Windows não protege os seus arquivos quando alguém tira o disco do computador, explicado com desenhos.',
      en: 'Why a Windows password doesn’t protect your files once someone takes the drive out of the computer, explained with drawings.',
    },
    papel: { pt: ['Edição', 'Normalização de áudio'], en: ['Editing', 'Audio normalization'] },
    link: { url: 'https://www.instagram.com/p/DdmjynoNAif/', texto: { pt: 'Ver no Instagram', en: 'View on Instagram' } },
  },
  {
    slug: 'primeiro-holerite',
    formato: 'vertical',
    duracao: '0:56',
    emPortugues: true,
    titulo: { pt: 'O primeiro holerite do Paulo', en: 'Paulo’s first payslip' },
    cliente: hrx,
    resumo: {
      pt: 'Paulo recebe menos do que esperava, e o chefe explica cada desconto enquanto a conta se completa na tela.',
      en: 'Paulo gets paid less than he expected, and his boss explains each deduction while the math fills in on screen.',
    },
    papel: papelComIA,
    nota: notaIA,
  },
  {
    slug: 'mais-que-a-comissao',
    formato: 'vertical',
    duracao: '0:40',
    emPortugues: true,
    titulo: { pt: 'Mais do que a comissão', en: 'More than the commission' },
    cliente: hrx,
    resumo: {
      pt: 'O que a lei garante a quem ganha comissão, explicado por um apresentador ilustrado em quarenta segundos.',
      en: 'What Brazilian law guarantees to people paid on commission, explained by an illustrated host in forty seconds.',
    },
    papel: papelComIA,
    nota: notaIA,
  },
  {
    slug: 'o-que-doi',
    formato: 'vertical',
    duracao: '0:25',
    emPortugues: true,
    titulo: { pt: 'O que dói de verdade', en: 'What really hurts' },
    cliente: hrx,
    resumo: {
      pt: 'Começa com a mordida de uma formiga e termina na perda de um funcionário. Feito para prender nos primeiros segundos.',
      en: 'Opens on an ant bite and ends on losing an employee. Made to hook people in the first few seconds.',
    },
    papel: {
      pt: [...papelComIA.pt, 'Efeitos sonoros'],
      en: [...papelComIA.en, 'Sound effects'],
    },
    nota: notaIA,
  },
];
