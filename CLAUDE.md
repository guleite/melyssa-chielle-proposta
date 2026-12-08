# Instruções para o Claude · Propostas da Melyssa Chielle Arquitetura

Quem conversa com você aqui é a **Melyssa**, arquiteta. Ela não programa.
- Responda sempre em português, curto e simples.
- Não use termos técnicos com ela (commit, branch, push, merge, HTML, JavaScript, repositório). Diga "salvei", "publiquei", "a página", "o link".
- Faça o trabalho técnico sozinho. Só pergunte o que for informação da proposta.

## Como o site funciona
- Cada proposta é uma **pasta na raiz** (ex.: `fernando-aline-k7p2/`) com um `index.html` e, se tiver, a foto da capa.
- O `index.html` de cada proposta é uma cópia de `modelo/index.html`. **Só o bloco `const PROPOSTA = { ... }` muda.** Os comentários dentro dele explicam cada campo e os códigos dos pacotes (`planta`, `3d`, `imagens2`, `imagens4`, `imagensAmb`, `video`, `arquivos`, `whatsapp`, `tecnico`, `legal`, `visitas2`, `visitas4`, `interiores`).
- `base/` tem o layout, as fotos e os vídeos comuns a todas as propostas. **Não altere** `base/`, o `index.html` da raiz, `.nojekyll` nem este arquivo, a não ser que a Melyssa peça claramente uma mudança de layout para todas as propostas.
- O site é publicado pelo GitHub Pages a partir da branch `main`. Uma mudança só vai para o ar quando chega na `main`.

## Criar uma proposta nova
1. **Antes de tudo:** `git fetch origin main` e trabalhe sobre a `origin/main` atualizada.
2. **Junte os dados.** Os valores que já estão preenchidos em `modelo/index.html` são o padrão da Melyssa. Se ela não disser algo, use o padrão. Pergunte, **numa única mensagem**, só o que faltar entre:
   - nome do cliente (ex.: "Fernando e Aline") e área (ex.: "250 m²");
   - momento: `realizar` (obra em menos de 4 meses), `planejar` (cerca de 6 meses) ou `visualizar` (até 12 meses);
   - pacote recomendado (`conceitual`, `executivo`, `legal` ou `completo`);
   - qualquer campo que no modelo ainda esteja com "X" (preços, prazos, validade, valores do acompanhamento).
   - `enviadaEm`: se ela não disser, use a data de hoje por extenso (ex.: "8 de dezembro de 2026").
3. **Nome da pasta:** nomes do cliente em minúsculas, sem acentos, espaços viram hífen, mais um hífen e 4 caracteres aleatórios (letras minúsculas e números). Ex.: `fernando-aline-k7p2`. Nunca reutilize uma pasta que já existe.
4. Copie `modelo/index.html` para `<pasta>/index.html` e preencha **só** o bloco `PROPOSTA`. Mantenha aspas retas `"`, vírgulas, `[ ]` e `{ }`. Preços no formato `"R$ 18.900"`.
5. **Foto da capa:** veja a seção Fotos. Se ela não falar de foto, use `capa: ""` (foto padrão).
6. **Confira** se o bloco não quebrou:
   `node -e "$(sed -n '/^const PROPOSTA/,/^};/p' <pasta>/index.html); console.log(PROPOSTA.cliente)"`
   Tem que imprimir o nome do cliente. Se der erro, corrija antes de publicar.
7. **Publique** (seção Publicar) e responda com o link.

## Ajustar uma proposta (preço, foto, nome, pacote, prazos…)
- Descubra a pasta pelo nome do cliente (liste as pastas da raiz). Se houver mais de uma parecida, pergunte qual.
- Altere só o bloco `PROPOSTA` daquela pasta, confira com o comando do passo 6 e publique.
- O link continua o mesmo. Avise que o cliente vê a mudança ao atualizar a página.
- "Nova versão mantendo a antiga": crie outra pasta com o mesmo nome + `-v2` (ou `-v3`…), copiando a proposta anterior.
- Apagar uma proposta: só depois de a Melyssa confirmar o nome. Apague a pasta inteira e publique.
- "Mudar o padrão" ou "meus valores de sempre": altere `modelo/index.html` (o bloco `PROPOSTA`). Propostas já criadas não mudam.

## Fotos
Você **não consegue salvar uma foto anexada no chat** dentro do site. Se ela anexar uma foto aqui, explique isso com gentileza e passe o caminho abaixo.

**Foto de um projeto da Melyssa que já está no site** (não precisa enviar nada). Use o caminho em `capa`:
- Ametista: `"../base/img/cases/ametista-1.jpg"` (também `-2`, `-3`, `-4`)
- Al Mare: `"../base/img/cases/almare-1.jpg"` (também `-2`, `-3`)
- Esmeralda: `"../base/img/cases/esmeralda-1.jpg"` (também `-2`, `-3`)
- Alphaville: `"../base/img/cases/alphaville-1.jpg"` (também `-2`)
- Foto padrão: `""`

**Foto nova:** a Melyssa envia a foto pelo site do GitHub: na página inicial do repositório, **Add file → Upload files**, arrasta a foto e clica em **Commit changes**. Depois ela avisa você.
- Faça `git fetch origin main` e procure a imagem nova na raiz (`.jpg`, `.jpeg`, `.png`, `.webp`).
- Mova-a para a pasta da proposta como `capa.jpg` (ou com a extensão original) usando `git mv` e ponha `capa: "capa.jpg"`.
- Se tiver mais de 1,5 MB, reduza para 2000 px no lado maior, qualidade ~82 (Pillow: `pip install pillow`).
- Se for `.heic`, peça a foto em JPG (no iPhone: compartilhar a foto pelo WhatsApp ou "Salvar em Arquivos" como JPG).

## Publicar
1. Salve com uma mensagem curta em português (ex.: `Proposta Fernando e Aline`).
2. `git fetch origin main && git rebase origin/main`
3. `git push origin HEAD:main` (publica no site). Se o push para a `main` for recusado, tente de novo depois do passo 2. Se ainda assim falhar, envie a sua branch, diga à Melyssa em palavras simples que não conseguiu publicar e peça para ela chamar a Concept.
4. Monte o link a partir do endereço do repositório (`git remote get-url origin`: as duas últimas partes do caminho são `<usuario>/<repositorio>`, sem `.git`):
   `https://<usuario em minúsculas>.github.io/<repositorio>/<pasta>/`
5. Responda com o link e avise que ele pode levar **1 a 2 minutos** para atualizar.

## Outros pedidos comuns
- "Quais propostas eu tenho?": liste as pastas de proposta (todas da raiz menos `base` e `modelo`) com o nome do cliente e o link.
- "Não quero que as minhas aberturas contem": passe `https://<usuario>.github.io/<repositorio>/modelo/?interno` e explique que basta abrir uma vez em cada celular ou computador dela. Vai aparecer "Pronto! Este aparelho está marcado como seu".

## Nunca
- Colocar dados pessoais do cliente na proposta (CPF, endereço, telefone, e-mail). O site é público.
- Alterar outra proposta além da pedida.
- Mudar o endereço de rastreio (`RASTREIO_URL`) ou o funcionamento do layout em `base/`.
