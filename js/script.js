/*========== menu icon navbar ==========*/
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

menuIcon.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        menuIcon.click();
    }
};


/*========== scroll sections active link ==========*/
let sections = document.querySelectorAll('section[id]');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        let link = document.querySelector('header nav a[href="#' + id + '"]');

        if (link && top >= offset && top < offset + height) {
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            link.classList.add('active');
        }
    });

    // the last section is too short to reach the top, so activate it at the end of the page
    if (window.innerHeight + top >= document.documentElement.scrollHeight - 2) {
        navLinks.forEach(navLink => navLink.classList.toggle('active', navLink.getAttribute('href') === '#contact'));
    }


    /*========== remove menu icon navbar when click navbar link (scroll) ==========*/
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};


/*========== dark light mode ==========*/
let darkModeIcon = document.querySelector('#darkMode-icon');

function setDarkMode(enabled) {
    document.body.classList.toggle('dark-mode', enabled);
    darkModeIcon.classList.toggle('bx-sun', enabled);
    darkModeIcon.setAttribute('aria-label', enabled ? 'Switch to light mode' : 'Switch to dark mode');
}

darkModeIcon.onclick = () => {
    let enabled = !document.body.classList.contains('dark-mode');
    setDarkMode(enabled);
    try { localStorage.setItem('theme', enabled ? 'dark' : 'light'); } catch (e) {}
};

darkModeIcon.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        darkModeIcon.click();
    }
};

let savedTheme = null;
try { savedTheme = localStorage.getItem('theme'); } catch (e) {}
setDarkMode(savedTheme ? savedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches);


/*========== scroll reveal ==========*/
ScrollReveal({
    // reset: true,
    distance: '80px',
    duration: 2000,
    delay: 200
});

ScrollReveal().reveal('.home-content, .heading', { origin: 'top' });
ScrollReveal().reveal('.home-img img, .services-container, .skills-container, .portfolio-box, .contact-container', { origin: 'bottom' });
ScrollReveal().reveal('.home-content h1, .about-img img', { origin: 'left' });
ScrollReveal().reveal('.home-content h3, .home-content p, .about-content', { origin: 'right' });

/*========== footer year ==========*/
document.querySelector('#current-year').textContent = new Date().getFullYear();


/*========== language (en / pt) ==========*/
const translations = {
    pt: {
        "nav.home": "Início",
        "services.backend.title": "Back-end &amp; APIs",
        "services.backend.text": "APIs REST e BFFs com C#/.NET e Python, com MongoDB, SQL, Firebase, Docker e AWS.",
        "services.ai.title": "IA Generativa",
        "services.ai.text": "Agentes de IA e chatbots com Amazon Bedrock, e skills do Claude para automatizar tarefas de desenvolvimento.",
        "featured.flexa.text": "Agenda, alunos, anamnese e financeiro para estúdios de pilates, com aulas recorrentes e acesso para professores.",
        "featured.runners.text": "App de assessoria de corrida: o treinador monta a planilha, o atleta registra os treinos (com importação de GPX) e os dois acompanham a evolução.",
        "featured.controla.text": "App de finanças para gastos, cartões e parcelas, com importação de fatura, metas de economia e casa compartilhada.",
        "projects.nexo.text": "Notas, calendário e reuniões num lugar só, integrado ao Google Calendar, Notion e Jitsi Meet.",
        "projects.omega.text": "Jogo de tiro em primeira pessoa 3D feito em Godot 4, com modos de mundo aberto e arena.",
        "nav.experience": "Experiência",
        "exp.title": "Minha <span>Experiência</span>",
        "exp.more": "Ver resumo completo",
        "exp.bmp.name": "BMP Money Plus",
        "exp.bmp.role": "Desenvolvedor Mobile / Full Stack",
        "exp.bmp.date": "Mai 2025 – atual",
        "exp.bmp.short": "Plataforma Flutter white label que gera mais de 200 apps de banco digital.",
        "exp.bmp.full": "<li>Entreguei <b>Pix MED</b> (Mecanismo Especial de Devolução) e <b>CSAT</b> (pesquisa de satisfação) nos apps.</li><li>Mantive o <b>Hub</b>, central dos apps white label: lojas, status e erros de publicação, cores, logo, Remote Config, feature flags e configurações de SDUI.</li><li>Implementei <b>Server-Driven UI</b> (Drive Design), com telas entregues pelo servidor sem publicar atualização.</li><li>Mantive o <b>BFF em C#/.NET</b>: APIs do app, APIs do SDUI e sincronização dos dados do Hub com o MongoDB.</li><li>Conduzi a entrada de novos parceiros no modelo white label.</li><li>Trabalhei na arquitetura modular em monorepo (Melos): Design System (ds_bmp), Core e Blueprint em pacotes separados, com Clean Architecture e MVVM.</li><li>Consolidei três clientes HTTP em um, com interceptors e certificate pinning em todo o tráfego, registrado em ADR. Migrei a injeção de dependência de Provider para get_it.</li><li>Implementei segurança bancária: pinning dinâmico via Remote Config, MFA, assinatura eletrônica, biometria facial e detecção de root.</li><li>Migrei a observabilidade e o analytics do <b>Datadog para o SigNoz</b>, com Crashlytics.</li><li>Migrei o CI/CD de Azure DevOps para <b>GitHub Actions</b>, com Fastlane e AWS Secrets Manager.</li><li>Escrevi testes unitários, de ViewModel e de widget (mocktail), com monitoramento em produção e correção proativa de performance.</li><li><b>IA generativa:</b> back-end de agentes em C#/.NET sobre Amazon Bedrock (BMP Agents), chatbot com IA no app para clientes tirarem dúvidas e skills do Claude para review de PR, geração de CRUDs com testes, onboarding de parceiros e migração para o novo Design System.</li>",
        "exp.brasilcard.name": "Brasil Card Visa",
        "exp.brasilcard.role": "Desenvolvedor Mobile",
        "exp.brasilcard.date": "Mai 2025 – Nov 2025",
        "exp.brasilcard.short": "Apps mobile e desktop, integrações de pagamento e publicação nas lojas.",
        "exp.brasilcard.full": "<li>Desenvolvi soluções de software personalizadas para clientes de diversas indústrias.</li><li>Criei apps mobile e desktop com Flutter, React Native, Java e Swift, com foco em experiência do usuário, desempenho e escalabilidade.</li><li>Implementei integrações com APIs REST, sistemas de pagamento, push notifications e suporte offline.</li><li>Prestei consultoria em arquitetura de software e boas práticas, ajudando clientes a escolher entre apps nativos e multiplataforma.</li><li>Refatorei e otimizei aplicações existentes, com melhor performance e menor consumo de recursos.</li><li>Publiquei apps na App Store, no Google Play e na Microsoft Store, com documentação, relatórios e suporte pós-lançamento.</li><li>Trabalhei com designers, gerentes de projeto e stakeholders para garantir entregas alinhadas às expectativas dos clientes.</li><li>Planejei e implementei um servidor com Apache, Kafka, PHP e JavaScript para APIs e aplicações, com ambientes Docker para hospedar e orquestrar os apps.</li>",
        "exp.cconet.name": "CCONET Sistemas",
        "exp.cconet.role": "Desenvolvedor Mobile",
        "exp.cconet.date": "Set 2022 – Mai 2025",
        "exp.cconet.short": "Desenvolvimento e publicação de apps iOS e Android, com widgets nativos.",
        "exp.cconet.full": "<li>Responsável pela gestão, programação e publicação dos apps na App Store e no Google Play, com novas funcionalidades e manutenção em iOS e Android.</li><li>Criei e integrei widgets nativos em Swift e Java, com comunicação com apps React Native e Flutter.</li><li>Implementei assinatura digital, gravação e reprodução de áudio, leitura de QR Code, código de barras e RFID, e suporte offline.</li><li>Desenvolvi e consumi APIs REST, com segurança e desempenho na troca de dados com o back-end.</li><li>Refatorei e modernizei aplicações em Java e Ionic para Flutter e React Native.</li><li>Produzi documentação técnica e relatórios para facilitar a manutenção e a evolução dos projetos.</li><li>Trabalhei com equipes multifuncionais na integração entre os apps e as plataformas de back-end.</li><li>Usei metodologias ágeis (Jira, ClickUp, Kanban) para gerenciar o ciclo de desenvolvimento.</li><li>Dei manutenção e suporte contínuo aos apps, corrigindo bugs e otimizando desempenho e usabilidade.</li><li>Realizei testes e levantei requisitos dos aplicativos.</li><li>Conduzi reuniões estratégicas de melhoria, incluindo a escolha entre desenvolvimento nativo e multiplataforma.</li>",
        "exp.freelance.name": "StellCore Software",
        "exp.freelance.role": "Autônomo · Desenvolvedor Flutter Full Stack",
        "exp.freelance.date": "Jan 2020 – Set 2022",
        "exp.freelance.short": "Sites e apps sob medida para empresas de diferentes segmentos.",
        "exp.freelance.full": "<li>Criei sites e apps sob medida para empresas de diferentes segmentos, com foco em performance, escalabilidade e experiência do usuário, seguindo Clean Architecture, SOLID e APIs REST.</li><li><b>Estofaria Cardoso / Smart Estofamentos:</b> gestão de pedidos, controle de produção, comunicação com clientes, site institucional e apps internos de automação.</li><li><b>Kelly Estética:</b> app com agendamento online, histórico de atendimentos, controle financeiro e notificações via WhatsApp.</li><li><b>Stock Regulator:</b> controle de estoque com pedidos, leitura de QR Code e código de barras, controle de gastos e monitoramento de custos.</li><li><b>Unique Combinations:</b> análise fiscal e comercial com dashboard interativo de combinações, descontos, prejuízos e oportunidades de otimização.</li>",
        "nav.about": "Sobre",
        "nav.services": "Serviços",
        "nav.skills": "Skills",
        "nav.portfolio": "Portfólio",
        "nav.contact": "Contato",
        "home.hello": "Olá, eu sou",
        "home.p1": "Desenvolvedor mobile especializado em Flutter, com experiência na criação de aplicações modernas, escaláveis e multiplataforma.",
        "home.p2": "Também atuo como designer, o que me ajuda a criar interfaces funcionais e agradáveis de usar, e sigo expandindo para o desenvolvimento web para entregar soluções completas mobile e web.",
        "home.cta": "Fale Comigo",
        "prof.mobile": "Dev Mobile",
        "prof.web": "Dev Web",
        "about.title": "Sobre <span>Mim</span>",
        "about.h3": "Oi, eu sou o Bruno, um desenvolvedor mobile que adora transformar ideias em apps rápidos e bem estruturados.",
        "about.p1": "Tenho experiência no desenvolvimento completo de aplicações, desde a concepção e implementação até os testes, a manutenção e a publicação nas lojas. Meu principal foco é Flutter, mas também trabalho com React Native, Swift e Java/Kotlin, além de explorar tecnologias como Kotlin Multiplatform (KMP).",
        "about.p2": "Além do desenvolvimento, tenho interesse em design e experiência do usuário (UI/UX), valorizando interfaces intuitivas, funcionais e visualmente consistentes. Também possuo experiência com desenvolvimento web e desktop, o que amplia minha visão na construção de produtos multiplataforma.",
        "about.p3": "Estou sempre em evolução, aprofundando meus conhecimentos e explorando novas tecnologias para criar soluções cada vez melhores, unindo engenharia de software, criatividade e atenção aos detalhes.",
        "about.cta": "Ver meu GitHub",
        "services.title": "Meus <span>Serviços</span>",
        "services.mobile.title": "Desenvolvimento Mobile",
        "services.mobile.text": "Apps Android e iOS com Flutter, React Native, Kotlin e Swift, da arquitetura à publicação na App Store e no Google Play.",
        "services.web.title": "Desenvolvimento Web",
        "services.web.text": "Sites, landing pages e aplicações web com Angular, React, TypeScript e Flutter Web.",
        "services.design.title": "UI &amp; Design Gráfico",
        "services.design.text": "Interfaces, protótipos e identidade visual pensados no usuário, prontos para serem entregues e implementados em código.",
        "portfolio.title": "Outros <span>Projetos</span>",
        "portfolio.subtitle": "Projetos de estudo e acadêmicos onde pratiquei novas tecnologias.",
        "projects.brl.title": "App de Câmbio BRL",
        "projects.brl.text": "App Flutter que mostra a cotação do Real em relação a outras moedas, com histórico de 30 dias (abertura, máxima, mínima, fechamento e variação), construído com Clean Architecture.",
        "projects.cripto.text": "App Flutter para pesquisar, ver detalhes e favoritar criptomoedas usando a API da CoinGecko, com BLoC, Dio, GetIt e SQLite.",
        "projects.cnn.title": "Classificador de Cômodos com CNN",
        "projects.cnn.text": "TCC de Ciência da Computação: uma rede neural convolucional que identifica cada cômodo de uma casa simulada a partir de imagens.",
        "projects.stock.text": "Landing page responsiva do Stock Regulator, um produto para melhorar o controle de estoque.",
        "projects.kanban.title": "Quadro Kanban",
        "projects.kanban.text": "Minha primeira aplicação em React: um quadro kanban para organizar tarefas por meio de cards.",
        "projects.snake.title": "Jogo da Cobrinha",
        "projects.snake.text": "Jogo da cobrinha clássico feito em Python com Pygame para a disciplina de Processamento Digital de Imagem e Computação Gráfica.",
        "portfolio.more": "Ver todos no GitHub",
        "projects.code": "Código",
        "projects.live": "Ver site",
        "projects.badge": "Online",
        "featured.orcamentos.text": "App Flutter para cadastrar clientes e dados da empresa e gerar orçamentos em PDF, prontos para imprimir ou compartilhar, construído com Clean Architecture.",
        "featured.stellcore.text": "Site institucional da StellCore Software, empresa de desenvolvimento de software, feito com React, TypeScript, Tailwind e shadcn/ui.",
        "featured.estofaria.text": "Site feito em Flutter Web para uma estofaria de Curitiba, com seções em parallax e formulário de contato gerenciado com BLoC.",
        "featured.unique.text": "Landing page comercial do Unique Combinations, um app para Windows que ajuda empresas a melhorar o desempenho com estatísticas precisas.",
        "featured.stock.text": "App Android de gestão de estoque: leitura de código de barras e QR Code, cadastro de produtos, importação e exportação de planilhas Excel e ordens de serviço em PDF, além da landing page.",
        "projects.play": "Google Play",
        "featured.title": "Principais <span>Projetos</span>",
        "projects.private": "Código privado",
        "projects.linkedin": "LinkedIn",
        "skills.title": "Minhas <span>Skills</span>",
        "nav.certifications": "Certificados",
        "cert.title": "Formação &amp; <span>Certificados</span>",
        "edu.bachelor.title": "Bacharelado em Ciência da Computação",
        "edu.bachelor.date": "Concluído em 2022",
        "edu.pos.title": "Pós-graduação em Desenvolvimento Mobile",
        "edu.pos.date": "2024 – 2025 · 360 horas",
        "edu.diploma": "Ver diploma",
        "cert.drive": "Ver todos no Google Drive",
        "contact.title": "Fale <span>Comigo!</span>",
        "contact.text": "Tem um projeto em mente ou uma oportunidade profissional? Vamos conversar! Entre em contato por um dos canais abaixo e vamos tirar suas ideias do papel.",
        "footer.rights": "Todos os direitos reservados."
    }
};

let i18nElements = document.querySelectorAll('[data-i18n]');
let languageIcon = document.querySelector('#language-icon');
let langFlag = document.querySelector('#lang-flag');

// the HTML is written in English, keep it as the "en" dictionary
translations.en = {};
i18nElements.forEach(el => translations.en[el.dataset.i18n] = el.innerHTML);

function setLanguage(lang) {
    i18nElements.forEach(el => {
        let text = translations[lang][el.dataset.i18n];
        if (text) el.innerHTML = text;
    });

    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.querySelector('#cv-link').href = lang === 'pt' ? 'curriculo.html' : 'curriculo-en.html';
    langFlag.src = lang === 'en' ? 'images/flags/usa_flag.png' : 'images/flags/brazil_flag.png';
    languageIcon.setAttribute('aria-label', lang === 'en' ? 'Mudar para português' : 'Switch to English');

    try { localStorage.setItem('lang', lang); } catch (e) {}

    // lets sections rendered by JS (e.g. certificates) translate themselves
    document.dispatchEvent(new CustomEvent('languagechange', { detail: lang }));
}

function toggleLanguage() {
    setLanguage(document.documentElement.lang === 'en' ? 'pt' : 'en');
}

languageIcon.onclick = toggleLanguage;
languageIcon.onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleLanguage();
    }
};

let savedLang = null;
try { savedLang = localStorage.getItem('lang'); } catch (e) {}
setLanguage(savedLang || (navigator.language.startsWith('pt') ? 'pt' : 'en'));
