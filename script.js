var FIN = [
    ["Branco", "#f2f2f0"],
    ["Cinza Harmony", "#8f8a7a"],
    ["Grafite", "#3a3a3c"],
    ["Vermelho Harmony", "#d42d3c"],
    ["Freijó", "#b98a5b"],
];
var AMB = ["Cozinha", "Dormitório", "Sala e home theater", "Closet", "Escritório"];
var st = { fin: 0, amb: 0 },
    $ = function (i) {
        return document.getElementById(i);
    };
var MAP = "NDDN DNND DDND".replace(/ /g, "");
var svg = $("arm"),
    h =
        '<rect id="glow" x="14" y="14" width="372" height="252" fill="#14110d"/><rect x="14" y="14" width="372" height="252" fill="none" stroke="#e9e7e1" stroke-width="6"/>';
for (var i = 0; i < 12; i++) {
    var c = i % 4,
        r = (i / 4) | 0,
        x = 20 + c * 90,
        y = 20 + r * 80;
    h +=
        '<g class="cell" data-k="' +
        MAP[i] +
        '"' +
        (MAP[i] == "D" ? ' tabindex="0" role="button" aria-label="Abrir ou fechar porta"' : "") +
        '><rect x="' +
        x +
        '" y="' +
        y +
        '" width="90" height="80" fill="#241f19" stroke="#e9e7e1" stroke-width="3"/>';
    if (MAP[i] == "N")
        h +=
            '<rect x="' +
            (x + 22) +
            '" y="' +
            (y + 46) +
            '" width="14" height="34" fill="#8f8a7a"/><rect x="' +
            (x + 44) +
            '" y="' +
            (y + 58) +
            '" width="24" height="22" fill="#d42d3c"/>';
    else
        h +=
            '<rect class="door" x="' +
            (x + 2) +
            '" y="' +
            (y + 2) +
            '" width="86" height="76"/><rect x="' +
            (x + 76) +
            '" y="' +
            (y + 30) +
            '" width="3" height="20" fill="rgba(0,0,0,.35)"/>';
    h += "</g>";
}
svg.innerHTML = h;
function paint() {
    var d = FIN[st.fin];
    document.querySelectorAll(".door").forEach(function (e) {
        e.style.fill = d[1];
    });
    $("cname").textContent = d[0];
    document.querySelectorAll("#sw button").forEach(function (b, i) {
        b.setAttribute("aria-pressed", i == st.fin);
    });
    resumo();
}
function tog(c) {
    if (c.dataset.k == "D") c.classList.toggle("open");
}
svg.querySelectorAll(".cell").forEach(function (c) {
    c.onclick = function () {
        tog(c);
    };
    c.onkeydown = function (e) {
        if (e.key == "Enter" || e.key == " ") {
            e.preventDefault();
            tog(c);
        }
    };
});
FIN.forEach(function (f, i) {
    var b = document.createElement("button");
    b.style.background = f[1];
    b.setAttribute("aria-label", f[0]);
    b.onclick = function () {
        st.fin = i;
        paint();
    };
    $("sw").appendChild(b);
});
$("led").onclick = function () {
    var on = this.getAttribute("aria-pressed") != "true";
    this.setAttribute("aria-pressed", on);
    $("stage").classList.toggle("led", on);
    $("glow").setAttribute("fill", on ? "#5b4a2c" : "#14110d");
    resumo();
};
$("all").onclick = function () {
    var on = this.getAttribute("aria-pressed") != "true";
    this.setAttribute("aria-pressed", on);
    svg.querySelectorAll(".cell").forEach(function (c) {
        c.classList.toggle("open", on && c.dataset.k == "D");
    });
};
AMB.forEach(function (a, i) {
    var b = document.createElement("button");
    b.textContent = a;
    b.onclick = function () {
        st.amb = i;
        document.querySelectorAll("#amb button").forEach(function (x, j) {
            x.setAttribute("aria-pressed", j == i);
        });
        resumo();
    };
    b.setAttribute("aria-pressed", i == 0);
    $("amb").appendChild(b);
});
function msg() {
    var n = $("nm").value.trim();
    return (
        "Olá! " +
        (n ? "Meu nome é " + n + ". " : "") +
        "Quero um orçamento da Harmony.\nAmbiente: " +
        AMB[st.amb] +
        "\nRegião: " +
        $("cid").value +
        "\nAcabamento: " +
        FIN[st.fin][0] +
        ($("led").getAttribute("aria-pressed") == "true" ? "\nCom fita de LED" : "")
    );
}
function resumo() {
    var l = [
        "Ambiente: " + AMB[st.amb],
        "Região: " + $("cid").value,
        "Acabamento: " + FIN[st.fin][0],
        "Fita de LED: " + ($("led").getAttribute("aria-pressed") == "true" ? "sim" : "não"),
    ];
    $("resumo").innerHTML = l
        .map(function (t) {
            return "<li>" + t + "</li>";
        })
        .join("");
    $("send").href = "https://wa.me/5561999999999?text=" + encodeURIComponent(msg());
}
$("cid").onchange = resumo;
$("nm").oninput = resumo;
paint();
var hero = document.querySelector(".hero");
hero.addEventListener("pointermove", function (e) {
    var r = hero.getBoundingClientRect();
    hero.style.setProperty("--x", e.clientX - r.left + "px");
    hero.style.setProperty("--y", e.clientY - r.top + "px");
});
var io = new IntersectionObserver(
    function (es) {
        es.forEach(function (en) {
            if (!en.isIntersecting) return;
            io.unobserve(en.target);
            var el = en.target,
                n = +el.dataset.n,
                s = el.dataset.s || "",
                t0 = performance.now();
            (function f(t) {
                var p = Math.min((t - t0) / 1400, 1);
                el.textContent =
                    (s ? "" : "+") +
                    Math.round(n * (1 - Math.pow(1 - p, 3))).toLocaleString("pt-BR") +
                    s;
                if (p < 1) requestAnimationFrame(f);
            })(t0);
        });
    },
    { threshold: 0.6 },
);
document.querySelectorAll("[data-n]").forEach(function (e) {
    io.observe(e);
});
