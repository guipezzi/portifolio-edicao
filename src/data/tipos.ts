export type Idioma = 'pt' | 'en';
/** Todo texto visível existe nos dois idiomas. */
export type Texto = Record<Idioma, string>;
export type Lista = Record<Idioma, string[]>;

/** Monta o caminho de um arquivo da pasta public respeitando o endereço do site. */
export const arquivo = (caminho: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${caminho}`;
