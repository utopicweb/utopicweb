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
| Pontuação Lighthouse | 79 pontos (informada pelo usuário) | 0,86–0,87 na rodada anterior |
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


## Auditoria complementar e segunda rodada de otimização

Data: 7 de dezembro de 2026. Esta rodada partiu do build e das imagens já otimizadas descritos acima. Antes da edição, o código envolvido foi preservado em `/home/erick/.codex/backups/utopic-performance-round2-2026-12-07/`; `cinematic-intro.before.tsx` guarda a versão anterior ao uso de fontes responsivas no carrossel. Os arquivos originais das otimizações de imagem permanecem no backup da primeira rodada.

### Causas investigadas e alterações

- **LCP:** o elemento foi identificado pelo Lighthouse como `img.hero-image`, que cobre a Hero. O `next/image` já o entrega com `preload`, `fetchPriority="high"`, `sizes` e carregamento eager. As três verificações de descoberta, prioridade e carregamento passaram. Não alterei as dimensões percebidas nem a fotografia.
- **JavaScript não utilizado:** as animações de Benefícios, Processo, navegação e seção interativa usavam o componente `motion` completo. Passei essas instâncias para `m` dentro de `LazyMotion` com `domAnimation`. O Lighthouse estimou 55.995 bytes de JavaScript não utilizado nesta rodada, abaixo dos 85 KiB do diagnóstico informado. As animações continuam ativas.
- **Reflow explícito no rodapé:** removi a leitura síncrona de `offsetWidth` após alterar o estilo e a reinicialização de animação via classe. A medição de texto agora usa canvas e a animação usa Web Animations API. Isso elimina esse padrão específico no wordmark, sem interromper a animação. O insight ainda encontra reflows em chunks minificados, portanto não considero o problema geral resolvido.
- **Capas do carrossel cinematográfico:** criei WebPs de 500 px para as três capas e usei `<picture>` para entregá-las apenas até 899 px. Os arquivos mobile pesam 30.238 B (FCSK), 28.038 B (Silva) e 24.706 B (SP Talentos), 38,1% menos que o conjunto desktop de 134.004 B. Desktop continua usando os arquivos originais. O Lighthouse e o Chrome mobile confirmaram as variantes; desktop confirmou as originais. A sequência da introdução não mudou.
- **Fonte e cadeia de rede:** a árvore mostrou a sequência documento → CSS → arquivo da fonte Manrope, com cadeia crítica de 675 ms. Troquei a importação de todos os subsets do Fontsource pelo mesmo arquivo WOFF2 latino local via `next/font/local`, com preload. O texto continua usando o arquivo Manrope Variable existente. Após a alteração, a cadeia mais longa caiu para 77 ms e o navegador solicita a fonte em paralelo ao CSS.
- **Recursos que bloqueiam a renderização:** o Lighthouse ainda atribui a oportunidade restante às duas folhas CSS do Next. No teste final, a economia continuou estimada em 190 ms. Mantive o CSS necessário para desenhar a página; não removi estilos nem alterei o primeiro quadro visual.

### Lighthouse do build final

Executado duas vezes no mesmo build de produção local com Lighthouse 13.6.0, Chrome 158, viewport mobile simulada de 412 × 823, DPR 1,75 e throttling simulado equivalente a 4G lento. O número do usuário (79 pontos) veio de outra sessão e versão de Chrome; portanto, esta não é uma comparação de laboratório perfeitamente controlada.

| Métrica | Diagnóstico informado | Build final, duas execuções |
|---|---:|---:|
| Pontuação | 79 | 0,92 e 0,93 (92 e 93 pontos) |
| FCP | 1,7 s | 1,1 s em ambas |
| LCP | 8,3 s | 2,9–3,1 s |
| TBT | 40 ms | 130–160 ms |
| CLS | 0 | 0 em ambas |
| Speed Index | 7,5 s | 2,6–2,7 s |
| Payload | 9.837 KiB | 1.395 KiB (1.428.228 bytes) |
| Economia de imagens restante | 3.094 KiB | 158 KiB estimados na última execução |
| JavaScript não utilizado | 85 KiB | 56 KiB estimados |
| JavaScript legado | 12 KiB | 12 KiB estimados |
| Render blocking | 150 ms informado | 190 ms estimados na última execução |

O payload medido é aproximadamente 85,5% menor que os 9.837 KiB informados originalmente. Nas duas execuções finais o score ficou entre 92 e 93, cumprindo a faixa de pontuação pretendida nesta máquina. FCP e Speed Index também melhoraram nas medições locais. O LCP permaneceu em 2,9–3,1 s, acima da meta de 2,5 s; a otimização de descoberta passou, então a próxima investigação deve focar o atraso até a pintura da Hero e o efeito da introdução cinematográfica. O TBT caiu para 130–160 ms, mas ainda é maior que os 40 ms do diagnóstico original. Uma rodada intermediária, antes do preload de fonte, mediu TBT de 290–330 ms. Como dispositivo, Chrome e execução de laboratório podem variar, compare os números com cautela.

### Pendências observadas

- No teste final, Lighthouse encontrou 5 tarefas longas; a maior durou 258 ms no chunk compartilhado `794`. Tarefas longas ainda requerem perfil com source maps/trace de interação para atribuir a causa antes de alterar outras animações. Na rodada intermediária, antes do preload da fonte, Lighthouse chegou a sinalizar 10 tarefas e uma tarefa de 302 ms no documento.
- O insight de reflow forçado permaneceu: na última execução, a estimativa total foi de cerca de 29 ms, principalmente no chunk minificado `794`; execuções intermediárias variaram até 143 ms. O wordmark não tem mais a leitura explícita de `offsetWidth`, mas não há evidência para afirmar que todos os reflows foram eliminados.
- Permanecem 12 KiB estimados de JavaScript legado, atribuídos pelo Lighthouse a sintaxes/polifills no chunk compartilhado. Não desativei compatibilidade de navegador sem uma política de suporte definida.
- A oportunidade de imagem de 158 KiB inclui o smartphone da introdução, o notebook mobile e as próprias capas responsivas. Como a introdução dá zoom sobre a tela e os assets mantêm transparência/detalhe, não comprimi mais esses arquivos nesta rodada para evitar perda visual.
- Os estilos CSS necessários ainda aparecem como render-blocking. A cadeia de fonte foi quebrada; a árvore ainda mostra dependência documento → CSS, sem candidato de preconnect e sem requisição HTTP malsucedida. Otimizar CSS crítico ou mudar sua entrega exige uma rodada específica para medir risco de flash/layout e validar o primeiro quadro da introdução.

### Validação desta rodada

- `npm run build`: passou em produção com Next.js 16.4.6 e Webpack, também após a troca para `next/font/local`.
- `npm run typecheck`: passou após a alteração da fonte.
- Chrome mobile confirmou o link preload WOFF2 e `document.fonts.check()` verdadeiro para a fonte aplicada.
- Lighthouse mobile 13.6.0: duas execuções válidas no build final; score 92 e 93; descoberta/prioridade eager do LCP passou nas duas. A árvore crítica caiu de 675 ms para 77 ms após pré-carregar a mesma fonte.
- Chrome headless: páginas retornaram HTTP 200 em 390 px mobile e 1440 px desktop; nenhuma exceção, erro de console ou requisição falha; nenhuma rolagem horizontal. Hero, capas e imagens de dispositivo carregaram. As capas mobile e desktop selecionaram a variante esperada.
- O INP de campo não pode ser deduzido de Lighthouse de laboratório; requer dados reais de usuários (CrUX/RUM).

## Auditoria 3: alertas atuais de JavaScript, DOM e renderização

Data: 7 de dezembro de 2026. Cópias dos quatro componentes e cinco imagens mobile alterados nesta rodada foram preservadas em `/home/erick/.codex/backups/utopic-performance-round3-2026-12-07/`, com hashes em `SHA256SUMS`.

### Alterações

- Reduzi as cópias repetidas do marquee de 12 para 6. Medi a largura de cada repetição em viewports de 320 a 3.840 px: seis cópias ainda cobrem a área de loop sem lacunas. A contagem DOM mobile caiu de 767 para 701 nós (redução de 66, ou 8,6%). Essa contagem é medição direta do Chrome após a introdução; Lighthouse 13.6 não expôs um diagnóstico `dom-size` nessa sessão, então o alerta de DOM excessivo não foi reproduzido como auditoria Lighthouse.
- O carrossel decodifica cada URL de imagem uma vez, mesmo com duas instâncias visuais de cada capa.
- O globo não desenha milhares de pontos antes de entrar na viewport. Mantive a rotação e a pausa fora da viewport. Substituí também a geração com `Array.flat` por loops.
- Substituí `flatMap` no Text Reveal por um loop equivalente, mantendo os mesmos delays, easing e animações.
- Recomprimi cinco WebPs usados no mobile, mantendo dimensões, transparência e formato. O conjunto caiu de 239.136 B para 178.190 B, economia de 60.946 B (25,5%). SSIM contra as variantes anteriores ficou entre 0,9908 e 0,9995; a maior parte da diferença visual está nas capas do carrossel, que aparecem reduzidas na tela.

### Validação e comparação local

Medições com Lighthouse 13.6.0, Chrome 158, viewport simulada 412 × 823, DPR 1,75 e throttling 4G. Antes das alterações, uma execução local marcou 74 pontos, LCP 3,7 s e TBT 580 ms. Depois, duas execuções do mesmo build marcaram 90 pontos em ambas. O score do Lighthouse varia com tarefas longas e não deve ser comparado a uma única execução externa como se fosse ambiente idêntico.

| Métrica | Referência informada pelo usuário | Antes desta rodada, medição local | Depois, duas medições locais |
|---|---:|---:|---:|
| Pontuação | 79 | 74 | 90 e 90 |
| FCP | não informado nesta nova referência | 1,1 s | 1,1 s em ambas |
| LCP | elemento a investigar | 3,7 s | 3,4–3,5 s |
| TBT | não informado nesta nova referência | 580 ms | 120–140 ms |
| CLS | não informado nesta nova referência | 0 | 0 |
| Speed Index | não informado nesta nova referência | 3,0 s | 2,5–2,7 s |
| Payload | não informado nesta nova referência | 1.395 KiB | 1.335 KiB (1.366.896 B) |
| Economia de imagens estimada | 112 KiB | 158 KiB | 77 KiB |
| JS não utilizado estimado | 55 KiB | 55 KiB | 55 KiB |
| JS legado estimado | 12 KiB | 12 KiB | 12 KiB |

O LCP continua sendo `img.hero-image`, já com preload, prioridade alta e carregamento eager; essas verificações passaram. O tempo ainda ficou em 3,4–3,5 s, acima da meta de 2,5 s. O TBT caiu de 580 para 120–140 ms nesta comparação local, mas ainda não alcança os 40 ms registrados no primeiro resultado do usuário. O Lighthouse encontrou cinco tarefas longas; a maior durou 214 ms no chunk compartilhado `794`.

### Alertas que permanecem

- **Render-blocking:** o insight estimou 200 ms no teste final e lista os dois CSS do Next. O valor varia entre sessões e não é igual aos 410 ms fornecidos pelo usuário. Os arquivos são necessários para o primeiro desenho visual; não usei carregamento tardio de CSS que pudesse causar flash ou layout sem estilo.
- **Árvore de dependências:** a cadeia crítica mais longa foi 70 ms na última execução, formada pelo documento e CSS. O insight continua sinalizando a cadeia, embora o CSS da fonte Manrope já seja pré-carregado desde a rodada anterior.
- **JavaScript não utilizado:** estimativa permanece em 55 KiB, atribuída ao runtime compartilhado do Next e ao chunk de cliente. A troca para `LazyMotion` já havia sido aplicada na rodada anterior. Não removi animações para baixar o número.
- **JavaScript legado:** ainda são estimados 12 KiB no chunk compartilhado `794`. Removi `flat` e `flatMap` do código da aplicação, mas o alerta do Lighthouse continua localizado no runtime do Next. Não alterei a matriz de navegadores suportados nem instalei polyfills.
- **Reflow:** a última execução passou no insight de reflow forçado; uma medição anterior desta rodada apontava cerca de 54 ms. A leitura síncrona de `offsetWidth` no wordmark já havia sido removida. Como a atribuição varia e os chunks são minificados, ainda não atribuo o alerta geral a uma função específica.
- **Imagens:** a economia estimada caiu para 77 KiB, abaixo dos 112 KiB da referência fornecida, mas o Lighthouse ainda sugere compressão/redimensionamento de alguns recursos. Não reduzi mais as imagens do smartphone e do notebook: o enquadramento amplia esses assets durante a introdução, e perda de resolução ficaria visível.
- **DOM:** a contagem manual atual é 701 elementos após a introdução. O alerta específico não apareceu nos diagnósticos emitidos por esta versão do Lighthouse; a redução de duplicatas foi segura, mas não comprova por si só que a instalação original ultrapassava um limite de DOM.

### Testes executados

- `npm run build`: passou (Next.js 16.4.6, Webpack).
- `npm run typecheck`: passou.
- Lighthouse mobile: duas execuções do build final, ambas com score 90; sem falhas de requisição. A descoberta e a prioridade do LCP passaram.
- Chrome headless: 390 px mobile e 1.440 px desktop retornaram HTTP 200, sem erros de console, exceções, requisições falhas ou overflow horizontal. A variante de capa correta carregou em cada viewport.
- As cinco imagens foram decodificadas e comparadas contra o backup; dimensões e canais de transparência foram preservados.
- O INP de campo continua sem medição; requer dados reais de usuários.

## Auditoria 4: LCP, imagens responsivas e layout da introdução

Data: 7 de dezembro de 2026. Os arquivos originais alterados nesta rodada foram copiados para `/tmp/utopic-performance-backup-20261207/` antes das edições.

### Diagnóstico e alterações

- **LCP da Hero:** o Lighthouse continua identificando `img.hero-image`. O componente em `components/home.tsx` já usa `next/image`, preload, `fetchPriority="high"`, `sizes` e carregamento eager; os três checks de descoberta e prioridade passaram nas execuções. A medição local não reproduziu o atraso de renderização de 2.030 ms informado pelo PageSpeed: os dois relatórios finais mediram 81,5 ms e 95,2 ms para esse subtempo. Não alterei a imagem ou a sequência do preloader sem reproduzir a causa.
- **Dimensões de imagem:** no relatório local, o notebook mobile aparecia como 768 × 512 px para um alvo efetivo de aproximadamente 646 × 431 px em viewport 412 px/DPR 1,75. Criei variantes WebP 512 × 341 e 672 × 448 mantendo transparência e qualidade 88; `components/benefits.tsx` agora seleciona a fonte por `srcset` e `sizes`. No viewport de 412 px, a transferência da imagem caiu de 67.156 B para 47.396 B, economia de 19.760 B (29,4%). Em 320 px, a variante selecionada pesa 31.116 B.
- **Imagens cinematográficas:** reencodei `public/intro/smartphone.webp` e `public/intro/fcsk-mobile.webp` em WebP qualidade 80, mantendo dimensões e canal alpha do smartphone. Comparadas no tamanho apresentado pelo Lighthouse, as versões tiveram SSIM 0,99992 e 0,99910. Os arquivos foram de 55.742 B para 48.442 B e de 20.890 B para 15.768 B. A verificação local da entrega reduziu a oportunidade restante de imagens de 77 KiB para 36 KiB; ainda há uma estimativa de 36 KiB associada ao telefone da introdução, pois o zoom amplia o dispositivo na tela.
- **Reflow no zoom:** `components/cinematic-intro.tsx` deixou de ler `offsetWidth`, `clientWidth` e `getComputedStyle` ao atualizar o zoom. O cálculo agora usa dimensões já fornecidas pelo `ResizeObserver`, preservando os fatores de escala desktop e mobile. O insight de reflow ainda registrou 39,7 ms não atribuídos na última execução; portanto, não considero todo o problema resolvido nem atribuo esse restante a uma função do projeto.
- **JavaScript, CSS e DOM:** o chunk `794` segue identificado como runtime compartilhado do Next.js; o código reportado como não utilizado inclui esse runtime e o chunk da rota. Permaneceram 12 KiB de JavaScript legado e cerca de 56 KiB não utilizados. As duas folhas CSS continuam bloqueando a renderização, com estimativa variável de 150–210 ms. A contagem observada foi 707 elementos, próxima aos 731 informados, e não identifiquei uma estrutura segura para remover sem risco às seções. Não alterei dependências nem o suporte a navegadores.

### Medições locais

Build de produção em Next.js 16.4.6/Webpack e Lighthouse 13.6.0, Chrome headless, viewport mobile 412 × 823, DPR 1,75 e throttling simulado lento. Uma execução anterior à rodada tinha 0,81 pontos, FCP 1,1 s, LCP 2,7 s, TBT 562 ms, CLS 0, Speed Index 3,3 s e payload 1.366.946 B. Duas execuções após a rodada variaram:

| Métrica | Antes da rodada | Depois da rodada, duas execuções |
|---|---:|---:|
| Pontuação Lighthouse | 0,81 | 0,90 e 0,95 |
| FCP | 1,1 s | 1,1 s nas duas |
| LCP | 2,7 s | 3,4 s e 2,7 s |
| TBT | 562 ms | 160 ms e 100 ms |
| CLS | 0 | 0 nas duas |
| Speed Index | 3,3 s | 2,7 s e 2,4 s |
| Payload total | 1.366.946 B | 1.334.584 B |
| Economia estimada em imagens | 77 KiB | 36 KiB |
| JavaScript não utilizado | 55.995 B | 55.995–56.049 B |

O payload caiu 32.362 B (2,4%) nesta comparação local. A variação entre execuções impede atribuir a melhora de pontuação ou TBT somente a esta rodada; o ganho comprovado diretamente no payload vem das imagens descritas acima. O LCP total variou de 2,7 a 3,4 s, então a meta de 2,5 s não foi comprovada nesta rodada. A nota 0,95 apareceu em uma das duas execuções e não é uma garantia de resultado no PageSpeed público.

### Validação e pendências

- `npm run build`: passou após as alterações de código e assets.
- Lighthouse 13.6.0: duas execuções finais; prioridade, descoberta no HTML e eager load do LCP passaram em ambas.
- Chrome headless: português e inglês nas larguras 320, 375, 390, 430 e 768 px; sem overflow horizontal. As imagens responsivas carregaram.
- Permanecem os 12 KiB de JavaScript legado, cerca de 56 KiB de JavaScript não utilizado, o CSS bloqueante, uma estimativa residual de imagem e reflows não atribuídos. Para atribuir tarefas longas e o atraso externo de 2.030 ms é necessário um trace da mesma página/sessão do PageSpeed, com source maps do build publicado.
- INP de campo não é inferível por esta medição; requer dados reais (CrUX/RUM). Nenhuma dependência foi instalada.
