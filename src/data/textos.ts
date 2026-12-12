import type { Idioma } from './tipos';

export const contato = { email: 'gui.pezzi@proton.me', discord: 'pezzi_2000' };

const pt = {
  htmlLang: 'pt-BR',
  titulo: 'Pezzi, editor de vídeo',
  descricao: 'Portfólio de Pezzi, editor de vídeo. Vídeos curtos, longos e clipes editados no DaVinci Resolve.',
  pular: 'Ir para os trabalhos',
  nav: { trabalhos: 'Trabalhos', habilidades: 'Habilidades', sobre: 'Sobre', certificados: 'Certificados', contato: 'Contato', menu: 'Menu', rotulo: 'Seções' },
  idioma: { rotulo: 'Idioma' },
  tema: { paraClaro: 'Usar tema claro', paraEscuro: 'Usar tema escuro' },
  hero: {
    papel: 'Editor de vídeo',
    frase: 'Edito vídeos curtos, longos e clipes no DaVinci Resolve.',
    ver: 'Ver trabalhos', falar: 'Falar comigo',
  },
  trabalhos: { titulo: 'Trabalhos', assistir: 'Assistir', fiz: 'O que fiz', fechar: 'Fechar', audio: '' },
  habilidades: { titulo: 'Habilidades', intro: 'O que eu consigo fazer pra te ajudar no seu projeto.' },
  sobre: {
    titulo: 'Sobre',
    paragrafos: [
      'Olá, sou o Guilherme. Sou editor de vídeos. Tenho mais de um ano de experiência estudando e praticando edição no meu próprio canal, o Rabisco Tech, e editando vídeos curtos para uma empresa de consultoria de RH.',
      'Edito no DaVinci Resolve. Quando o projeto usa cenas geradas por IA, também cuido da revisão do roteiro, dos prompts e das correções antes de chegar na timeline.',
    ],
    fotoAlt: 'Retrato de Guilherme, de camisa escura e braços cruzados, sobre fundo neutro',
    canaisTitulo: 'Conheça um pouco mais do meu trabalho',
    canais: [
      { nome: 'YouTube', texto: 'Vídeos longos do Rabisco Tech, meu canal sobre tecnologia.', url: 'https://www.youtube.com/@canalrabiscotech' },
      { nome: 'Instagram', texto: 'Vídeos curtos do mesmo canal.', url: 'https://www.instagram.com/canalrabiscotech/' },
    ],
  },
  certificados: { titulo: 'Certificados', ver: 'Visualizar', baixar: 'Baixar PDF', codigo: 'Código', miniatura: 'Miniatura do certificado' },
  contato: {
    titulo: 'Fale comigo',
    email: 'E-mail', discord: 'Discord', escrever: 'Escrever e-mail', copiar: 'Copiar', copiado: 'Copiado', falhou: 'Selecione e copie',
    assunto: 'Orçamento de edição de vídeo',
  },
  rodape: { topo: 'Voltar ao topo' },
};

const en: typeof pt = {
  htmlLang: 'en',
  titulo: 'Pezzi, video editor',
  descricao: 'Portfolio of Pezzi, video editor. Short-form, long-form and music videos edited in DaVinci Resolve.',
  pular: 'Skip to work',
  nav: { trabalhos: 'Work', habilidades: 'Skills', sobre: 'About', certificados: 'Certificates', contato: 'Contact', menu: 'Menu', rotulo: 'Sections' },
  idioma: { rotulo: 'Language' },
  tema: { paraClaro: 'Use light theme', paraEscuro: 'Use dark theme' },
  hero: {
    papel: 'Video editor',
    frase: 'I edit short-form, long-form and music videos in DaVinci Resolve.',
    ver: 'See the work', falar: 'Get in touch',
  },
  trabalhos: { titulo: 'Work', assistir: 'Watch', fiz: 'What I did', fechar: 'Close', audio: 'Audio in Brazilian Portuguese.' },
  habilidades: { titulo: 'Skills', intro: 'What I can do to help with your project.' },
  sobre: {
    titulo: 'About',
    paragrafos: [
      'Hi, I’m Guilherme. I’m a video editor. I have more than a year of experience studying and practicing on my own channel, Rabisco Tech, and editing short videos for an HR consultancy.',
      'I edit in DaVinci Resolve. When a project uses AI-generated scenes, I also review the script, write the prompts and fix the errors before anything reaches the timeline.',
    ],
    fotoAlt: 'Portrait of Guilherme in a dark shirt with arms crossed, against a neutral background',
    canaisTitulo: 'See more of my work',
    canais: [
      { nome: 'YouTube', texto: 'Long videos from Rabisco Tech, my channel about technology.', url: 'https://www.youtube.com/@canalrabiscotech' },
      { nome: 'Instagram', texto: 'Short videos from the same channel.', url: 'https://www.instagram.com/canalrabiscotech/' },
    ],
  },
  certificados: { titulo: 'Certificates', ver: 'View', baixar: 'Download PDF', codigo: 'Code', miniatura: 'Certificate thumbnail' },
  contato: {
    titulo: 'Get in touch',
    email: 'Email', discord: 'Discord', escrever: 'Write an email', copiar: 'Copy', copiado: 'Copied', falhou: 'Select and copy',
    assunto: 'Video editing inquiry',
  },
  rodape: { topo: 'Back to top' },
};

export const textos: Record<Idioma, typeof pt> = { pt, en };
