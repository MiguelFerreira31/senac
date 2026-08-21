/*
    Animações premium (GSAP + ScrollTrigger) do site Senac.

    Progressive enhancement: a classe "js-anim" (aplicada no <html> por um
    script inline no <head>) é o que esconde os elementos ".reveal-*" via
    CSS antes do GSAP assumir. Se o GSAP falhar ao carregar, travar, ou o
    usuário pedir "prefers-reduced-motion", a classe é removida e todo o
    conteúdo volta a aparecer normalmente, sem depender do JS.
*/
(function () {
    "use strict";

    var root = document.documentElement;
    var initialized = false;

    function mostrarTudo() {
        root.classList.remove("js-anim");
    }

    // Rede de segurança: se por algum motivo a animação nunca inicializar,
    // o conteúdo não pode ficar escondido para sempre.
    window.addEventListener("load", function () {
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

    document.addEventListener("DOMContentLoaded", function () {
        try {
            gsap.registerPlugin(ScrollTrigger);

            var padrao = { ease: "power3.out", duration: 1 };

            gsap.utils.toArray(".reveal-up").forEach(function (el) {
                gsap.from(el, Object.assign({}, padrao, {
                    y: 50,
                    opacity: 0,
                    scrollTrigger: { trigger: el, start: "top 85%" }
                }));
            });

            gsap.utils.toArray(".reveal-left").forEach(function (el) {
                gsap.from(el, Object.assign({}, padrao, {
                    x: -70,
                    opacity: 0,
                    scrollTrigger: { trigger: el, start: "top 85%" }
                }));
            });

            gsap.utils.toArray(".reveal-right").forEach(function (el) {
                gsap.from(el, Object.assign({}, padrao, {
                    x: 70,
                    opacity: 0,
                    scrollTrigger: { trigger: el, start: "top 85%" }
                }));
            });

            gsap.utils.toArray(".reveal-scale").forEach(function (el) {
                gsap.from(el, {
                    scale: .92,
                    opacity: 0,
                    duration: .9,
                    ease: "power2.out",
                    scrollTrigger: { trigger: el, start: "top 88%" }
                });
            });

            // Grupos com entrada escalonada (cards, colunas do rodapé etc.)
            gsap.utils.toArray("[data-stagger]").forEach(function (grupo) {
                var itens = grupo.querySelectorAll(".reveal-item");
                if (!itens.length) return;
                gsap.from(itens, {
                    y: 40,
                    opacity: 0,
                    duration: .8,
                    ease: "power3.out",
                    stagger: .15,
                    scrollTrigger: { trigger: grupo, start: "top 82%" }
                });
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
            ScrollTrigger.refresh();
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

    document.addEventListener("DOMContentLoaded", function () {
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
    });
})();
