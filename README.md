# Magno Locações — site

Site estático (HTML, CSS e JS puro) da locadora de motos CG 160 em Goiânia e Aparecida de Goiânia.

## Estrutura

```
index.html          página principal
404.html            página de erro
css/style.css       estilos
js/main.js          menu, montador de pedido no WhatsApp e mapa
assets/             favicon, imagem de compartilhamento e fontes
robots.txt, sitemap.xml, site.webmanifest, .nojekyll
```

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `magno-locacoes`.
2. Envie todos os arquivos desta pasta para a raiz do repositório (inclusive o `.nojekyll`).
3. No repositório: **Settings › Pages › Build and deployment** › Source: *Deploy from a branch* › Branch: `main` / `(root)` › Save.
4. Em 1 a 2 minutos o site fica em `https://SEU-USUARIO.github.io/magno-locacoes/`.

## Antes de publicar: troque a URL

Substitua `https://SEU-USUARIO.github.io/magno-locacoes/` pela URL real em:

- `index.html` (canonical, Open Graph, Twitter e JSON-LD)
- `sitemap.xml`
- `robots.txt`

Se usar domínio próprio (ex.: `magnolocacoes.com.br`), crie um arquivo `CNAME` com o domínio e use essa URL nos lugares acima.

## O que conferir no texto

Alguns dados são de exemplo e precisam ser confirmados com a empresa:

- Horário de atendimento (seg. a sáb., 8h às 18h) — no texto e no JSON-LD
- Itens inclusos nos planos (manutenção, troca de óleo etc.)
- Caução, formas de pagamento e regras de manutenção no FAQ (no HTML **e** no JSON-LD do FAQ)
- Os valores dos planos aparecem como "Pedir valor". Para mostrar preços, edite a tabela em `#planos`.

## Depois de publicar (SEO)

1. Cadastre o site no **Google Search Console** e envie o `sitemap.xml`.
2. Crie ou atualize o **Perfil da Empresa no Google** com o link do site: é o que mais pesa para aparecer em "aluguel de moto Goiânia" no mapa.
3. Teste os dados estruturados em https://search.google.com/test/rich-results
