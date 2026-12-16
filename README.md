# Site Daniel Dantas Advocacia

Página única em HTML, CSS e JavaScript puros. Sem frameworks e sem etapa de build.

## Arquivos
- `index.html`: estrutura e SEO básico (título, descrição, Open Graph)
- `conteudo.js`: **todos os textos e contatos** (edite só este arquivo para mudar o conteúdo)
- `estilos.css`: cores, fontes e layout (variáveis no topo)
- `script.js`: monta o conteúdo e controla menu, rolagem e efeitos
- `assets/`: coloque aqui `foto.jpg` e `banner.png`

## Como preencher
1. Copie `foto.jpg` (ideal 800×1000 px, até ~200 KB) e `banner.png` para `assets/`. O banner é usado como imagem de compartilhamento; o rosto não recebe filtros nem cortes além do enquadramento (`--foto-posicao` em `estilos.css`).
2. Em `conteudo.js`, contato, endereço e horário já são os reais. O número da **OAB** ainda é fictício: troque antes de publicar. `whatsappNumero` leva só dígitos, por exemplo `5584986633251`. Se ficar vazio, o botão leva à seção de contato.
3. Se mudar o título ou a descrição em `conteudo.js`, repita em `index.html` (robôs sem JavaScript leem só o HTML).

## Testar
Abra `index.html` no navegador, ou rode `python3 -m http.server` na pasta.

## Publicar
Envie todos os arquivos e a pasta `assets/` para a raiz do site: Netlify (arrastar a pasta), GitHub Pages, Cloudflare Pages ou hospedagem comum por FTP. Depois de publicar, troque `assets/banner.png` em `og:image` pelo endereço completo da imagem.

## Publicidade (Provimento 205/2021)
O texto evita promessa de resultado, gratuidade, preços, depoimentos e números de causas ou clientes. Ao editar, mantenha a linguagem informativa. A política de privacidade é um modelo e o advogado deve revisá-la, assim como todo o conteúdo, antes de publicar.

## Rolagem por seção
No computador, a rolagem do mouse passa de seção em seção (bloco "Rolagem por seção" no final de `script.js` e de `estilos.css`). Para rolagem livre, apague os dois blocos.

## Bloco de números (demonstração)
A seção "Nossa atuação em números" usa dados fictícios e serve só para ver o layout. **Não publique.** Para removê-la, use `exibir: false` em `resultados` no `conteudo.js`.

## Textura
As seções azuis têm linhas douradas muito finas (variáveis `--textura` e `--textura2` no topo de `estilos.css`). Para deixá-las mais ou menos visíveis, mude o `.05`; para remover, troque as duas variáveis por `none`.
