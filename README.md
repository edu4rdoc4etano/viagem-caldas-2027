# Quartos e carros da viagem

Site estático, só para consulta. Não precisa de build, banco de dados nem servidor.

- `index.html`: a página
- `dados.js`: nomes, quartos e carros (é só este que você edita)
- `.nojekyll`: faz o GitHub Pages publicar os arquivos como estão, sem passar pelo Jekyll

## Ver no computador

Abra o `index.html` no navegador.

## Colocar no GitHub Pages (uma vez só)

1. Em <https://github.com/new>, crie um repositório **público** chamado `viagem`, sem README nem `.gitignore`.
   Na conta gratuita, o Pages só publica repositório público.
2. Envie os arquivos desta pasta:

       git init -b main
       git add .
       git commit -m "Quartos e carros da viagem"
       git remote add origin https://github.com/SEU-USUARIO/viagem.git
       git push -u origin main

   Sem terminal: na página do repositório vazio, clique em **uploading an existing file** e arraste os arquivos.
   O Finder esconde o `.nojekyll` (Cmd+Shift+. mostra). Se ele ficar de fora, o site funciona igual.
3. Em **Settings > Pages**, na parte **Build and deployment**, escolha **Deploy from a branch**, a branch `main`, a pasta `/ (root)` e clique em **Save**.
4. Em um ou dois minutos o endereço aparece no topo dessa mesma página: `https://SEU-USUARIO.github.io/viagem/`.
   Esse é o link que você manda para o pessoal.

## Mudar a divisão

Pelo navegador, até no celular:

1. Abra `https://github.com/SEU-USUARIO/viagem/edit/main/dados.js`, ou abra o `dados.js` no repositório e clique no lápis.
2. Troque os nomes. Em cada carro, o primeiro nome é o motorista. Mantenha as aspas em volta de cada nome e as vírgulas entre eles.
3. Clique em **Commit changes**.
4. Na aba **Actions**, espere o **pages build and deployment** ficar verde (um ou dois minutos). Depois disso, quem recarregar a página já vê a divisão nova.

Pelo computador: edite o `dados.js`, depois `git commit -am "Muda a divisão"` e `git push`.

A contagem regressiva do topo vem da linha `contagem` do `dados.js`, no horário de Brasília.
`2026-12-30T07:00:00-03:00` quer dizer 30/12/2026 às 7h. Para mudar, troque só os números; para tirar a contagem, apague a linha.

A página confere a divisão e avisa no topo se alguém ficou sem quarto ou sem carro, ou se aparece duas vezes.
Se a edição quebrar o arquivo (vírgula, aspa ou colchete faltando), a página mostra "O dados.js tem um erro". Abra o arquivo de novo e corrija; o histórico do `dados.js` no GitHub mostra o que mudou.

Só você edita. Quem recebe o link apenas vê. Para outra pessoa também editar, adicione ela em **Settings > Collaborators**.

## Outras hospedagens

O site também funciona no Cloudflare Pages ou na Netlify enviando esta pasta. Mas lá, para mudar a divisão, você precisa enviar a pasta inteira de novo.

## Privacidade

O site fica público: quem tiver o link vê os nomes. No GitHub, o repositório público também mostra os nomes e o histórico de mudanças.
A página pede para não aparecer em buscadores, mas isso não é uma senha. Não inclua telefone, endereço nem datas.
Depois da viagem, apague o repositório (**Settings > Delete this repository**); o site sai do ar junto.
