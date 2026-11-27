const carrossel = document.getElementById("carrossel");

if (carrossel) {
  const janela = carrossel.querySelector(".carrossel-janela");
  const trilho = carrossel.querySelector(".carrossel-trilho");
  const slides = Array.from(trilho.children);
  const btnAnterior = carrossel.querySelector(".carrossel-seta.anterior");
  const btnProximo = carrossel.querySelector(".carrossel-seta.proximo");
  const areaPontos = carrossel.querySelector(".carrossel-pontos");
  const INTERVALO = 4500;
  const reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let atual = 0;
  let timer = null;
  let inicioToque = null;

  const pontos = slides.map(function (slide, indice) {
    const ponto = document.createElement("button");
    ponto.type = "button";
    ponto.className = "ponto";
    ponto.setAttribute("aria-label", "Ir para o slide " + (indice + 1));
    ponto.addEventListener("click", function () {
      irPara(indice);
      reiniciar();
    });
    areaPontos.appendChild(ponto);
    return ponto;
  });

  function posicionar(animar) {
    const slide = slides[atual];
    const deslocamento = janela.offsetWidth / 2 - (slide.offsetLeft + slide.offsetWidth / 2);
    trilho.style.transition = animar ? "" : "none";
    trilho.style.transform = "translateX(" + deslocamento + "px)";
    if (!animar) {
      void trilho.offsetHeight;
      trilho.style.transition = "";
    }
  }

  function irPara(indice) {
    atual = (indice + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      const ativo = i === atual;
      slide.classList.toggle("ativo", ativo);
      slide.querySelectorAll("a").forEach(function (link) {
        link.tabIndex = ativo ? 0 : -1;
      });
      pontos[i].classList.toggle("ativo", ativo);
      if (ativo) {
        pontos[i].setAttribute("aria-current", "true");
      } else {
        pontos[i].removeAttribute("aria-current");
      }
    });

    posicionar(true);
  }

  function parar() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
  }

  function iniciar() {
    parar();
    if (reduzMovimento) {
      return;
    }
    timer = setInterval(function () {
      irPara(atual + 1);
    }, INTERVALO);
  }

  function reiniciar() {
    iniciar();
  }

  btnAnterior.addEventListener("click", function () {
    irPara(atual - 1);
    reiniciar();
  });

  btnProximo.addEventListener("click", function () {
    irPara(atual + 1);
    reiniciar();
  });

  slides.forEach(function (slide, indice) {
    slide.addEventListener("click", function (evento) {
      if (indice !== atual) {
        evento.preventDefault();
        irPara(indice);
        reiniciar();
      }
    });
  });

  carrossel.addEventListener("mouseenter", parar);
  carrossel.addEventListener("mouseleave", iniciar);
  carrossel.addEventListener("focusin", parar);
  carrossel.addEventListener("focusout", iniciar);

  carrossel.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") {
      irPara(atual - 1);
    } else if (evento.key === "ArrowRight") {
      irPara(atual + 1);
    }
  });

  carrossel.addEventListener("touchstart", function (evento) {
    inicioToque = evento.touches[0].clientX;
    parar();
  }, { passive: true });

  carrossel.addEventListener("touchend", function (evento) {
    if (inicioToque !== null) {
      const diferenca = evento.changedTouches[0].clientX - inicioToque;
      if (Math.abs(diferenca) > 50) {
        irPara(diferenca < 0 ? atual + 1 : atual - 1);
      }
      inicioToque = null;
    }
    iniciar();
  }, { passive: true });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      parar();
    } else {
      iniciar();
    }
  });

  window.addEventListener("resize", function () {
    posicionar(false);
  });

  irPara(0);
  posicionar(false);
  iniciar();
}