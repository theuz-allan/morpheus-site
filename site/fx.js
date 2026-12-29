// Interações visuais de todas as páginas
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

// barra de leitura
const barra = document.body.appendChild(document.createElement("div"));
barra.id = "barra";
addEventListener("scroll", () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  barra.style.width = (total > 0 ? scrollY / total * 100 : 0) + "%";
});

if (!calmo) {
  // seções aparecem ao rolar
  const olho = new IntersectionObserver(itens => itens.forEach(i => {
    if (i.isIntersecting) i.target.classList.remove("surge");
  }));
  document.querySelectorAll("main section").forEach(s => { s.classList.add("surge"); olho.observe(s); });

  // cards inclinam com o mouse
  document.querySelectorAll(".vidro").forEach(c => {
    c.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(800px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
    });
    c.addEventListener("pointerleave", () => c.style.transform = "");
  });

  // faíscas ao tocar
  addEventListener("pointerdown", e => {
    for (let i = 0; i < 8; i++) {
      const f = document.body.appendChild(document.createElement("i"));
      f.className = "faisca";
      f.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${Math.cos(i * .785) * 45}px;--dy:${Math.sin(i * .785) * 45}px`;
      setTimeout(() => f.remove(), 700);
    }
  });
}

// janela de código digitando (início)
const codigo = document.querySelector(".codigo");
if (codigo) {
  const texto = "const inovacao = criarFuturo();\n// Morpheus Developed\nsite.publicar(suaIdeia);";
  let i = 0;
  (function digitar() {
    codigo.textContent = texto.slice(0, i);
    if (i++ < texto.length) setTimeout(digitar, calmo ? 0 : 45);
  })();
}

// botões anterior e próximo (processo)
const etapa = document.getElementById("etapa");
if (etapa) {
  const caixa = document.createElement("div");
  caixa.className = "linha";
  caixa.style.marginTop = "1rem";
  [["Anterior", -1], ["Próxima", 1]].forEach(([nome, n]) => {
    const b = caixa.appendChild(document.createElement("button"));
    b.textContent = nome;
    b.onclick = () => { etapa.value = +etapa.value + n; etapa.dispatchEvent(new Event("input")); };
  });
  etapa.closest("section").append(caixa);
}
