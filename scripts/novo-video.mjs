// Gera os três arquivos que o site usa a partir de um vídeo exportado do Resolve.
// Uso: npm run video -- "C:\caminho\do\video.mp4" nome-curto [segundo-da-previa]
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';

const [origem, slug, inicio = '3'] = process.argv.slice(2);
if (!origem || !existsSync(origem) || !/^[a-z0-9-]+$/.test(slug ?? '') || Number.isNaN(Number(inicio))) {
  console.error('Uso: npm run video -- "C:\\caminho\\do\\video.mp4" nome-curto [segundo-da-previa]');
  console.error('O nome curto usa só letras minúsculas sem acento, números e hífens.');
  process.exit(1);
}
const ff = (...a) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: 'inherit' });
const medir = (campo) => execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', campo, '-of', 'default=nk=1:nw=1', origem]).toString().trim().split(/\s+/).map(Number);

const [largura, altura] = medir('stream=width,height');
const [duracao] = medir('format=duration');
const vertical = altura > largura;
// Mantém o arquivo abaixo de 48 MB: o GitHub avisa a partir de 50 e recusa acima de 100.
const teto = Math.min(4500, Math.floor((48 * 8000) / duracao) - 160);

ff('-i', origem, '-map', '0:v:0', '-map', '0:a:0?', '-dn', '-map_metadata', '-1', '-c:v', 'libx264', '-preset', 'slow', '-crf', '23',
  '-maxrate', `${teto}k`, '-bufsize', `${teto * 2}k`, '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', `public/videos/${slug}.mp4`);
ff('-ss', inicio, '-t', '6', '-i', origem, '-an', '-dn', '-map_metadata', '-1', '-vf', `fps=24,scale=${vertical ? 600 : 1100}:-2`,
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `public/previews/${slug}.mp4`);
ff('-ss', inicio, '-i', origem, '-frames:v', '1', '-vf', `scale=${vertical ? 720 : 1280}:-2`, '-c:v', 'libwebp', '-quality', '82', `public/capas/${slug}.webp`);

const mb = (statSync(`public/videos/${slug}.mp4`).size / 1e6).toFixed(1);
console.log(`Pronto: ${slug} (${vertical ? 'vertical' : 'horizontal'}, ${Math.floor(duracao / 60)}:${String(Math.round(duracao % 60)).padStart(2, '0')}, ${mb} MB).`);
console.log('Agora acrescente o item em src/data/projetos.ts.');
