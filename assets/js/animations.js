/*
    Animações premium (GSAP + ScrollTrigger) do site Senac.

    Progressive enhancement: a classe "js-anim" (aplicada no <html> por um
    script inline no <head>) é o que esconde os elementos ".reveal-*" via
    CSS antes do GSAP assumir. Se o GSAP falhar ao carregar, travar, ou o
    usuário pedir "prefers-reduced-motion", a classe é removida e todo o
    conteúdo volta a aparecer normalmente, sem depender do JS.

    IMPORTANTE (2 armadilhas já corrigidas aqui, deixadas documentadas para
    não reintroduzir o bug):

    1) Elementos que já nascem visíveis na tela (perto do topo da página)
       são animados na hora, sem depender do ScrollTrigger detectar "já
       entrou" — esse caso de borda é frágil (o gatilho pode nunca cruzar a
       borda de entrada se o elemento já estiver dentro da janela no
       momento em que o ScrollTrigger é criado). Só o que está abaixo da
       dobra usa ScrollTrigger.

    2) Nunca registrar a lógica principal só em `window.addEventListener
       ("load", fn)`: como este script é carregado no fim do <body>, o
       evento "load" pode já ter disparado antes desse listener ser
       registrado (ex.: imagens vindas do cache do navegador terminam
       antes do proprio arquivo animations.js ser baixado) — e um listener
       para um evento que já ocorreu nunca dispara. Por isso, sempre
       checamos `document.readyState` primeiro e só usamos o listener como
       plano B.
*/
(function () {
    "use strict";

    var root = document.documentElement;
    var initialized = false;

    // Roda `fn` assim que o carregamento (imagens inclusas) estiver
    // completo — na hora, se já estiver completo; via evento, senão.
    function quandoCarregado(fn) {
        if (document.readyState === "complete") {
            fn();
        } else {
            window.addEventListener("load", fn);
        }
    }

    function mostrarTudo() {
        root.classList.remove("js-anim");
        // Limpa qualquer inline style que o GSAP tenha deixado para trás
        // (rede de segurança extra, caso alguma animação trave escondida).
        if (window.gsap) {
            gsap.set(".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-item", { clearProps: "all" });
        }
    }

    // Rede de segurança nº 1: se a animação nunca inicializar, nada fica
    // escondido para sempre.
    quandoCarregado(function () {
        setTimeout(function () {
            if (!initialized) mostrarTudo();
        }, 4000);
    });

    var semGsap = typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined";
    var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (semGsap || reduzMovimento) {
        mostrarTudo();
        return;
    }

    quandoCarregado(function () {
        try {
            gsap.registerPlugin(ScrollTrigger);

            // Anima um elemento: se ele já está visível na tela, anima na
            // hora; se está abaixo da dobra, só quando o scroll alcançá-lo.
            function revelar(el, propsDe) {
                var rect = el.getBoundingClientRect();
                var jaVisivel = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
                var vars = Object.assign({ ease: "power3.out", duration: 1, opacity: 0 }, propsDe);

                if (!jaVisivel) {
                    vars.scrollTrigger = { trigger: el, start: "top 90%", once: true };
                }

                gsap.from(el, vars);
            }

            gsap.utils.toArray(".reveal-up").forEach(function (el) {
                revelar(el, { y: 50 });
            });

            gsap.utils.toArray(".reveal-left").forEach(function (el) {
                revelar(el, { x: -70 });
            });

            gsap.utils.toArray(".reveal-right").forEach(function (el) {
                revelar(el, { x: 70 });
            });

            gsap.utils.toArray(".reveal-scale").forEach(function (el) {
                revelar(el, { scale: .92, duration: .9, ease: "power2.out" });
            });

            // Grupos com entrada escalonada (cards, colunas do rodapé etc.)
            gsap.utils.toArray("[data-stagger]").forEach(function (grupo) {
                var itens = grupo.querySelectorAll(".reveal-item");
                if (!itens.length) return;

                var rect = grupo.getBoundingClientRect();
                var jaVisivel = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;
                var vars = { y: 40, opacity: 0, duration: .8, ease: "power3.out", stagger: .15 };

                if (!jaVisivel) {
                    vars.scrollTrigger = { trigger: grupo, start: "top 90%", once: true };
                }

                gsap.from(itens, vars);
            });

            // Header: encolhe e ganha sombra ao rolar a página
            var header = document.querySelector(".siteHeader");
            if (header) {
                ScrollTrigger.create({
                    start: "top -80",
                    end: 99999,
                    toggleClass: { className: "siteHeader--scrolled", targets: header }
                });
            }

            // Entrada imediata do herói (não depende de scroll)
            if (document.querySelector(".heroBusca")) {
                gsap.from(".heroBusca", { y: 30, opacity: 0, duration: 1, delay: .2, ease: "power3.out" });
            }

            // Entrada imediata do topo da página de contato
            if (document.querySelector(".contatoTopo h1")) {
                var tlContato = gsap.timeline({ defaults: { ease: "power3.out" } });
                tlContato
                    .from(".contatoTopo .trilha", { y: 16, opacity: 0, duration: .6 })
                    .from(".contatoTopo h1", { y: 24, opacity: 0, duration: .8 }, "-=.35")
                    .from(".contatoTopo .subtitulo", { y: 24, opacity: 0, duration: .8 }, "-=.5");
            }

            initialized = true;

            // Rede de segurança nº 2: se por qualquer motivo um elemento
            // ficar preso em opacity:0 (ex.: aba em segundo plano, onde o
            // Chrome congela o ticker do GSAP porque ele usa
            // requestAnimationFrame — setTimeout continua rodando mesmo
            // assim), força a exibição depois de um tempo razoável. Usa
            // gsap.set (aplica na hora, não depende do ticker/rAF) em vez
            // de uma animação — nunca deve haver conteúdo invisível.
            setTimeout(function () {
                document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-item")
                    .forEach(function (el) {
                        if (parseFloat(getComputedStyle(el).opacity) < 1) {
                            gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 });
                        }
                    });
            }, 1600);
        } catch (erro) {
            console.error("Animação indisponível, exibindo conteúdo estático:", erro);
            mostrarTudo();
        }
    });
})();


/*
    Configuração responsiva do carrossel de depoimentos (Swiper).
    O Bootstrap não conhece o Swiper, então o próprio Swiper resolve
    quantos slides aparecem por breakpoint (1 no celular, 2 no tablet,
    3 no desktop).
*/
(function () {
    "use strict";

    function iniciarSwiper() {
        var swiperEl = document.querySelector(".mySwiper");
        if (!swiperEl) return;

        Object.assign(swiperEl, {
            slidesPerView: 1,
            spaceBetween: 24,
            pagination: { clickable: true },
            breakpoints: {
                768: { slidesPerView: 2, spaceBetween: 24 },
                1200: { slidesPerView: 3, spaceBetween: 30 }
            }
        });

        if (typeof swiperEl.initialize === "function") {
            swiperEl.initialize();
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarSwiper);
    } else {
        iniciarSwiper();
    }
})();
