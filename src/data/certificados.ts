import type { Texto } from './tipos';

/**
 * Certificados. Para adicionar um: coloque o PDF e uma imagem .webp dele em
 * public/certificados (mesmo nome nos dois) e acrescente um item aqui.
 */
export interface Certificado { arquivo: string; titulo: string; emissor: string; data: Texto; codigo?: string }

export const certificados: Certificado[] = [
  {
    arquivo: 'davinci-resolve-20-beginners-guide',
    titulo: 'Certified User: The Beginner’s Guide to DaVinci Resolve 20',
    emissor: 'Blackmagic Design',
    data: { pt: '10 de dezembro de 2026', en: 'December 10, 2026' },
    codigo: 'E083-3C53-04DE-41AE',
  },
];
