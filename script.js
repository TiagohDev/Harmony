/* =====================================================
   CONFIGURAÇÕES: edite aqui os dados da Harmony
   ===================================================== */
var ENDERECO = "Brasília, DF"; // TROQUE pelo endereço completo da loja (rua, número, cidade, CEP)
var TELEFONE = "(61) 99999-9999";
var WHATSAPP = "5561999999999"; // só números, com 55 + DDD
var EMAIL = "contato@harmonymoveis.com.br";
var INSTAGRAM = "https://instagram.com/harmonyplanejados";

// Link da página da Harmony no Google (abra a empresa no Google Maps e copie o link "Compartilhar")
var GOOGLE_URL = "https://www.google.com/maps/search/?api=1&query=Harmony+Ambientes+Planejados";

// Fotos do carrossel: coloque os arquivos em assets/img/projetos/ e adicione uma linha por foto
var FOTOS = [
    { src: "assets/img/fundo-sala.jpg", legenda: "Home theater planejado" },
    // { src: "assets/img/projetos/cozinha-1.jpg", legenda: "Cozinha planejada em Águas Claras" },
    // { src: "assets/img/projetos/quarto-1.jpg", legenda: "Dormitório de casal no Plano Piloto" },
];

// Avaliações: copie do Google o nome, a nota e o texto de cada cliente.
// Quando forem avaliações reais do Google, mude FONTE_GOOGLE para true.
var FONTE_GOOGLE = false;
var AVALIACOES = [
    {
        nome: "Mariana S.",
        nota: 5,
        texto: "Fiz minha cozinha em Águas Claras e ficou impecável. A montagem foi rápida e a qualidade do MDF é excelente.",
    },
    {
        nome: "Carlos M.",
        nota: 5,
        texto: "Atendimento de primeira! Cumpriram o prazo certinho no meu apartamento no Noroeste. Recomendo muito a Harmony.",
    },
    {
        nome: "Juliana P.",
        nota: 5,
        texto: "Transformaram minha sala. O projeto 3D ficou idêntico à realidade. Os montadores são muito caprichosos.",
    },
];

var AMBIENTES = ["Cozinha", "Dormitório", "Sala e home theater", "Closet", "Escritório"];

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
        '<figure class="slide"><img src="' +
        foto.src +
        '" alt="' +
        foto.legenda +
        '"' +
        (i ? ' loading="lazy"' : "") +
        ' draggable="false" />' +
        "<figcaption>" +
        foto.legenda +
        "</figcaption></figure>"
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
var ambiente = 0;

AMBIENTES.forEach(function (nome, i) {
    var botao = document.createElement("button");
    botao.textContent = nome;
    botao.setAttribute("aria-pressed", i === 0);
    botao.onclick = function () {
        ambiente = i;
        document.querySelectorAll("#amb button").forEach(function (b, j) {
            b.setAttribute("aria-pressed", j === i);
        });
        resumo();
    };
    $("amb").appendChild(botao);
});

function mensagem() {
    var nome = $("nm").value.trim();
    return (
        "Olá! " +
        (nome ? "Meu nome é " + nome + ". " : "") +
        "Quero um orçamento da Harmony." +
        "\nAmbiente: " +
        AMBIENTES[ambiente] +
        "\nRegião: " +
        $("cid").value
    );
}

function resumo() {
    var linhas = ["Ambiente: " + AMBIENTES[ambiente], "Região: " + $("cid").value];
    if ($("nm").value.trim()) linhas.push("Nome: " + $("nm").value.trim());
    $("resumo").innerHTML = linhas
        .map(function (t) {
            return "<li>" + t.replace(/</g, "&lt;") + "</li>";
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
