import { defineConfig } from 'astro/config';

// Endereço do site. Se o repositório mudar de nome, ou se entrar um domínio
// próprio, só estas duas linhas precisam mudar.
export default defineConfig({
  site: 'https://guipezzi.github.io',
  base: '/portifolio-edicao',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
