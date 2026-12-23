var ENDERECO = "Av. das Castanheiras, 980 — Lj A3 (Edif. Acqua Norte), Águas Claras, Brasília — DF"; 
var TELEFONE = " (61) 9974-8461";
var WHATSAPP = "556199748461"; 
var EMAIL = "contato@harmonymoveis.com.br";
var INSTAGRAM = "https://www.instagram.com/harmonyambientes";

var GOOGLE_URL = "https://share.google/GBnnhuKpUiLVP4NCo";

var FOTOS = [
    { src: "img/Ap_01.webp", legenda: "Sala integrada com painel e rack" },
    { src: "img/rack_painel.jpeg", legenda: "Painel de TV com rack e detalhe em madeira" },
    { src: "img/rack_painel_02.jpeg", legenda: "Móvel planejado sob a escada com painel de TV" },
    { src: "img/rack_prateleira.jpeg", legenda: "Rack suspenso com prateleira e torre" },
    { src: "img/painel.jpeg", legenda: "Parede revestida com Paineis e porta oculta" },
    { src: "img/Sala_d_jantar.webp", legenda: "Sala de jantar com iluminação em LED" },
    { src: "img/Cozinha.jpeg", legenda: "Cozinha gourmet integrada à sala" },
    { src: "img/cozinha_02.jpeg", legenda: "Cozinha em U com nichos em madeira" },
    { src: "img/cozinha_003.jpeg", legenda: "Cozinha branca com detalhe ripado" },
    { src: "img/ninchos.jpeg", legenda: "Nichos em madeira com iluminação em LED" },
    { src: "img/cristaleira.jpeg", legenda: "Cristaleira com portas de vidro" },
    { src: "img/quarto.webp", legenda: "Dormitório com cabeceira iluminada e roupeiro de canto" },
    { src: "img/roupeiro_01.jpeg", legenda: "Roupeiro em L com portas de espelho" },
    { src: "img/roupeiro_02.jpeg", legenda: "Roupeiro com portas de moldura e puxadores dourados" },
    { src: "img/roupeiro_03.jpeg", legenda: "Roupeiro com gavetas amplas e portas até o teto" },
    { src: "img/roupeiro_04.jpeg", legenda: "Roupeiro com nichos, cabideiros e gavetas" },
    { src: "img/banheiro.jpeg", legenda: "Banheiro com nicho iluminado em LED" },
    { src: "img/banheiro_02.jpeg", legenda: "Banheiro com armario ripado com espelheira e LED" },
    { src: "img/banheiro_03.jpeg", legenda: "Armário suspenso de banheiro com gavetas e nicho central" },
    { src: "img/SetUp.jpeg", legenda: "Home office com bancada longa e armários suspensos" },
    { src: "img/Escritorio.webp", legenda: "Escritório corporativo planejado" },
    { src: "img/canto_gato.jpeg", legenda: "Cantinho planejado para gatos" },

    ]

// Avaliações: copie do Google o nome, a nota e o texto de cada cliente.
// Quando forem avaliações reais do Google, mude FONTE_GOOGLE para true.
var FONTE_GOOGLE = false;
var AVALIACOES = [
    {
        nome: "Bianca Oliveira Nunes.",
        nota: 5,
        texto: "Eu contratei a empresa Harmony por indicação de uma colega de trabalho. Ressalto que o orçamento foi o mais barato. Em contrapartida os móveis são muito bem feitos e as ferragens de excelente qualidade. O acabamento me surpreendeu. A montagem foi realizada pelo Victor Sousa, e os móveis só foram entregues quando todas as imperfeições foram sanadas. Cumpriram o prazo para entrega. Fiquei muito satisfeita.",
    },
    {
        nome: "Carlos Calango.",
        nota: 5,
        texto: "Estou bastante satisfeito com os móveis que eles fizeram, ao todo foram armários dos banheiros, cozinha completa, sapateira e armários da churrasqueira. Material de ótima qualidade e duradouros que com certeza vão durar muitos anos, você nota a diferença ao ver e manusear que são de boa qualidade.",
    },
    {
        nome: "David Porto.",
        nota: 5,
        texto: "Empresa com excelente custo-benefício na confecção de armários planejados. Dedicada à satisfação dos clientes. Eu sou o tipo do cliente chato, indeciso, atento aos detalhes, e todos os funcionários foram sempre atenciosos e pacientes.Em um setor de alto custo como é esse de armários planejados confesso que fiquei impressionado com a qualidade e aparência.",
    },
];

function $(id) {
    return document.getElementById(id);
}

/* ---------- Dados de contato, mapa e redes ---------- */
$("endereco").textContent = ENDERECO;
$("telefone").textContent = TELEFONE;
$("email").textContent = EMAIL;
$("mapa").src = "https://www.google.com/maps?q=" + encodeURIComponent(ENDERECO) + "&output=embed";
$("rota").href =
    "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(ENDERECO);
$("sWa").href = "https://wa.me/" + WHATSAPP;
$("sIg").href = INSTAGRAM;
$("sMl").href = "mailto:" + EMAIL;
$("waFlutuante").href = "https://wa.me/" + WHATSAPP;
$("googleLink").href = GOOGLE_URL;

/* ---------- Carrossel de fotos ---------- */
var atual = 0;
var timer = null;
var pausado = false;
var trilho = $("slides");

trilho.innerHTML = FOTOS.map(function (foto, i) {
    return (
        '<figure class="slide">' +
        '<div class="fundo" style="background-image:url(\'' + foto.src + '\')"></div>' +
        '<img src="' + foto.src + '" alt="' + foto.legenda + '"' +
        (i ? ' loading="lazy"' : "") + ' draggable="false" />' +
        "<figcaption>" + foto.legenda + "</figcaption></figure>"
    );
}).join("");

FOTOS.forEach(function (foto, i) {
    var ponto = document.createElement("button");
    ponto.setAttribute("aria-label", "Ver foto " + (i + 1));
    ponto.onclick = function () {
        irPara(i);
    };
    $("pontos").appendChild(ponto);
});

function irPara(i) {
    atual = (i + FOTOS.length) % FOTOS.length;
    trilho.style.transform = "translateX(-" + atual * 100 + "%)";
    document.querySelectorAll("#pontos button").forEach(function (p, j) {
        p.setAttribute("aria-current", j === atual);
    });
}

if (FOTOS.length < 2) {
    $("carrossel").classList.add("unico");
} else {
    $("prev").onclick = function () {
        irPara(atual - 1);
    };
    $("next").onclick = function () {
        irPara(atual + 1);
    };
    var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduzMovimento) {
        timer = setInterval(function () {
            if (!pausado) irPara(atual + 1);
        }, 5500);
    }
    $("carrossel").addEventListener("mouseenter", function () {
        pausado = true;
    });
    $("carrossel").addEventListener("mouseleave", function () {
        pausado = false;
    });
    $("carrossel").addEventListener("focusin", function () {
        pausado = true;
    });
    $("carrossel").addEventListener("focusout", function () {
        pausado = false;
    });
    $("carrossel").addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") irPara(atual - 1);
        if (e.key === "ArrowRight") irPara(atual + 1);
    });

    // Arrastar com o dedo ou o mouse
    var inicioX = null;
    $("carrossel").addEventListener("pointerdown", function (e) {
        inicioX = e.clientX;
    });
    $("carrossel").addEventListener("pointerup", function (e) {
        if (inicioX === null) return;
        var dx = e.clientX - inicioX;
        inicioX = null;
        if (Math.abs(dx) > 50) irPara(atual + (dx < 0 ? 1 : -1));
    });
}
irPara(0);

/* ---------- Avaliações ---------- */
$("rev").innerHTML = AVALIACOES.map(function (a) {
    var estrelas = "★★★★★".slice(0, a.nota) + "☆☆☆☆☆".slice(0, 5 - a.nota);
    return (
        '<blockquote><div class="estrelas" aria-label="' +
        a.nota +
        ' de 5 estrelas">' +
        estrelas +
        "</div><p>“" +
        a.texto +
        "”</p><cite>" +
        a.nome +
        "</cite>" +
        (FONTE_GOOGLE ? "<small>Avaliação no Google</small>" : "") +
        "</blockquote>"
    );
}).join("");

/* ---------- Pedido de orçamento ---------- */
function mensagem() {
    var nome = $("nm").value.trim();
    return (
        "Olá! " +
        (nome ? "Meu nome é " + nome + ". " : "") +
        "Quero um orçamento da Harmony." +
        "\nCidade: " +
        $("cid").value
    );
}

function resumo() {
    var nome = $("nm").value.trim().replace(/</g, "&lt;");
    var linhas = ["Nome: " + (nome || "—"), "Cidade: " + $("cid").value];
    $("resumo").innerHTML = linhas
        .map(function (t) {
            return "<li>" + t + "</li>";
        })
        .join("");
    $("send").href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(mensagem());
}

$("cid").onchange = resumo;
$("nm").oninput = resumo;
resumo();

/* ---------- Números que contam ao aparecer na tela ---------- */
var observador = new IntersectionObserver(
    function (itens) {
        itens.forEach(function (item) {
            if (!item.isIntersecting) return;
            observador.unobserve(item.target);
            var el = item.target;
            var alvo = +el.dataset.n;
            var sufixo = el.dataset.s || "";
            var inicio = performance.now();
            (function passo(agora) {
                var p = Math.min((agora - inicio) / 1400, 1);
                var valor = Math.round(alvo * (1 - Math.pow(1 - p, 3)));
                el.textContent = (sufixo ? "" : "+") + valor.toLocaleString("pt-BR") + sufixo;
                if (p < 1) requestAnimationFrame(passo);
            })(inicio);
        });
    },
    { threshold: 0.6 },
);
document.querySelectorAll("[data-n]").forEach(function (el) {
    observador.observe(el);
});
