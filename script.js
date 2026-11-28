/* ===== Nomes das línguas (aparecem no sidebar) ===== */
const nomes = {
  pt: "Português",
  en: "English",
  fr: "Français"
};

/* ===== Traduções =====
   Para acrescentar uma língua: copia um bloco, muda a chave (ex.: es),
   traduz os textos e adiciona o nome em "nomes" acima. */
const textos = {
  pt: {
    lang_btn: "Tradução", lang_title: "Línguas", close: "Fechar",
    hero_label: "Café de especialidade · Lisboa",
    hero_t1: "A vida pede", hero_t2: "uma pausa.",
    hero_p: "Café de verdade. Conversas sem pressa.\nO teu lugar favorito, a cada chávena.",
    cta1: "Vem tomar um café", badge: "feito com alma.",
    caption: "Pequenas pausas. Grandes encontros.",
    ribbon: "bom café / boa companhia / bons dias",
    s1_label: "01 / O nosso ritual", s1_title: "Aqui, o tempo\nsabe melhor.",
    s1_text: "Grãos escolhidos com cuidado, bolos feitos\ncá dentro e uma mesa à tua espera.\nO resto pode esperar um bocadinho.",
    s2_label: "02 / Vais querer repetir", s2_title: "Amor à primeira\ngole. E dentada.",
    latte: "O nosso latte", latte_d: "Café de especialidade + leite aveludado.",
    croissant: "Croissant\nde manteiga", croissant_d: "Folhado, dourado, irresistível.",
    menu_link: "Pede-nos a ementa completa",
    s3_label: "03 / Entra. Fica à vontade.", s3_title: "O teu cantinho,\nfora de casa.",
    s3_text: "Traz um livro, um amigo ou só a vontade\nde não fazer nada. Nós tratamos do café.",
    s4_label: "04 / Há sempre lugar para mais um", s4_title: "Vamos marcar\num café?",
    s4_text: "Uma mesa para dois ou a casa toda?\nFala connosco. Adoramos boas conversas.",
    cta2: "Fala connosco",
    find: "Encontra-nos", address: "Rua da Aurora, 24\nLisboa, Portugal",
    open: "De portas abertas", hours: "Seg–Sex  08h–19h\nSáb–Dom  09h–18h",
    foot_tag: "Bom café. Sem pressa.",
    foot_note: "Conceito de marca · contactos e morada ilustrativos"
  },
  en: {
    lang_btn: "Languages", lang_title: "Languages", close: "Close",
    hero_label: "Specialty coffee · Lisbon",
    hero_t1: "Life asks for", hero_t2: "a pause.",
    hero_p: "Real coffee. Unhurried conversations.\nYour favourite spot, one cup at a time.",
    cta1: "Come for a coffee", badge: "made with soul.",
    caption: "Small pauses. Big meetings.",
    ribbon: "good coffee / good company / good mornings",
    s1_label: "01 / Our ritual", s1_title: "Here, time\ntastes better.",
    s1_text: "Carefully chosen beans, cakes baked\non the premises and a table waiting for you.\nThe rest can wait a little.",
    s2_label: "02 / You'll want to come back", s2_title: "Love at first sip.\nAnd bite.",
    latte: "Our latte", latte_d: "Specialty coffee + velvety milk.",
    croissant: "Butter\ncroissant", croissant_d: "Flaky, golden, irresistible.",
    menu_link: "Ask us for the full menu",
    s3_label: "03 / Come in. Make yourself at home.", s3_title: "Your little corner,\naway from home.",
    s3_text: "Bring a book, a friend or just the wish\nto do nothing. We'll take care of the coffee.",
    s4_label: "04 / There's always room for one more", s4_title: "Shall we\nmeet for coffee?",
    s4_text: "A table for two or the whole place?\nTalk to us. We love good conversations.",
    cta2: "Talk to us",
    find: "Find us", address: "Rua da Aurora, 24\nLisbon, Portugal",
    open: "Opening hours", hours: "Mon–Fri  8am–7pm\nSat–Sun  9am–6pm",
    foot_tag: "Good coffee. No rush.",
    foot_note: "Brand concept · contacts and address are illustrative"
  },
  fr: {
    lang_btn: "Langues", lang_title: "Langues", close: "Fermer",
    hero_label: "Café de spécialité · Lisbonne",
    hero_t1: "La vie réclame", hero_t2: "une pause.",
    hero_p: "Du vrai café. Des conversations sans hâte.\nTon endroit préféré, tasse après tasse.",
    cta1: "Viens prendre un café", badge: "fait avec âme.",
    caption: "Petites pauses. Grandes rencontres.",
    ribbon: "bon café / bonne compagnie / bonjour",
    s1_label: "01 / Notre rituel", s1_title: "Ici, le temps\na meilleur goût.",
    s1_text: "Des grains choisis avec soin, des gâteaux faits\nmaison et une table qui t'attend.\nLe reste peut attendre un petit moment.",
    s2_label: "02 / Tu voudras revenir", s2_title: "Le coup de foudre\nà la première gorgée.",
    latte: "Notre latte", latte_d: "Café de spécialité + lait velouté.",
    croissant: "Croissant\nau beurre", croissant_d: "Feuilleté, doré, irrésistible.",
    menu_link: "Demande-nous la carte complète",
    s3_label: "03 / Entre. Fais comme chez toi.", s3_title: "Ton petit coin,\nloin de chez toi.",
    s3_text: "Apporte un livre, un ami ou juste l'envie\nde ne rien faire. On s'occupe du café.",
    s4_label: "04 / Il y a toujours une place de plus", s4_title: "On se donne\nrendez-vous ?",
    s4_text: "Une table pour deux ou toute la maison ?\nParle-nous. On adore les bonnes conversations.",
    cta2: "Parle-nous",
    find: "Retrouve-nous", address: "Rua da Aurora, 24\nLisbonne, Portugal",
    open: "Horaires", hours: "Lun–Ven  8h–19h\nSam–Dim  9h–18h",
    foot_tag: "Bon café. Sans se presser.",
    foot_note: "Concept de marque · coordonnées et adresse fictives"
  }
};

/* ===== Elementos ===== */
const botaoAbrir = document.getElementById("abrir-lingua");
const botaoFechar = document.getElementById("fechar-lingua");
const sidebar = document.getElementById("sidebar");
const fundo = document.getElementById("fundo");
const lista = document.getElementById("lista-linguas");

/* ===== Troca de língua ===== */
function mudarLingua(lingua) {
  const t = textos[lingua];

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t[el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    el.setAttribute("aria-label", t[el.dataset.i18nAria]);
  });

  document.documentElement.lang = lingua;
  localStorage.setItem("lingua", lingua);

  lista.querySelectorAll("button").forEach(function (b) {
    b.setAttribute("aria-current", b.dataset.lingua === lingua ? "true" : "false");
  });
}

/* ===== Sidebar ===== */
function abrirSidebar() {
  sidebar.classList.add("aberta");
  sidebar.setAttribute("aria-hidden", "false");
  fundo.hidden = false;
  botaoAbrir.setAttribute("aria-expanded", "true");
  botaoFechar.focus();
}

function fecharSidebar() {
  sidebar.classList.remove("aberta");
  sidebar.setAttribute("aria-hidden", "true");
  fundo.hidden = true;
  botaoAbrir.setAttribute("aria-expanded", "false");
  botaoAbrir.focus();
}

botaoAbrir.addEventListener("click", abrirSidebar);
botaoFechar.addEventListener("click", fecharSidebar);
fundo.addEventListener("click", fecharSidebar);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && sidebar.classList.contains("aberta")) fecharSidebar();
});

/* ===== Cria a lista de línguas automaticamente ===== */
Object.keys(textos).forEach(function (codigo) {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.type = "button";
  b.dataset.lingua = codigo;
  b.textContent = nomes[codigo];
  b.addEventListener("click", function () {
    mudarLingua(codigo);
    fecharSidebar();
  });
  li.appendChild(b);
  lista.appendChild(li);
});

/* ===== Língua inicial: a guardada, a do telemóvel ou português ===== */
let guardada = null;
try { guardada = localStorage.getItem("lingua"); } catch (e) {}
const doTelemovel = (navigator.language || "pt").slice(0, 2);
const inicial = textos[guardada] ? guardada : (textos[doTelemovel] ? doTelemovel : "pt");
mudarLingua(inicial);
