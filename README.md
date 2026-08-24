# 📚 Senac São Miguel Paulista - Website

Bem-vindo ao repositório do website oficial da **unidade Senac São Miguel Paulista**! Este projeto apresenta um site moderno e responsivo que promove os cursos, histórias e oportunidades da instituição.

![HTML](https://img.shields.io/badge/HTML-51.1%25-orange)
![CSS](https://img.shields.io/badge/CSS-34.4%25-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-14.5%25-yellow)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 🎯 Sobre o Projeto

O Senac é uma instituição brasileira de educação profissional que transforma vidas através de cursos práticos e inovadores. Este website foi desenvolvido para:

- ✅ Apresentar a unidade de São Miguel Paulista
- ✅ Compartilhar histórias de sucesso de alunos
- ✅ Promover eventos, fóruns e campanhas
- ✅ Facilitar o contato com a instituição
- ✅ Explorar oportunidades de educação profissional

---

## 🚀 Funcionalidades

### ✨ Seções Principais

1. **Home** - Hero com busca e navegação intuitiva
2. **Sobre Nós** - Apresentação da unidade com imagem e descrição
3. **Blog** - Histórias inspiradoras de alunos
4. **Explore Senac** - Cards com iniciativas principais:
   - Fórum Internacional
   - Panorama EPT
   - Campanha "Quer fazer? Senac"
5. **Depoimentos** - Carrossel com avaliações de alunos
6. **Rodapé** - Links úteis, redes sociais e contato

### 🎨 Recursos Técnicos

- **Framework CSS**: Bootstrap 5.3.3 (responsividade garantida)
- **Tipografia**: Google Fonts (Open Sans + Poppins)
- **Ícones**: Boxicons (biblioteca completa)
- **Carousel**: Swiper JS (depoimentos interativos)
- **Animações**: GSAP + ScrollTrigger (efeitos premium)
- **Menu Responsivo**: Navbar com menu hambúrguer em mobile

---

## 📦 Estrutura do Projeto

```
senac/
├── index.html              # Página principal
├── contato.html            # Página de contato
├── README.md               # Este arquivo
├── .gitignore              # Arquivos ignorados pelo Git
└── assets/
    ├── css/
    │   ├── style.css       # Estilos principais
    │   └── media.css       # Media queries (responsividade)
    ├── js/
    │   └── animations.js   # Animações GSAP
    └── img/
        ├── logo_senac_default.png
        ├── logo_senac_white.png
        ├── logo_senac_explore.png
        ├── senacSaoMiguel.webp
        └── favicon.ico
```

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Uso |
|-----------|--------|-----|
| HTML5 | 5 | Estrutura semântica |
| CSS3 | 3 | Estilos e responsividade |
| JavaScript | ES6+ | Interatividade |
| Bootstrap | 5.3.3 | Grid e componentes |
| GSAP | 3.12.5 | Animações avançadas |
| Swiper | 12.0.0 | Carousel responsivo |
| Boxicons | 3.0.8 | Conjunto de ícones |
| Google Fonts | - | Tipografia customizada |

---

## 📱 Responsividade

O site foi desenvolvido com **mobile-first** e funciona perfeitamente em:
- 📱 Smartphones (< 576px)
- 📱 Tablets (576px - 992px)
- 💻 Desktops (> 992px)

---

## 🎬 Como Usar

### Visualizar Localmente

1. **Clone o repositório**
   ```bash
   git clone https://github.com/MiguelFerreira31/senac.git
   cd senac
   ```

2. **Abra no navegador**
   - Simplesmente abra `index.html` em seu navegador
   - Ou use um servidor local:
     ```bash
     # Com Python 3
     python -m http.server 8000
     
     # Ou com Node.js
     npx serve
     ```

3. **Acesse**
   ```
   http://localhost:8000
   ```

### Deploy com GitHub Pages

1. Acesse **Settings** → **Pages**
2. Selecione a branch `main` como source
3. O site será publicado automaticamente em:
   ```
   https://MiguelFerreira31.github.io/senac
   ```

---

## 🔧 Instalação de Dependências (Opcional)

Se desejar usar ferramentas modernas de desenvolvimento:

```bash
# Crie um package.json
npm init -y

# Instale dependências (opcional para GSAP local)
npm install gsap swiper bootstrap boxicons
```

---

## 📸 Preview

### Desktop
```
[Hero com barra de busca]
[Seção Sobre - texto + imagem]
[Seção Blog]
[Explore Senac - 3 cards]
[Depoimentos - carousel]
[Footer com links]
```

### Mobile
```
[Menu hambúrguer]
[Hero adaptado]
[Conteúdo em coluna única]
[Cards empilhados]
[Footer responsivo]
```

---

## 🎨 Customização

### Alterar Cores
Edite `assets/css/style.css`:
```css
:root {
    --cor-primaria: #FF6B35;  /* Cor principal Senac */
    --cor-secundaria: #004E89;
    /* ... */
}
```

### Modificar Conteúdo
- Edite `index.html` para textos, imagens e links
- Atualize `assets/img/` com suas imagens
- Customize `contato.html` com informações de contato

### Adicionar Animações
Edite `assets/js/animations.js` para controlar efeitos GSAP e ScrollTrigger

---

## 📞 Contato

**Senac São Miguel Paulista**
- 📍 Rua Itaguaçu, 890 - São Miguel Paulista, São Paulo - SP
- 📞 (11) 2031-4200
- 📧 saomiguelpaulista@sp.senac.br

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Sinta-se livre para usar, modificar e distribuir.

---

## 👨‍💻 Desenvolvedor

**Miguel Ferreira**
- GitHub: [@MiguelFerreira31](https://github.com/MiguelFerreira31)

---

## ✅ Próximas Melhorias

- [ ] Integração com CMS para gerenciar conteúdo
- [ ] Sistema de cadastro de alunos
- [ ] Blog dinâmico com banco de dados
- [ ] Formulário de contato funcional
- [ ] SEO otimizado para buscadores
- [ ] Analytics (Google Analytics)
- [ ] Modo escuro (dark mode)
- [ ] Testes automatizados (Jest, Cypress)

---

## 🤝 Contribuindo

Quer contribuir? Siga este fluxo:

1. Faça um **Fork** do repositório
2. Crie uma **branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. Abra um **Pull Request**

---

**Feito com ❤️ para transformar vidas através da educação**
