# Portfólio — Bruno Dall

Portfólio pessoal de **Bruno Dall Stella Cardoso**, desenvolvedor mobile (Flutter) formado em Ciência da Computação e pós-graduado em Desenvolvimento Mobile.

🔗 **Site:** <https://bruno-dall.github.io/Portfolio/>
📄 **Currículo:** [português](https://bruno-dall.github.io/Portfolio/curriculo.html) · [inglês](https://bruno-dall.github.io/Portfolio/curriculo-en.html)

Site estático feito com HTML, CSS e JavaScript puro, com:

- 🌗 Temas escuro (padrão) e claro, com a escolha salva no navegador
- 🇧🇷 🇺🇸 Tradução PT/EN (detecta o idioma do navegador e salva a escolha)
- 💼 Experiência profissional, serviços e skills
- 🗂️ Projetos com capas próprias
- 🏅 Certificados com filtros por categoria e selos
- 📄 Currículo em PT e EN, com versão em PDF
- 📱 Layout responsivo

## Principais projetos

| Projeto | Stack | Links |
| --- | --- | --- |
| Flexa Pilates | Flutter, Firebase, BLoC | Código privado |
| Flexa Runners | Flutter, Firebase, BLoC | Código privado |
| Controla.ai | Flutter, Firebase | Código privado |
| Orçamentos Online | Flutter, Clean Architecture, BLoC, PDF | Código privado · [Google Play](https://play.google.com/store/apps/details?id=com.stellcore.orcamento) |
| StellCore Software | React, TypeScript, Tailwind, shadcn/ui | Código privado · [LinkedIn](https://www.linkedin.com/company/stellcore-software/about/) |
| Estofaria Cardoso | Flutter Web, BLoC, go_router | Código privado |
| Unique Combinations | Landing page (HTML, CSS, Bootstrap) | [Repositório](https://github.com/GMCfromhell/unique-combinations-webpage) · [Site](https://gmcfromhell.github.io/unique-combinations-webpage/) |
| Stock Regulator | App Android em Flutter + landing page (HTML, CSS, Bootstrap) | [Google Play](https://play.google.com/store/apps/details?id=com.stock_regulator) · [Repositório da landing page](https://github.com/bruno-dall/stock-regulator-webpage) · [Site](https://bruno-dall.github.io/stock-regulator-webpage/) |

## Outros projetos

| Projeto | Stack | Links |
| --- | --- | --- |
| BRL Exchange Rate App | Flutter, Clean Architecture | [Repositório](https://github.com/bruno-dall/Specs) |
| BrasilCripto | Flutter, BLoC, Dio, GetIt, SQLite | [Repositório](https://github.com/bruno-dall/brasil_cripto) |
| Classificador de Cômodos com CNN (TCC) | Python, TensorFlow/Keras | [Repositório](https://github.com/bruno-dall/IA_CNN) |
| Kanban Board | React | [Repositório](https://github.com/bruno-dall/kanban-with-react) · [Site](https://r2ur3s.csb.app/) |
| Snake Game | Python, Pygame | [Repositório](https://github.com/bruno-dall/Processamento-Digital-de-imagem) |
| Nexo | TypeScript, React | Código privado |
| Estação Ômega | Godot 4 | Código privado |

## Estrutura

```
├── index.html
├── curriculo.html            # currículo em português
├── curriculo-en.html         # currículo em inglês
├── curriculo.pdf             # PDFs baixados pelo botão "Baixar PDF"
├── curriculo-en.pdf
├── css/
│   ├── style.css             # layout e estilos base
│   └── theme-max.css         # cores e efeitos dos temas escuro e claro
├── js/
│   ├── script.js             # menu, scroll spy, tema, idioma, traduções e animações
│   ├── certificates-data.js  # lista de certificados
│   ├── certificates-seals.js # selo de cada certificado (regras por título)
│   └── certificates.js       # filtros e lista da seção de certificados
└── images/
    ├── projects/             # capas SVG dos projetos
    ├── companies/            # logos das empresas da seção de experiência
    ├── seals/                # selos da Claude Academy e logos das tecnologias
    ├── flags/                # bandeiras do seletor de idioma
    ├── favicon.svg
    ├── home.png
    └── about.png
```

## Rodando localmente

Não há build. Basta servir a pasta:

```bash
python3 -m http.server 8080
```

E abrir <http://localhost:8080>.

## Publicando alterações

O GitHub Pages publica a branch `main`. O trabalho é feito na `dev` (ou em uma branch própria) e entra na `main` por pull request.

O navegador guarda o CSS e o JS em cache. Ao alterar qualquer arquivo de `css/` ou `js/`, atualize o `?v=` dele nas tags `<link>` e `<script>` do `index.html` (ex.: `?v=20261218`, a data do dia) para que os visitantes recebam a versão nova.

## Traduções

Os textos em inglês ficam no próprio `index.html`, e os textos em português, no objeto `translations.pt` de `js/script.js`. Os dois são ligados pela chave do atributo `data-i18n`: ao mudar um texto, atualize os dois lados.

## Adicionando um projeto

1. Crie a capa em `images/projects/` (640×426).
2. Copie um `.portfolio-box` da seção `#featured` (principais) ou `#other-projects` (outros) em `index.html` e ajuste título, descrição e links.
   - Repositório privado: use o selo `.portfolio-private` no lugar do botão "Code".
   - Site no ar: adicione o botão "Live site" e o selo `.portfolio-badge`.
3. Adicione a tradução em português em `js/script.js`.
4. Se fizer sentido, inclua o projeto nos currículos e nas tabelas deste README.

## Adicionando um certificado

1. Suba o arquivo na pasta pública **Certificados** do Google Drive.
2. Inclua uma linha em `js/certificates-data.js`:

| Campo | Valor |
| --- | --- |
| `title` | Nome do certificado |
| `provider` | Plataforma ou emissor (ex.: `Alura`, `Anthropic`) |
| `category` | `flutter`, `ios`, `react-native`, `java`, `web`, `design`, `tools`, `ai`, `data`, `agile`, `soft` ou `other` |
| `degree` | `true` se for uma formação completa; senão, `false` |
| `id` | ID do arquivo no Drive (o trecho entre `/d/` e `/view` do link) |
| `url` | No lugar do `id`, quando houver página oficial de verificação |
| `seal` | Opcional: nome da imagem do selo oficial em `images/seals/`, sem o `.webp` (recortado do PDF, com fundo transparente) |

Sem `seal`, o selo é escolhido pelo título, nas regras de `js/certificates-seals.js` (logo da tecnologia ou ícone do tema).

## Atualizando o currículo

1. Edite `curriculo.html` e `curriculo-en.html`, mantendo os dois iguais em conteúdo.
2. Abra cada um no navegador e use **Imprimir → Salvar como PDF** para substituir `curriculo.pdf` e `curriculo-en.pdf`.
3. Se a mudança for na experiência, atualize também a seção `#experience` do `index.html` e as traduções em `js/script.js`.
