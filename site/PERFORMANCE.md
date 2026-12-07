# Auditoria e otimização de performance

Data: 7 de dezembro de 2026. Projeto: `site/`.

## Diagnóstico e mudanças

O maior gargalo visual confirmado era a imagem da Hero: o PNG tinha 1.711.833 bytes e era servido sem variantes responsivas. As capas, imagens do processo e fumaça também eram PNGs grandes. A Hero agora usa WebP, `next/image`, `sizes`, preload e prioridade alta. As imagens do portfólio e do processo usam WebP com carregamento responsivo/lazy. Os 15 PNG substituídos foram retirados de `public/` após verificar as referências; cópias originais e dos arquivos de código estão em `/home/erick/.codex/backups/utopic-performance-2026-12-07/`.

O notebook da seção Benefícios tem transparência e detalhes finos. Foi preservado em WebP lossless para desktop e criada uma variante WebP de alta qualidade, 768 × 512, para mobile. Na largura renderizada do celular (369 × 246), a comparação composta sobre o fundo escuro teve SSIM 0,9917. A animação, os textos e o layout foram mantidos.

A imagem da Hero agora recebe `fetchPriority="high"`; a auditoria Lighthouse confirmou prioridade, descoberta no HTML inicial e carregamento eager para o LCP. A fumaça continua animada, usando o mesmo WebP leve. As capas do portfólio continuam usando os vídeos sob demanda; o preload do vídeo no modal passou de `metadata` para `none`. O poster da seção final passou a carregar lazy e com baixa prioridade.

| Asset original | Original | Asset publicado | Final | Redução |
|---|---:|---|---:|---:|
| `hero.png` | PNG, 1.711.833 B | `hero.webp` | 87.058 B | 94,9% |
| `beneficios/background.png` | PNG, 1.503.989 B | `beneficios/background.webp` | 50.828 B | 96,6% |
| `beneficios/notebook.png` | PNG, 1.988.428 B | `notebook.webp` desktop + `notebook-mobile.webp` mobile | 1.144.212 B combinados | 42,5% no conjunto publicado |
| `processo/metodologia.png` | PNG, 1.722.803 B | `processo/metodologia.webp` | 140.390 B | 91,9% |
| `processo/identidadevisual.png` | PNG, 1.698.871 B | `processo/identidadevisual.webp` | 155.766 B | 90,8% |
| `processo/sitemap.png` | PNG, 1.780.989 B | `processo/sitemap.webp` | 163.896 B | 90,8% |
| `processo/wireframe.png` | PNG, 1.687.070 B | `processo/wireframe.webp` | 177.930 B | 89,5% |
| `processo/organizacao.png` | PNG, 1.585.947 B | `processo/organizacao.webp` | 134.096 B | 91,5% |
| `processo/desenvolvimento.png` | PNG, 1.715.350 B | `processo/desenvolvimento.webp` | 160.400 B | 90,6% |
| `processo/seo.png` | PNG, 1.629.544 B | `processo/seo.webp` | 155.928 B | 90,4% |
| `projetos/fcsk.png` | PNG, 2.034.838 B | `projetos/fcsk.webp` | 137.618 B | 93,2% |
| `projetos/silva-manutencao.png` | PNG, 1.363.968 B | `projetos/silva-manutencao.webp` | 148.852 B | 89,1% |
| `projetos/sp-talentos.png` | PNG, 2.504.108 B | `projetos/sp-talentos.webp` | 104.628 B | 95,8% |
| `projetos/ferramentas/wordpress.png` | PNG, 84.434 B | `projetos/ferramentas/wordpress.webp` | 31.082 B | 63,2% |
| `projetos/ferramentas/visual-studio-code.png` | PNG, 114.937 B | `projetos/ferramentas/visual-studio-code.webp` | 23.302 B | 79,7% |

O conjunto substituído passou de **23.127.109 B** para **2.815.986 B**, incluindo as duas variantes do notebook: redução real de **20.311.123 B (87,8%)**. A pasta `public/` passou de **49.485.461 B** para **29.174.338 B**. Esses totais descrevem os arquivos publicados no disco, não o payload de uma visita.

## Lighthouse: antes e depois

O resultado anterior foi fornecido pelo usuário. As medições novas foram feitas no build de produção local com Lighthouse 13.6.0, Chrome 158.0.8127.88, modo mobile e throttling simulado. O teste anterior usou Chrome 157 e Moto G Power emulado; como navegador, dispositivo e servidor diferem, os resultados não são uma comparação perfeitamente controlada. Foram feitas duas execuções válidas no build final; há variação entre elas.

| Métrica | Antes, resultado fornecido | Depois, medições locais |
|---|---:|---:|
| FCP | 1,7 s | 1,1 s em ambas |
| LCP | 8,3 s | 2,7–3,6 s |
| TBT | 40 ms | 240–370 ms |
| CLS | 0 | 0,006 em ambas |
| Speed Index | 7,5 s | 2,1–3,0 s |
| Payload transferido | 9.837 KiB | 1.456 KiB (1.491.061 B) |
| Pontuação Lighthouse | não fornecida | 0,86–0,87 |
| Economia estimada em imagens | 3.094 KiB | 173–219 KiB restantes |

O LCP medido agora é a imagem da Hero. A descoberta e a prioridade alta passaram na auditoria. O LCP melhorou bastante, mas ainda oscilou acima da meta de 2,5 s. O CLS continua baixo. A redução de payload e as melhorias de FCP e Speed Index foram medidas no Lighthouse.

## Validação e pendências

- `npm run build --webpack`: passou.
- `npm run typecheck`: passou.
- Lighthouse 13.6.0: duas execuções mobile válidas; sem solicitações de rede malsucedidas (`network-requests` aprovado). A prioridade e a descoberta do LCP passaram.
- Os arquivos WebP foram decodificados e suas dimensões conferidas. Os originais substituídos foram comparados com o backup; o notebook foi comparado após composição sobre fundo escuro.
- O INP não pode ser medido por esta auditoria de laboratório; é necessário dado de campo (CrUX/usuários reais).

Pendências: o TBT subiu em relação ao número fornecido e permaneceu entre 240 e 370 ms nas execuções locais. O Lighthouse apontou tarefas longas em chunks compartilhados do cliente, com tarefas de até 321 ms, JavaScript não utilizado estimado em 84 KiB e reflow forçado atribuído a um chunk minificado. Sem source map/perfil de interação, não há evidência suficiente para atribuir esses custos a um componente específico sem arriscar as animações aprovadas. O diagnóstico original estimou 400 ms de bloqueio por CSS; nas novas execuções, a estimativa variou entre 70 e 300 ms. A seção Benefícios ainda tem oportunidades residuais de entrega de imagem, estimadas pelo Lighthouse em 173–219 KiB.

Vídeos não foram recomprimidos: os três vídeos de projetos somam aproximadamente 23,3 MB, mas só são montados no modal aberto. O efeito de vídeo do CTA depende de um MP4 opcional que não está presente em `public/`, portanto essa seção usa o poster estático. Não foram alteradas dependências, fontes, textos, animações ou configurações de hospedagem/cache. INP de campo, headers de cache/compressão da hospedagem e desempenho em aparelhos reais permanecem sem medição.

## Arquivos alterados

- `components/home.tsx`, `components/animated-smoke.tsx`, `components/benefits.tsx`, `components/portfolio.tsx`, `components/process.tsx`, `components/contact-background.tsx`.
- `app/globals.css` (dimensionamento do wrapper `<picture>` do notebook).
- Imagens WebP listadas acima; os PNG substituídos foram removidos de `public/` e preservados no backup local.
