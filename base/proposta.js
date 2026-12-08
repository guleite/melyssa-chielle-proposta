/* ==========================================================================
   MELYSSA CHIELLE · PROPOSTA COMERCIAL — layout e funcionamento (comum a todas)
   Não é preciso mexer aqui para criar uma proposta: os dados ficam no
   index.html de cada pasta (bloco PROPOSTA).
   ========================================================================== */

// endereço desta pasta "base" (imagens e vídeos comuns ficam aqui)
const BASE = (document.currentScript && new URL(".", document.currentScript.src).href) || "../base/";

(function () {
  const P = PROPOSTA;
  const zap = (msg) => `https://wa.me/${P.whatsapp}?text=${encodeURIComponent(msg)}`;

  const ICONE_FOTO = '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.3" aria-hidden="true"><rect x="3" y="5" width="18" height="14"/><circle cx="12" cy="12" r="3.4"/><path d="M8 5l1.4-2h5.2L16 5"/></svg>';
  const ICONE_SIM = '<svg viewBox="0 0 16 16" fill="none" stroke-width="1.8" aria-hidden="true"><path d="M2.5 8.5l3.5 3.5 7.5-8"/></svg>';
  const ICONE_NAO = '<svg viewBox="0 0 16 16" fill="none" stroke-width="1.4" aria-hidden="true"><path d="M3.5 8h9"/></svg>';
  const SETA = '<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M3 4c14-2 26 4 31 20"/><path d="M28 19l6 6 3-8"/></svg>';
  const AMPLIAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>';
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z"/></svg>';
  const FECHAR = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  const SETA_E = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg>';
  const SETA_D = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg>';

  function foto(src, rotulo, detalhe) {
    if (src) return `<div class="foto com-imagem"><img src="${src}" alt="${rotulo}"${rotulo === "capa" ? ` fetchpriority="high" onerror="this.onerror=null;this.src='${BASE}img/capa.jpg'"` : ' loading="lazy"'}></div>`;
    return `<div class="foto" role="img" aria-label="Espaço para foto: ${rotulo}">
      <div class="rotulo">${ICONE_FOTO}<b>Foto: ${rotulo}</b>${detalhe ? `<span>${detalhe}</span>` : ""}</div></div>`;
  }

  // Itens que podem entrar em um pacote, na ordem em que aparecem
  const ITENS = [
    { id: "planta", texto: "Planta de layout humanizada" },
    { id: "3d", texto: "Desenvolvimento 3D arquitetônico" },
    { id: ["imagens2", "imagens4", "imagensAmb"], texto: "Imagens realistas",
      var: { imagens2: "2 imagens externas", imagens4: "4 imagens externas", imagensAmb: "Externas e de cada ambiente" } },
    { id: "video", texto: "Vídeo explicativo do projeto + PDF" },
    { id: "arquivos", texto: "Arquivos .dwg e .skp" },
    { id: "whatsapp", texto: "Assessoria por WhatsApp" },
    { id: "tecnico", texto: "Detalhamento técnico para construção",
      det: "Plantas, cobertura, cortes, elevações, forro, iluminação, piso e esquadrias" },
    { id: "legal", texto: "Projeto legal", det: "Aprovação na prefeitura com toda a documentação" },
    { id: ["visitas2", "visitas4"], texto: "Visitas na obra", var: { visitas2: "2 visitas", visitas4: "4 visitas" } },
    { id: "interiores", texto: "Projeto preliminar de interiores", det: "Com humanização interna" }
  ];

  function listaPacote(p) {
    return ITENS.map(item => {
      const ids = [].concat(item.id);
      const achado = ids.find(i => p.inclui.includes(i));
      const extra = achado && item.var ? item.var[achado] : item.det;
      return `<li class="${achado ? "sim" : "nao"}">${achado ? ICONE_SIM : ICONE_NAO}
        <span>${item.texto}${extra ? `<small>${extra}</small>` : ""}</span></li>`;
    }).join("");
  }

  const MOMENTOS = [
    { id: "realizar", nome: "Realizar", quando: "Obra em menos de 4 meses",
      texto: "Vocês querem começar a construir logo e precisam de todos os projetos: arquitetônico, legal e complementares." },
    { id: "planejar", nome: "Planejar", quando: "Obra em cerca de 6 meses",
      texto: "É a fase que evita gastos desnecessários. O projeto completo dá previsibilidade de custos e toda a base para orçar." },
    { id: "visualizar", nome: "Visualizar", quando: "Obra em até 12 meses",
      texto: "Vocês já têm o terreno e o sonho. Aqui a casa ganha forma para vocês enxergarem o lar antes de começar." }
  ];

  // Exemplos reais de cada entrega (fixos no modelo, iguais em todas as propostas)
  const EX = BASE + "img/exemplos/";
  const ENTREGAS = [
    { nome: "Planta de layout", texto: "A casa vista de cima, humanizada, com legenda e medidas.", desenho: true,
      fotos: [["planta-1", "Planta humanizada · Casa Refúgio, 1º pavimento"], ["planta-2", "Planta humanizada · Casa Alpes"],
              ["planta-3", "Planta humanizada · Casa Sossego, térreo"], ["planta-4", "Planta humanizada · Casa Esperança, térreo"]] },
    { nome: "Desenvolvimento 3D", texto: "O volume da casa no terreno, para entender cada espaço.", desenho: true,
      fotos: [["3d-1", "Volumetria da casa no terreno"], ["3d-2", "Perspectivas em corte"]] },
    { nome: "Imagens realistas", texto: "Como a casa vai ficar de verdade, por dentro e por fora.",
      fotos: [["imagens-1", "Fachada"], ["imagens-2", "Fachada, outro ângulo"], ["imagens-4", "Cozinha e jantar"],
              ["imagens-6", "Living"], ["imagens-3", "Suíte"], ["imagens-5", "Suíte com closet"]] },
    { nome: "Projeto executivo", texto: "Todo o detalhamento que a obra precisa para construir e orçar.", desenho: true,
      fotos: [1, 2, 3, 4, 5, 6, 7, 8].map(n => [`executivo-${n}`, `Prancha do projeto executivo · ${n} de 8`]) },
    { nome: "Projeto legal", texto: "Os documentos para aprovar a construção na prefeitura.", desenho: true,
      fotos: [["legal-1", "Pranchas para aprovação na prefeitura"]] },
    { nome: "Projeto de interiores", texto: "Marcenaria, materiais e cada ambiente pensado em detalhe.",
      fotos: [["interiores-4", "Living · imagem realista"], ["interiores-5", "Suíte master · imagem realista"],
              ["interiores-1", "Detalhamento de interiores"], ["interiores-2", "Cozinha · planta e vistas"], ["interiores-3", "Marcenaria detalhada"]] }
  ];

  const ETAPAS = [
    { fase: "Início", nome: "Apresentação", texto: "Vocês conhecem o escritório, os serviços e esta proposta." },
    { fase: "Início", nome: "Contrato", texto: "Assinatura virtual, investimento acertado e projeto iniciado." },
    { fase: "Ideias", nome: "Briefing", texto: "Vocês enviam inspirações e os dados do lote: matrícula, localização, fotos e vídeos do entorno." },
    { fase: "Ideias", nome: "Alinhamento", texto: "Uma reunião para unir as ideias e dar ao projeto a essência de vocês." },
    { fase: "Criação", nome: "Projeto preliminar", texto: "Planta e volumetria da casa, com direito a duas revisões." },
    { fase: "Criação", nome: "Imagens realistas", texto: "Com o preliminar aprovado, a casa ganha imagens realistas." },
    { fase: "Para construir", nome: "Detalhamento", texto: "Executivo, legal e compatibilização com os projetos de engenharia, se contratados." },
    { fase: "Para construir", nome: "Entrega", texto: "Reunião final para tirar dúvidas e uma caixa com um presente especial." }
  ];

  // Depoimentos em vídeo e áudio (destaque "Feedbacks" do Instagram)
  const DEPO_VIDEOS = [
    { video: BASE + "video/depo-1.mp4", capa: BASE + "img/poster-depo-1.jpg", frase: "Vocês entenderam meu sonho", quem: "Feedback de cliente", dur: "0:30" },
    { video: BASE + "video/depo-2.mp4", capa: BASE + "img/poster-depo-2.jpg", frase: "Você não tem apenas um trabalho, tem uma missão", quem: "Áudio de cliente", dur: "0:34" },
    { video: BASE + "video/depo-3.mp4", capa: BASE + "img/poster-depo-3.jpg", frase: "Residencial Miraggio", quem: "Áudio de cliente · Santa Cruz do Sul", dur: "0:33" },
    { video: BASE + "video/depo-4.mp4", capa: BASE + "img/poster-depo-4.jpg", frase: "Retratada em um livro de arquitetura", quem: "@marinazari · cliente", dur: "0:19" }
  ];

  const DEPOIMENTOS = [
    { nome: "Gabriela Moquiutti", texto: "Super indico, foi o melhor investimento da minha vida. Profissional super competente, dedicada e atenciosa." },
    { nome: "Filipe Freitas", texto: "Tive uma comunicação muito acessível e assertiva com a arquiteta. Superou as minhas expectativas." },
    { nome: "Nani Badan", texto: "Excelência no atendimento, perfeição em cada detalhe. Super indico." }
  ];

  // Projetos reais (mesmos dados da landing page)
  const CS = BASE + "img/cases/";
  const CASES = [
    { nome: "Casa Ametista", dados: [["Área construída", "204,80 m²"], ["Terreno", "363,43 m²"], ["Local", "Reserva do Arvoredo"]],
      fotos: ["ametista-1", "ametista-2", "ametista-3", "ametista-4"] },
    { nome: "Casa Al Mare", dados: [["Área construída", "477,71 m²"], ["Terreno", "450,00 m²"], ["Programa", "4 suítes"]],
      fotos: ["almare-1", "almare-2", "almare-3"] },
    { nome: "Casa Alphaville", dados: [["Área construída", "245,88 m²"], ["Terreno", "420,00 m²"], ["Local", "Condomínio Alphaville"]],
      fotos: ["alphaville-1", "alphaville-2"] },
    { nome: "Casa Esmeralda", dados: [["Área construída", "146,41 m²"], ["Terreno", "302,02 m²"], ["Local", "Reserva do Arvoredo"]],
      fotos: ["esmeralda-1", "esmeralda-2", "esmeralda-3"] }
  ];

  const html = `
  <section class="capa" data-secao="Capa">
    ${foto(P.capa || BASE + "img/capa.jpg", "capa", "Fachada ou ambiente de destaque")}
    <div class="capa-texto">
      <img class="logo" src="${BASE}img/logo.svg" alt="Melyssa Chielle Arquitetura e Interiores">
      <div>
        <p class="nota">Sejam bem-vindos,</p>
        <h1>${P.cliente}</h1>
        <p class="resumo">Esta é a proposta para o projeto da casa de vocês, de até ${P.area}.</p>
      </div>
      <p class="meta">Enviada em ${P.enviadaEm}<br>Válida por ${P.validadeDias} dias</p>
    </div>
  </section>

  <section class="faixa" data-secao="Quem sou">
    <div class="miolo sobre">
      ${foto(BASE + "img/melyssa.webp", "retrato da Melyssa")}
      <div>
        <p class="nota">Muito prazer,</p>
        <h2>eu sou a Melyssa Chielle</h2>
        <p>Arquiteta especialista em projetos residenciais únicos, para famílias que sonham com um lar especial.</p>
        <p>Meu trabalho é fazer com que vocês enxerguem o futuro antes mesmo de ele existir, com projetos que unem técnica, sensibilidade e funcionalidade.</p>
        <div class="numeros">
          <div><b data-conta="350" data-antes="+">+350</b>projetos</div>
          <div><b data-conta="8" data-depois=" anos">8 anos</b>de escritório</div>
          <div><b data-conta="5" data-casas="1">5,0</b>no Google</div>
        </div>
      </div>
    </div>
  </section>

  <section class="faixa" data-secao="O que você recebe">
    <div class="miolo">
      <h2>O que vocês recebem</h2>
      <p class="sub">Exemplos reais de cada entrega. Toquem nas imagens para ver em detalhe. O que entra no projeto de vocês depende do pacote escolhido.</p>
      <div class="entregas">
        ${ENTREGAS.map((e, i) => `
          <article class="entrega">
            <button class="abrir" data-entrega="${i}" aria-label="Ver exemplos: ${e.nome}">
              <div class="quadro${e.desenho ? " desenho" : ""}">
                <img src="${EX + e.fotos[0][0]}-p.jpg" alt="Exemplo de ${e.nome.toLowerCase()}" loading="lazy">
                <span class="ver">${AMPLIAR} ${e.fotos.length > 1 ? `Ver ${e.fotos.length} imagens` : "Ampliar"}</span>
              </div>
              <h3>${e.nome}</h3>
            </button>
            <p>${e.texto}</p>
          </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="faixa" data-secao="Etapas">
    <div class="miolo">
      <h2>Como funciona</h2>
      <p class="sub">Do primeiro contato à entrega do projeto. Deem o play para ouvir a Melyssa contar como ela conduz cada etapa.</p>
      <div class="processo">
        <aside class="processo-video">
          <div class="video-box">
            <img src="${BASE}img/poster-processo.jpg" alt="" loading="lazy">
            <video src="${BASE}video/processo.mp4" preload="none" playsinline poster="${BASE}img/poster-processo.jpg"></video>
            <button class="tocar" aria-label="Assistir ao vídeo da Melyssa sobre o processo">
              <span class="circulo-play">${PLAY}</span>
              <span><b>A Melyssa explica</b><small>1 min · com som</small></span>
            </button>
          </div>
          <p class="nota">“Da primeira ideia à última entrega.”</p>
        </aside>
        <ol class="linha">
          ${ETAPAS.map((e, i) => `
            <li class="passo${i === 0 ? " ativo" : ""}" tabindex="0">
              <span class="n">${String(i + 1).padStart(2, "0")}</span>
              <div class="corpo">
                <p class="fase">${e.fase}</p>
                <h3>${e.nome}${i === 0 ? `<span class="nota">vocês estão aqui</span>` : ""}</h3>
                <p>${e.texto}</p>
              </div>
            </li>`).join("")}
        </ol>
      </div>
      <div class="prazos">
        <h3>Prazos</h3>
        <dl>
          ${P.prazos.map(z => `<div><dt>${z.nome}</dt><dd>${z.prazo}</dd></div>`).join("")}
        </dl>
      </div>
    </div>
  </section>

  <section class="faixa" data-secao="Depoimentos">
    <div class="miolo">
      <h2>Quem já viveu esse processo</h2>
      <p class="sub">Clientes contando, em vídeo e áudio, como foi projetar a casa com a Melyssa. E alguns dos projetos que saíram do escritório.</p>

      <div class="selos">
        <div><b>5,0 <span class="estrelas" aria-label="5 estrelas">★★★★★</span></b>Avaliação no Google</div>
        <div><b>Mostra Glass 2026</b>Profissional convidada</div>
        <div><b>Anuário ARQ</b>Projetos publicados</div>
      </div>

      <div class="rotulo-bloco"><h3>Na voz dos clientes</h3><span>Toquem para assistir com som</span></div>
      <div class="depo-videos">
        ${DEPO_VIDEOS.map((d, i) => `
          <button class="depo-v" data-video="${i}" aria-label="Assistir: ${d.frase}">
            <img src="${d.capa}" alt="" loading="lazy">
            <span class="mini-play">${PLAY}</span>
            <span class="texto">
              <blockquote>“${d.frase}”</blockquote>
              <span class="quem"><span>${d.quem}</span><span>${d.dur}</span></span>
            </span>
          </button>`).join("")}
      </div>

      <div class="rotulo-bloco"><h3>Avaliações no Google</h3><span class="estrelas">★★★★★</span></div>
      <div class="depoimentos">
        ${DEPOIMENTOS.map(d => `
          <figure class="depoimento">
            <blockquote>“${d.texto}”</blockquote>
            <footer><span>${d.nome}</span><span class="estrelas" aria-label="5 estrelas">★★★★★</span></footer>
          </figure>`).join("")}
      </div>

      <div class="rotulo-bloco"><h3>Projetos assinados</h3><span>Toquem na foto para ampliar</span></div>
      <div class="abas" role="tablist">
        ${CASES.map((c, i) => `<button class="aba" role="tab" data-case="${i}" aria-selected="${i === 0}">${c.nome}</button>`).join("")}
      </div>
      <article class="case" aria-live="polite"></article>

      <a class="ver-mais" href="https://www.instagram.com/stories/highlights/18074624770110759/" target="_blank" rel="noopener">Ver mais depoimentos no Instagram</a>
    </div>
  </section>

  <section class="faixa" data-secao="Momento">
    <div class="miolo">
      <h2>Em que momento vocês estão</h2>
      <p class="sub">A proposta foi montada a partir do momento de vocês hoje.</p>
      <div class="momentos">
        ${MOMENTOS.map(m => `
          <article class="momento${m.id === P.momento ? " ativo" : ""}">
            ${m.id === P.momento ? `<span class="aqui">Vocês estão aqui ${SETA}</span>` : ""}
            <p class="quando">${m.quando}</p>
            <h3>${m.nome}</h3>
            <p>${m.texto}</p>
          </article>`).join("")}
      </div>
    </div>
  </section>

  <section class="faixa" id="pacotes" data-secao="Investimento">
    <div class="miolo">
      <div class="pacotes-topo">
        <div>
          <h2>Investimento</h2>
          <p class="sub">Valores para uma casa de até ${P.area}. Escolham o pacote que combina com o momento de vocês.</p>
        </div>
        <p class="validade">Proposta válida por ${P.validadeDias} dias</p>
      </div>
      <div class="pacotes">
        ${P.pacotes.map(p => `
          <article class="pacote${p.id === P.recomendado ? " recomendado" : ""}">
            ${p.id === P.recomendado ? `<span class="selo">Recomendado para vocês</span>` : ""}
            <header><h3>${p.nome}</h3><p>${p.para}</p></header>
            <ul>${listaPacote(p)}</ul>
            <div class="preco">
              <b>${p.preco}</b>
              <span>à vista com 5% de desconto ou parcelado no cartão</span>
              <a class="botao claro" href="${zap(`Olá, Melyssa! Somos ${P.cliente} e escolhemos o pacote ${p.nome}.`)}" target="_blank" rel="noopener">Escolher o pacote ${p.nome}</a>
            </div>
          </article>`).join("")}
      </div>
      <p class="deslize">Deslize para ver todos os pacotes</p>
    </div>
  </section>

  ${P.acompanhamento.mostrar ? `
  <section class="faixa" data-secao="Acompanhamento">
    <div class="miolo">
      <h2>Acompanhamento de interiores</h2>
      <p class="sub">Opcional. Durante a obra, eu oriento a execução para que o projeto saia como foi desenhado, com menos erros e retrabalho.</p>
      <div class="planos">
        ${P.acompanhamento.planos.map(pl => `
          <article class="plano">
            <h3>${pl.nome}</h3>
            <p>${pl.visitas}</p>
            <b>${pl.preco}</b>
          </article>`).join("")}
      </div>
      <details>
        <summary>O que está incluso</summary>
        <div class="detalhes">
          <div>
            <h4>Durante a obra</h4>
            <ul>
              <li>Visitas para acompanhar a execução da parte interna</li>
              <li>Conferência dos serviços com o projeto de interiores</li>
              <li>Orientação técnica a fornecedores e profissionais</li>
              <li>Acompanhamento da instalação de marcenaria, marmoraria, iluminação, revestimentos, metais e louças</li>
              <li>Apoio nas decisões estéticas e funcionais, com registro de cada visita</li>
            </ul>
          </div>
          <div>
            <h4>Orçamentos (3 por categoria)</h4>
            <p>Iluminação, climatização, automação, louças e metais, marcenaria, marmoraria, cortinas, revestimentos, acabamentos, móveis soltos, esquadrias, eletrodomésticos, box e espelhos.</p>
            <p class="fora" style="margin-top:14px">Não inclui gerenciamento da obra, contratação de mão de obra, gestão financeira nem compras. Visitas extras são orçadas à parte.</p>
          </div>
        </div>
      </details>
    </div>
  </section>` : ""}

  <section class="faixa final" data-secao="Fechamento">
    <div class="miolo">
      <h2>Qual pacote fica melhor para vocês?</h2>
      <p class="sub">Me contem pelo WhatsApp. Se tiverem qualquer dúvida, respondo pessoalmente.</p>
      <div class="acoes">
        <a class="botao" href="#pacotes">Rever os pacotes</a>
        <a class="botao claro" href="${zap(`Olá, Melyssa! Somos ${P.cliente} e temos uma dúvida sobre a proposta.`)}" target="_blank" rel="noopener">Tirar uma dúvida no WhatsApp</a>
      </div>
      <div class="rodape">
        <img class="logo" src="${BASE}img/logo.svg" alt="Melyssa Chielle Arquitetura e Interiores">
        <p class="nota">Casas perfeitas para famílias únicas</p>
        <p><a href="https://www.melyssachielle.com.br" target="_blank" rel="noopener">melyssachielle.com.br</a>
          &nbsp;&nbsp;<a href="https://www.instagram.com/melyssachiellearquitetura/" target="_blank" rel="noopener">@melyssachiellearquitetura</a></p>
        <p>CAU PJ78805-1</p>
      </div>
    </div>
  </section>

  <div class="lb" role="dialog" aria-modal="true" aria-label="Imagens ampliadas">
    <div class="lb-topo"><p class="lb-titulo"></p><span class="lb-cont"></span><button class="fechar" aria-label="Fechar">${FECHAR}</button></div>
    <div class="lb-palco"><img alt=""></div>
    <button class="lb-seta ant" aria-label="Imagem anterior">${SETA_E}</button>
    <button class="lb-seta prox" aria-label="Próxima imagem">${SETA_D}</button>
    <div class="lb-rodape"><p class="lb-legenda"></p><div class="lb-minis"></div><p class="lb-dica">Toquem na imagem para aproximar os detalhes</p></div>
  </div>

  <div class="vm" role="dialog" aria-modal="true" aria-label="Vídeo">
    <button class="fechar" aria-label="Fechar">${FECHAR}</button>
    <div class="vm-quadro"><video controls playsinline preload="none"></video><p class="vm-legenda"></p></div>
  </div>`;

  document.getElementById("proposta").innerHTML = html;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // barra de progresso de leitura
  const barra = $(".progresso span");
  const atualiza = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", atualiza, { passive: true });
  atualiza();

  /* ---------- animações ao rolar ---------- */
  if ("IntersectionObserver" in window && !calmo) {
    document.documentElement.classList.add("anima");
    const grupos = [
      ".faixa h2", ".faixa .sub", ".sobre .nota", ".sobre p:not(.nota)", ".numeros",
      ".momento", ".pacote", ".entrega", ".processo-video", ".passo", ".prazos", ".plano", "details",
      ".selos > div", ".rotulo-bloco", ".depo-v", ".depoimento", ".abas", ".case", ".ver-mais", ".final .acoes", ".rodape"
    ];
    $$(grupos.join(",")).forEach(el => {
      el.classList.add("revela");
      const irmaos = [...el.parentElement.children].filter(c => c.matches(el.tagName.toLowerCase() + "." + [...el.classList][0]));
      el.style.setProperty("--d", Math.max(0, Math.min(irmaos.indexOf(el), 5)));
    });
    $$(".sobre .foto").forEach(el => el.classList.add("revela-foto"));
    const io = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add("visivel");
        io.unobserve(e.target);
        // depois de aparecer, devolve as transições próprias do elemento (ex.: destaque dos pacotes)
        if (e.target.classList.contains("revela")) setTimeout(() => e.target.classList.remove("revela"), 1900);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .12 });
    $$(".revela, .revela-foto, .momento.ativo").forEach(el => io.observe(el));

    // números contando
    const ioNum = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        if (!e.isIntersecting) return;
        ioNum.unobserve(e.target);
        $$("[data-conta]", e.target).forEach(b => {
          const alvo = +b.dataset.conta, casas = +(b.dataset.casas || 0);
          const ini = performance.now(), dur = 1600;
          const passo = t => {
            const k = Math.min(1, (t - ini) / dur), v = alvo * (1 - Math.pow(1 - k, 3));
            b.textContent = (b.dataset.antes || "") + v.toFixed(casas).replace(".", ",") + (b.dataset.depois || "");
            if (k < 1) requestAnimationFrame(passo);
          };
          requestAnimationFrame(passo);
        });
      });
    }, { threshold: .6 });
    $$(".numeros").forEach(n => ioNum.observe(n));
  }

  /* ---------- pacotes: destaque ---------- */
  const trilho = $(".pacotes");
  const rec = $(".pacote.recomendado");
  if (rec && trilho && trilho.scrollWidth > trilho.clientWidth) {
    trilho.scrollLeft = rec.offsetLeft - (trilho.clientWidth - rec.clientWidth) / 2;
  }
  // no celular (carrossel), o cartão do centro fica destacado
  const marcaCentro = () => {
    const cards = $$(".pacote");
    if (trilho.scrollWidth <= trilho.clientWidth + 2) { cards.forEach(c => c.classList.remove("foco")); return; }
    const meio = trilho.getBoundingClientRect().left + trilho.clientWidth / 2;
    let melhor = null, dist = Infinity;
    cards.forEach(c => { const r = c.getBoundingClientRect(); const d = Math.abs(r.left + r.width / 2 - meio); if (d < dist) { dist = d; melhor = c; } });
    cards.forEach(c => c.classList.toggle("foco", c === melhor));
  };
  let tCentro;
  trilho.addEventListener("scroll", () => { clearTimeout(tCentro); tCentro = setTimeout(marcaCentro, 60); }, { passive: true });
  addEventListener("resize", marcaCentro);
  marcaCentro();

  /* ---------- pop-up de imagens ---------- */
  const lb = $(".lb"), palco = $(".lb-palco"), lbImg = $(".lb-palco img");
  let lista = [], atual = 0, origemFoco = null;
  function abreGaleria(itens, inicio, titulo) {
    lista = itens; atual = inicio; origemFoco = document.activeElement;
    $(".lb-titulo").textContent = titulo;
    $(".lb-minis").innerHTML = itens.map((f, i) => `<button data-i="${i}" aria-label="Imagem ${i + 1}"><img src="${f.mini}" alt="" loading="lazy"></button>`).join("");
    $(".lb-minis").style.display = itens.length > 1 ? "" : "none";
    $$(".lb-seta").forEach(b => b.style.display = itens.length > 1 ? "" : "none");
    mostra(inicio);
    lb.classList.add("aberto"); document.body.classList.add("travado");
    $(".lb .fechar").focus();
  }
  function mostra(i) {
    atual = (i + lista.length) % lista.length;
    const f = lista[atual];
    palco.classList.remove("zoom");
    lbImg.classList.add("carregando");
    lbImg.onload = () => lbImg.classList.remove("carregando");
    lbImg.src = f.src; lbImg.alt = f.legenda || "";
    $(".lb-legenda").textContent = f.legenda || "";
    $(".lb-cont").textContent = lista.length > 1 ? `${atual + 1} / ${lista.length}` : "";
    $$(".lb-minis button").forEach((b, k) => b.setAttribute("aria-current", k === atual));
    const m = $$(".lb-minis button")[atual]; if (m) m.scrollIntoView({ block: "nearest", inline: "center" });
    if (lista.length > 1) { const pre = new Image(); pre.src = lista[(atual + 1) % lista.length].src; }
  }
  function fechaGaleria() {
    lb.classList.remove("aberto"); document.body.classList.remove("travado"); palco.classList.remove("zoom");
    if (origemFoco) origemFoco.focus({ preventScroll: true });
  }
  $(".lb .fechar").addEventListener("click", fechaGaleria);
  $(".lb-seta.ant").addEventListener("click", () => mostra(atual - 1));
  $(".lb-seta.prox").addEventListener("click", () => mostra(atual + 1));
  $(".lb-minis").addEventListener("click", e => { const b = e.target.closest("button"); if (b) mostra(+b.dataset.i); });
  palco.addEventListener("click", e => { if (e.target === palco) fechaGaleria(); });

  // aproximar (zoom) e arrastar
  let xIni = null, arrastou = false;
  const origem = (x, y) => {
    const r = lbImg.getBoundingClientRect();
    const px = Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100));
    const py = Math.max(0, Math.min(100, ((y - r.top) / r.height) * 100));
    lbImg.style.transformOrigin = `${px}% ${py}%`;
  };
  lbImg.addEventListener("pointerdown", e => { xIni = e.clientX; arrastou = false; });
  lbImg.addEventListener("pointermove", e => {
    if (palco.classList.contains("zoom") && (e.pointerType === "mouse" || xIni !== null)) { origem(e.clientX, e.clientY); arrastou = e.pointerType !== "mouse"; }
  });
  lbImg.addEventListener("pointerup", e => {
    const dx = xIni === null ? 0 : e.clientX - xIni; xIni = null;
    if (palco.classList.contains("zoom")) { if (!arrastou) palco.classList.remove("zoom"); return; }
    if (Math.abs(dx) > 50 && lista.length > 1) { mostra(atual + (dx < 0 ? 1 : -1)); return; }
    origem(e.clientX, e.clientY); palco.classList.add("zoom");
  });

  $$("[data-entrega]").forEach(b => b.addEventListener("click", () => {
    const e = ENTREGAS[+b.dataset.entrega];
    abreGaleria(e.fotos.map(([f, leg]) => ({ src: EX + f + ".jpg", mini: EX + f + "-p.jpg", legenda: leg })), 0, e.nome);
  }));

  /* ---------- vídeo do processo ---------- */
  const caixa = $(".video-box"), vProc = $(".video-box video");
  $(".video-box .tocar").addEventListener("click", () => {
    caixa.classList.add("tocando");
    $(".video-box img").remove();
    vProc.controls = true; vProc.muted = false; vProc.play();
  });

  /* ---------- como funciona: etapa ativa conforme a rolagem ---------- */
  const linha = $(".linha"), passos = $$(".passo");
  let fixo = null;
  const marcaPasso = () => {
    let ativo = 0;
    if (fixo !== null) ativo = fixo;
    else passos.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .58) ativo = i; });
    passos.forEach((p, i) => { p.classList.toggle("ativo", i === ativo); p.classList.toggle("feito", i < ativo); });
    const n0 = passos[0].querySelector(".n").getBoundingClientRect(), na = passos[ativo].querySelector(".n").getBoundingClientRect();
    linha.style.setProperty("--fill", (na.top - n0.top) + "px");
  };
  let raf = 0;
  addEventListener("scroll", () => { fixo = null; cancelAnimationFrame(raf); raf = requestAnimationFrame(marcaPasso); }, { passive: true });
  addEventListener("resize", marcaPasso);
  passos.forEach((p, i) => {
    const escolhe = () => { fixo = i; marcaPasso(); };
    p.addEventListener("click", escolhe);
    p.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); escolhe(); } });
  });
  marcaPasso();

  /* ---------- depoimentos em vídeo ---------- */
  const vm = $(".vm"), vmV = $(".vm video");
  const fechaVideo = () => { vmV.pause(); vm.classList.remove("aberto"); document.body.classList.remove("travado"); if (origemFoco) origemFoco.focus({ preventScroll: true }); };
  $$("[data-video]").forEach(b => b.addEventListener("click", () => {
    const d = DEPO_VIDEOS[+b.dataset.video];
    origemFoco = b;
    vmV.poster = d.capa; vmV.src = d.video;
    $(".vm-legenda").textContent = `“${d.frase}” · ${d.quem}`;
    vm.classList.add("aberto"); document.body.classList.add("travado");
    vmV.play().catch(() => {});
    $(".vm .fechar").focus();
  }));
  $(".vm .fechar").addEventListener("click", fechaVideo);
  vm.addEventListener("click", e => { if (e.target === vm) fechaVideo(); });

  /* ---------- projetos (cases) ---------- */
  const caseEl = $(".case");
  let caseAtual = 0, fotoCase = 0;
  function montaCase(i, f = 0) {
    caseAtual = i; fotoCase = f;
    const c = CASES[i];
    caseEl.innerHTML = `
      <button class="case-foto" aria-label="Ampliar fotos da ${c.nome}">
        <img src="${CS + c.fotos[f]}-p.jpg" alt="${c.nome}">
        <span class="ver">${AMPLIAR} Ver ${c.fotos.length} fotos</span>
      </button>
      <div class="case-info">
        <p class="nota">Projeto assinado</p>
        <h4>${c.nome}</h4>
        <dl>${c.dados.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <div class="miniaturas">${c.fotos.map((ft, k) => `<button data-f="${k}" aria-label="Foto ${k + 1}" aria-current="${k === f}"><img src="${CS + ft}-p.jpg" alt="" loading="lazy"></button>`).join("")}</div>
      </div>`;
  }
  function trocaCase(i) {
    if (i === caseAtual) return;
    $$(".aba").forEach(a => a.setAttribute("aria-selected", +a.dataset.case === i));
    if (calmo) { montaCase(i); return; }
    caseEl.classList.add("troca");
    setTimeout(() => { montaCase(i); requestAnimationFrame(() => caseEl.classList.remove("troca")); }, 380);
  }
  $$(".aba").forEach(a => a.addEventListener("click", () => trocaCase(+a.dataset.case)));
  caseEl.addEventListener("click", e => {
    const mini = e.target.closest("[data-f]");
    if (mini) {
      fotoCase = +mini.dataset.f;
      $(".case-foto img", caseEl).src = CS + CASES[caseAtual].fotos[fotoCase] + "-p.jpg";
      $$("[data-f]", caseEl).forEach(b => b.setAttribute("aria-current", +b.dataset.f === fotoCase));
      return;
    }
    if (e.target.closest(".case-foto")) {
      const c = CASES[caseAtual];
      abreGaleria(c.fotos.map(ft => ({ src: CS + ft + ".jpg", mini: CS + ft + "-p.jpg", legenda: c.nome })), fotoCase, c.nome);
    }
  });
  montaCase(0);

  /* ---------- teclado ---------- */
  addEventListener("keydown", e => {
    if (lb.classList.contains("aberto")) {
      if (e.key === "Escape") fechaGaleria();
      if (e.key === "ArrowRight") mostra(atual + 1);
      if (e.key === "ArrowLeft") mostra(atual - 1);
    } else if (vm.classList.contains("aberto") && e.key === "Escape") fechaVideo();
  });
})();

/* ==========================================================================
   RASTREIO DE LEITURA → planilha "Melyssa Chielle | Tracking das Propostas"
   Registra: quando a proposta foi aberta, quanto tempo foi lida (só com a aba
   visível e a pessoa ativa) e, se saiu antes do final, em qual seção parou.
   Não envia nenhum dado pessoal de quem lê.
   Para não registrar as aberturas da própria agência: abra o link uma vez com
   ?interno no final (vale para aquele navegador). Para voltar a registrar: ?interno=0
   ========================================================================== */
(() => {
  const RASTREIO_URL = "https://script.google.com/macros/s/AKfycbyV5FUcBUEhmOSoF9MyldN_VeLwbGoqWqNzAXbS_r4qQDmWUayQB1rcr1kUgTaWCwPq/exec";   // App da Web (conta Operação Concept)
  if (!RASTREIO_URL) return;

  const q = new URLSearchParams(location.search);
  const guarda = (f, padrao) => { try { return f(); } catch (e) { return padrao; } };
  if (q.get("interno") === "0") guarda(() => localStorage.removeItem("mc-interno"));
  else if (q.has("interno")) guarda(() => localStorage.setItem("mc-interno", "1"));

  // aviso na tela confirmando a marcação (só aparece para quem abriu com ?interno)
  if (q.has("interno")) {
    const ok = guarda(() => localStorage.getItem("mc-interno"), null);
    const msg = q.get("interno") === "0"
      ? "Pronto! Este aparelho voltou a ser contado no acompanhamento de leitura."
      : ok ? "Pronto! Este aparelho está marcado como seu: o que você abrir aqui não conta como leitura do cliente."
           : "Não foi possível marcar este aparelho. Tente fora da janela anônima.";
    const aviso = document.createElement("div");
    aviso.setAttribute("role", "status");
    aviso.textContent = msg;
    aviso.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:9999;" +
      "max-width:min(92vw,460px);padding:14px 20px;border-radius:10px;background:#33251C;color:#F6F3EF;" +
      "font:400 15px/1.45 Jost,sans-serif;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.25);transition:opacity .6s";
    document.body.appendChild(aviso);
    setTimeout(() => { aviso.style.opacity = "0"; setTimeout(() => aviso.remove(), 700); }, 7000);
  }

  if (guarda(() => localStorage.getItem("mc-interno"), null)) return;

  const secoes = [...document.querySelectorAll("[data-secao]")];
  if (!secoes.length) return;
  const nomes = secoes.map(s => s.dataset.secao);
  const chave = "mc-rastreio:" + location.pathname;

  // a mesma visita continua se a pessoa recarregar a página (mesma aba)
  const salvo = guarda(() => JSON.parse(sessionStorage.getItem(chave)), null) || {};
  const novoId = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12));
  const est = {
    id: salvo.id || novoId(),
    tempo: salvo.tempo || 0,
    porSecao: salvo.porSecao || {},
    maxIdx: salvo.maxIdx || 0,
    pct: salvo.pct || 0,
    final: !!salvo.final,
    cliques: salvo.cliques || []
  };
  let visita = salvo.visita;
  if (!visita) {
    const chaveV = "mc-visitas:" + location.pathname;
    visita = (parseInt(guarda(() => localStorage.getItem(chaveV), "0"), 10) || 0) + 1;
    guarda(() => localStorage.setItem(chaveV, String(visita)));
  }
  const guardaEstado = () => guarda(() => sessionStorage.setItem(chave, JSON.stringify({ ...est, visita })));

  const ua = navigator.userAgent;
  const dispositivo = /iPad|Tablet/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? "Tablet"
    : /Mobi|Android|iPhone/i.test(ua) ? "Celular" : "Computador";

  // seção atual = a última cujo topo já passou da metade da tela
  let atual = 0;
  const mede = () => {
    let idx = 0;
    secoes.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .5) idx = i; });
    const doc = document.documentElement;
    const fundo = scrollY + innerHeight >= doc.scrollHeight - 60;
    if (fundo) idx = secoes.length - 1;
    atual = idx;
    est.maxIdx = Math.max(est.maxIdx, idx);
    const max = doc.scrollHeight - innerHeight;
    est.pct = Math.max(est.pct, max > 0 ? Math.round(Math.min(1, (scrollY + innerHeight) / doc.scrollHeight) * 100) : 100);
    if (idx === secoes.length - 1) est.final = true;
  };

  // tempo ativo: aba visível e alguma interação nos últimos 2 min (ou vídeo tocando)
  let ultimoGesto = Date.now();
  ["scroll", "pointermove", "pointerdown", "keydown", "touchstart", "wheel"].forEach(t =>
    addEventListener(t, () => { ultimoGesto = Date.now(); }, { passive: true }));
  const videoTocando = () => [...document.querySelectorAll("video")].some(v => !v.paused && !v.ended);
  const ativo = () => document.visibilityState === "visible" && (Date.now() - ultimoGesto < 120000 || videoTocando());

  const mmss = s => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  const resumoSecoes = () => nomes
    .map(n => [n, est.porSecao[n] || 0]).filter(([, s]) => s > 0)
    .map(([n, s]) => n + " " + mmss(s)).join(" · ");

  let enviadoEm = -1;
  const envia = evento => {
    mede();
    enviadoEm = est.tempo;
    guardaEstado();
    const corpo = JSON.stringify({
      id: est.id,
      proposta: (typeof PROPOSTA !== "undefined" && PROPOSTA.cliente) || document.title,
      evento,
      tempo: est.tempo,
      secao: nomes[atual],
      mais_longe: nomes[est.maxIdx],
      final: est.final,
      pct: est.pct,
      por_secao: resumoSecoes(),
      whatsapp: est.cliques.join(" · "),
      visita,
      dispositivo,
      pagina: location.pathname
    });
    try {
      fetch(RASTREIO_URL, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" }, body: corpo }).catch(() => {});
    } catch (e) {
      if (navigator.sendBeacon) navigator.sendBeacon(RASTREIO_URL, new Blob([corpo], { type: "text/plain" }));
    }
  };

  addEventListener("scroll", mede, { passive: true });
  setInterval(() => {
    if (!ativo()) return;
    mede();
    est.tempo++;
    const n = nomes[atual];
    est.porSecao[n] = (est.porSecao[n] || 0) + 1;
    if (est.tempo % 5 === 0) guardaEstado();
    // nos primeiros minutos envia a cada 15 s; depois a cada 30 s
    if (est.tempo - enviadoEm >= (est.tempo < 180 ? 15 : 30)) envia("lendo");
  }, 1000);

  // cliques nos botões do WhatsApp (escolha de pacote ou dúvida)
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href*="wa.me"]');
    if (!a) return;
    const rotulo = a.textContent.replace(/\s+/g, " ").trim();
    est.cliques.push(rotulo + " (" + new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) + ")");
    envia("clique");
  });

  // saída: trocar de aba, minimizar, fechar ou sair do navegador
  document.addEventListener("visibilitychange", () => {
    envia(document.visibilityState === "hidden" ? "saida" : "volta");
    if (document.visibilityState === "visible") ultimoGesto = Date.now();
  });
  addEventListener("pagehide", () => envia("saida"));

  envia("inicio");
})();
