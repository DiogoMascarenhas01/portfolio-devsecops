# Portfólio DIOGOSEC

## Rodar no PC
Precisa do Node 22.
```
npm install
npm run dev
```
Abra http://localhost:3000

## Publicar na Vercel
1. Suba a pasta para um repositório no GitHub
2. Em vercel.com: Add New > Project > importe o repositório > Deploy
3. Em Settings > Environment Variables, crie `NEXT_PUBLIC_SITE_URL` com a URL final (usada no sitemap e no Open Graph) e faça redeploy

## Onde editar
| O quê | Arquivo |
|---|---|
| Nome, e-mail, links | `data/site.ts` |
| Projetos | `data/projects.ts` |
| Workbench e atividade | `data/workbench.ts` |
| Tags do arsenal (revise!) | `data/skills.ts` |
| Certificações (seção aparece quando tiver 1 item) | `data/certifications.ts` |
| Posts do blog | `content/blog/*.mdx` |
| Foto | `public/diogo.jpg` |
| CV (o botão aparece quando o arquivo existir) | `public/cv.pdf` |
| Textos da home | `app/page.tsx` |
| Página Sobre | `app/introducao/page.tsx` |

## Antes de divulgar
- Trocar os projetos marcados como "exemplo" e o workbench
- Editar ou apagar o post de exemplo (mantenha ao menos a pasta `content/blog`)
- As linhas do terminal no hero são decorativas (`app/page.tsx`, constante `lines`)
- O CSP usa `'unsafe-inline'` em scripts, porque as páginas são estáticas. Para CSP com nonce é preciso renderização dinâmica
