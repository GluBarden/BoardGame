/* ==============================================================
   AQUI É ONDE VOCÊ ADICIONA OS JOGOS E LINKA AS SUAS IMAGENS!
   Basta trocar o link em `imagem:` pelo caminho da sua foto
   (ex: "imagens/quest.jpg" ou um link da internet).
   ============================================================== */
const jogos = [
  {
    titulo: "Quest",
    categoria: "Dedução Social",
    nota: "8.4/10",
    jogadores: "4 a 10 jogadores",
    tempo: "30 min",
    // LINK DA IMAGEM AQUI:
    imagem: "./image/quest.jpg",
    pdfs:[
      {nome: "Abrir Manual versão do diretor (PDF)",url: "./pdf/manual-quest.pdf"},
      {nome: "Abrir Manual oficial (PDF)", url: "./pdf/quest_manual_2.pdf"}
    ], 
    resumo: "Em Quest, todos mostrarão suas verdadeiras cores enquanto o Bem e o Mal lutam pelo futuro da civilização. Escondidos entre os servos leais do Rei Arthur estão os servos inescrupulosos de Mordred. Essas forças do Mal são poucas em número, mas se forem desconhecidas, podem sabotar as grandes missões de Arthur.",
    regras: [
    ]
  },
  {
    titulo: "Shadow House Masquerade",
    categoria: "Dedução Social",
    nota: "7.8/10",
    jogadores: "3 a 8 jogadores",
    tempo: "15 min",
    // LINK DA IMAGEM AQUI:
    imagem: "./image/shadowhouse.jpg",
    pdfs:[
      
      { nome: "📄 Abrir Manual oficial (PDF)", url: "./pdf/shadow_house.pdf" }
    
    ],
    
    resumo: "Você foi convidado para um jantar importante na luxuosa Mansão Shadow. Durante a refeição, ecoa um grito angustiado: “Aaaaahhh! O Visconde Shadow foi assassinado!” Rápido! O Visconde foi morto e o assassino está entre nós. As cortinas são baixadas, as portas são trancadas e todos os convidados estão usando máscaras! Apesar do caos que se segue, o mordomo consegue trancar todas as saídas.",
    regras: [
      
      
    ]
  },
  {
    titulo: "Trio",
    categoria: "Rápidos",
    nota: "8.2/10",
    jogadores: "2 a 8 jogadores",
    tempo: "15 min",
    // LINK DA IMAGEM AQUI:
    imagem: "./image/trio.png",
    pdfs: [

      { nome: "📄 Abrir Manual oficial (PDF)", url: "./pdf/trio.pdf" }
      
    ],
    resumo: "Em TRIO, revele cartas da mesa ou das mãos dos jogadores, procurando cartas idênticas para formar trios. Forme 3 trios e vença a partida trio mistura vários elementos de maneira elegante: memória, dedução e instinto!Seja o mais esperto e descubra os números atrás das cartas neste jogo fácil e inteligente que te deixará sempre em dúvida!E para deixar suas partidas ainda melhores, TRIO inclui duas formas de jogar e regras para jogar em times!",
    regras: [
      "Todos recebem cartas ordenadas do menor para o maior.",
      "No seu turno, você revela a maior ou menor carta de alguém (ou uma da mesa).",
      "Se revelar 3 cartas iguais seguidas, você ganha aquele trio. Vença fazendo 3 trios (ou o trio de 7s)."
    ]
  },
  {
    titulo: "Taco Gato Cabra Queijo Pizza",
    categoria: "Party Game",
    nota: "8.0/10",
    jogadores: "2 a 8 jogadores",
    tempo: "10 min",
    // LINK DA IMAGEM AQUI:
    imagem: "./image/taco.png",
    
    pdfs: [
    
      { nome: "📄 Abrir Manual oficial (PDF)", url: "./pdf/taco_gato_cabra.pdf" }

    ],
    resumo: "Caótico, hilário e perfeito para qualquer grupo: exige reflexos rápidos e atenção total na hora de bater a mão na mesa.",
    regras: [
      "Os jogadores jogam cartas no centro falando em ordem: Taco, Gato, Cabra, Queijo, Pizza.",
      "Quando a palavra falada coincidir com a carta virada, todos devem bater a mão no monte.",
      "O último a bater leva todas as cartas da mesa. Vence quem ficar sem cartas primeiro!"
    ]
  },
  
    {
    titulo: "Bang Bang Dice Game",
    categoria: "Asmodee",
    nota: "8.0/10",
    jogadores: "3 a 8 jogadores",
    tempo: "15 min",
    // LINK DA IMAGEM AQUI:
    imagem: "./image/bang.jpg",
    
    pdfs: [
    
      { nome: "📄 Abrir Manual oficial (PDF)", url: "./pdf/bang.pdf" }

    ],
    resumo: "A eterna batalha entre a Lei e os Foras-da-Lei continua assolando o Velho Oeste. De repente, uma chuva de ﬂechas escurece o céu: é um ataque Indígena!Você é corajoso o sufciente para enfrentá-los? Tem coragem para desafar o seu destino? Conseguirá revelar e derrotar os pistoleiros impiedosos ao seu redor?Divirta-se com BANG!, agora na versão com dados! Promovendo confrontos no faroeste de 3 a 8 jogadores.",
    regras: [
      "5 dados BANG!.",
      "30 cartas (63 mm x 88 mm).",
      "9 fichas de ﬂecha 40 fichas de bala1 folheto de regras!"
    ]
  }
];

const grid = document.getElementById("games-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose = document.getElementById("modal-close");

// Renderizar os cards na tela
function renderGames(filtro = "Todos") {
  grid.innerHTML = "";
  const listaFiltrada = filtro === "Todos"
    ? jogos
    : jogos.filter(j => j.categoria === filtro);

  listaFiltrada.forEach((jogo) => {
    const card = document.createElement("article");
    card.className = "game-card";
    card.innerHTML = `
      <div class="game-img-wrapper">
        <img src="${jogo.imagem}" alt="Capa do jogo ${jogo.titulo}">
      </div>
      <div class="game-content">
        <div class="game-category">${jogo.categoria}</div>
        <h3 class="game-title">${jogo.titulo}</h3>
        <p class="game-desc">${jogo.resumo}</p>
        <div class="game-footer">
          <span class="game-rating">★ ${jogo.nota}</span>
          <button class="game-link" onclick="abrirModal('${jogo.titulo}')">Como jogar ↗</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Abrir modal com as regras
function abrirModal(titulo) {
  const jogo = jogos.find(j => j.titulo === titulo);
  if (!jogo) return;

  document.getElementById("modal-category").textContent = jogo.categoria;
  document.getElementById("modal-title").textContent = jogo.titulo;
  document.getElementById("modal-meta").innerHTML = `
    <span>👥 ${jogo.jogadores}</span>
    <span>⏱️ ${jogo.tempo}</span>
    <span>★ ${jogo.nota}</span>
  `;
  document.getElementById("modal-desc").textContent = jogo.resumo;

  const rulesList = document.getElementById("modal-rules");
  rulesList.innerHTML = "";
  jogo.regras.forEach(regra => {
    const li = document.createElement("li");
    li.textContent = regra;
    rulesList.appendChild(li);
  });

  const modalPdf = document.getElementById("modal-pdf");
  if (jogo.pdfs && jogo.pdfs.length > 0) {
    modalPdf.innerHTML = `
      <div class="modal-pdf-container">
        ${jogo.pdfs.map(p => `
          <a href="${p.url}" target="_blank" class="btn-pdf">
            ${p.nome}
          </a>
        `).join("")}
      </div>
    `;
  } else {
    modalPdf.innerHTML = "";
  }

  modalOverlay.classList.add("open");
}

// Fechar modal
modalClose.addEventListener("click", () => modalOverlay.classList.remove("open"));
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) modalOverlay.classList.remove("open");
});

// Eventos dos botões de filtro
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGames(btn.dataset.filter);
  });
});

// Inicializar
renderGames();

// ========== MENU HAMBÚRGUER ==========
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    // Alterna entre o ícone ☰ e o ✕
    menuToggle.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
  });

  // Fecha o menu automaticamente ao clicar num link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.textContent = "☰";
    });
  });
}