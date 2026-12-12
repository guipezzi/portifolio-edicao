# portifolio-edicao
Projeto desenvolvido para ser meu portfólio pessoal como editor de vídeos.

Site estático feito com [Astro](https://astro.build), em português (`/`) e inglês (`/en/`).

## Ver no computador

```powershell
npm install
npm run dev
```

Depois abra http://localhost:4321/portifolio-edicao/

## Onde mudar cada coisa

| O quê | Arquivo |
|---|---|
| Vídeos | `src/data/projetos.ts` |
| Habilidades | `src/data/habilidades.ts` |
| Certificados | `src/data/certificados.ts` |
| Textos, e-mail e Discord | `src/data/textos.ts` |
| Cores dos dois temas | início de `src/styles/global.css` |
| Endereço do site | `astro.config.mjs` |

## Adicionar um vídeo

1. Exporte do Resolve em 1080p, perto de −14 LUFS.
2. Gere a versão para web, a prévia e a capa (precisa do ffmpeg). O número é o segundo em que a prévia começa:

   ```powershell
   npm run video -- "C:\caminho\do\video.mp4" nome-curto 5
   ```

3. Copie um item de `src/data/projetos.ts` e troque os dados, usando o mesmo `nome-curto` no campo `slug`.

A página se ajusta sozinha à quantidade de vídeos da lista.

## Adicionar um certificado

1. Coloque o PDF e uma imagem `.webp` dele em `public/certificados`, com o mesmo nome.
2. Acrescente um item em `src/data/certificados.ts`.

## Publicar

Cada `push` na branch `main` publica o site pelo GitHub Actions. Na primeira vez, escolha **GitHub Actions** em Settings > Pages > Source.
