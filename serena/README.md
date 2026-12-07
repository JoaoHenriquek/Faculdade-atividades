# Serena — tela inicial

Reprodução da tela inicial do PDF com HTML semântico, CSS e Tailwind CSS compilado localmente (sem CDN).

Abra `index.html` no navegador. O arquivo `styles.css` já está compilado.

## Estrutura

```text
serena/
├── index.html          # Tela inicial e formulário de gastos
├── app.js              # Menu, cadastro e edição de gastos
├── styles.css          # CSS compilado, incluído no Git
├── src/styles.css      # Tailwind e variáveis de estilo
├── package.json        # Dependências e scripts
├── package-lock.json   # Versões das dependências
└── .gitignore          # Ignora dependências e arquivos temporários
```

Para alterar e recompilar:

```sh
npm ci
npm run build
# ou npm run dev para recompilar ao salvar
```

Os tokens de cores e raio ficam em `src/styles.css`, em `@theme`; outras variáveis de borda e controles ficam em `:root`.

Layout com menu lateral em telas grandes, menu recolhível em telas pequenas e tabela transformada em lista no celular. Formulário acessível para adicionar e editar gastos; os dados são apenas demonstrativos e ficam em memória até recarregar a página. As outras telas do PDF não fazem parte desta implementação.

## Subir no Git

Execute dentro da pasta `serena`, substituindo a URL pelo seu repositório:

```sh
git init
git add .
git commit -m "Adiciona painel Serena responsivo"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main
```

`node_modules/` e `tmp/` são ignorados pelo Git.
