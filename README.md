# NOVIX TV

Portal independente para organizar links de canais e transmissões públicas/gratuitas.

## Publicar no GitHub Pages
1. Extraia o ZIP.
2. Envie todos os arquivos para a raiz do repositório GitHub.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
5. Salve e aguarde a publicação.

## Importante
- O site não hospeda nem retransmite canais; apenas apresenta links para páginas oficiais.
- Alguns transmissores bloqueiam players incorporados. Use **Abrir transmissão** quando necessário.
- A lista é uma seleção inicial de páginas oficiais e serviços gratuitos; disponibilidade, idioma, região e programação podem mudar.
- Não há promessa de que todos os links transmitam 24 horas por dia.
- Respeite os termos e direitos de cada emissora. Não adicione listas IPTV piratas ou transmissões sem autorização.
- Para adicionar um canal, edite `app.js` e acrescente um objeto ao array `channels`, com `name`, `category`, `initial`, `description` e `url`.
- O projeto não inclui conteúdo adulto; foi pensado como catálogo de programação geral.

## Personalização
Edite `style.css` para alterar cores e `app.js` para organizar categorias e canais.
