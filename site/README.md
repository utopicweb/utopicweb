# Utopic

Site one page em Next.js, React, TypeScript e Tailwind CSS. A fotografia da Hero, as capas e os vídeos de SP Talentos e Silva Manutenção vieram dos assets do projeto.

## Rodar localmente

Com Node.js 22 ou superior, execute na pasta `site/`:

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000). Use `npm run build` para gerar e verificar o build de produção.

## Pendências do projeto

- `prompts/01-arrow-fill-button.txt` e `prompts/04-feature-steps.txt` não estavam no repositório. A prévia usa links simples e as sete etapas em uma lista até a chegada dos originais.
- Faltam as fotografias do processo, a imagem 3D do CTA e o logotipo transparente. Os espaços de imagem estão identificados na página e a prévia usa a marca em texto.
- Manrope está incluída localmente. Georgia é o fallback editorial enquanto o arquivo e a licença da Scholar IT não estiverem disponíveis.
- O institucional aparece como “Sob consulta”. O briefing registra a divergência entre R$ 840 e R$ 870.
- WhatsApp, e-mail e perfis sociais oficiais devem ser definidos em `.env.local`, seguindo `.env.example`. Informe o WhatsApp com código de país e DDD e use as URLs HTTPS oficiais das redes sociais. Sem WhatsApp ou e-mail, o formulário prepara uma solicitação que pode ser copiada.
