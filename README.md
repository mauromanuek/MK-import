# MK IMPORT — Demonstração Comercial (Site Estático)

Plataforma demonstrativa de compras nos Estados Unidos e importação internacional, concebida como aplicação web estática independente.

## Desenvolvimento local

```bash
npm install
npm run dev
```

## Compilação para produção (Site Estático)

```bash
npm run build
```

Os ficheiros estáticos finais são gerados na pasta `dist/`.

## Deploy no Render (Static Site) via GitHub

1. Envie este repositório para o **GitHub**.
2. No painel do **Render**, seleccione **New + → Static Site** (ou use o ficheiro `render.yaml` incluído).
3. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Todos os dados da demonstração funcionam directamente no navegador com persistência local (`localStorage`), sem necessidade de servidor ou base de dados externa.
