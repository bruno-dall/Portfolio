/*========== certificate seals ==========*/
// each certificate shows a seal (colored paper shape + icon)
// - official badge: set "seal" in certificates-data.js to the name of an image in images/seals/ (.webp)
// - everything else: the first rule whose pattern matches the title wins; no match uses the category icon
// "logo" is an svg in images/seals/ (Simple Icons), "icon" is a Boxicons class
const certSeals = [
    // technologies
    { match: /firebase/i, logo: 'firebase', color: '#ef8e19' },
    { match: /react native/i, logo: 'react', color: '#1596b8' },
    { match: /flutter/i, logo: 'flutter', color: '#2f7fd6' },
    { match: /^dart/i, logo: 'dart', color: '#0f9aa8' },
    { match: /swift/i, logo: 'swift', color: '#ee6a43' },
    { match: /^ios/i, logo: 'apple', color: '#7b8190' },
    { match: /^java\b/i, logo: 'openjdk', color: '#c9573f' },
    { match: /canva/i, logo: 'canva', color: '#12a5b5' },
    { match: /figma/i, logo: 'figma', color: '#9b6be0' },
    { match: /^git\b/i, logo: 'git', color: '#e8613f' },
    { match: /shell script/i, logo: 'gnubash', color: '#5a9e4b' },
    { match: /linux/i, logo: 'linux', color: '#dca62b' },
    { match: /linguagem c\b(?!ss)/i, logo: 'c', color: '#6a79c9' },
    { match: /windows/i, logo: 'windows', color: '#2b86cf' },
    { match: /swagger/i, logo: 'swagger', color: '#6fa641' },
    { match: /jquery/i, logo: 'jquery', color: '#2d7fb8' },
    { match: /javascript/i, logo: 'javascript', color: '#d9b21f' },
    { match: /\bcss\b/i, logo: 'css3', color: '#3877c9' },
    { match: /\bhtml\b/i, logo: 'html5', color: '#e2653a' },
    { match: /\bphp\b/i, logo: 'php', color: '#7a80b8' },
    { match: /power bi/i, logo: 'powerbi', color: '#d9a81c' },
    { match: /\bros\b/i, logo: 'ros', color: '#4c6390' },
    { match: /linkedin/i, logo: 'linkedin', color: '#2f77bd' },
    { match: /regular expressions/i, icon: 'bx-search-alt', color: '#5c8a8a' },
    { match: /technical writing/i, icon: 'bx-book-content', color: '#8a7358' },
    { match: /algoritmos genéticos/i, icon: 'bx-dna', color: '#629987' },
    { match: /pentest/i, icon: 'bx-bug', color: '#b5505a' },
    { match: /cloud/i, icon: 'bx-cloud', color: '#4f93cc' },
    { match: /lógica/i, icon: 'bx-sitemap', color: '#6a79c9' },

    // design
    { match: /\bux\b/i, icon: 'bx-layout', color: '#c96a9b' },
    { match: /^design/i, icon: 'bx-palette', color: '#d0705f' },

    // agile
    { match: /kanban/i, icon: 'bx-columns', color: '#3f8fb0' },
    { match: /project management/i, icon: 'bx-calendar-check', color: '#629987' },
    { match: /product management/i, icon: 'bx-package', color: '#a87a4d' },
    { match: /lean-agile/i, icon: 'bx-trending-up', color: '#5a9e6b' },
    { match: /management 3\.0/i, icon: 'bx-group', color: '#827dbd' },
    { match: /agile|agility/i, icon: 'bx-rocket', color: '#d97757' },

    // soft skills
    { match: /personal brand/i, icon: 'bx-id-card', color: '#b0689f' },
    { match: /stress/i, icon: 'bx-leaf', color: '#5a9e6b' },
    { match: /emotional intelligence/i, icon: 'bx-heart', color: '#cf6577' },
    { match: /growth mindset/i, icon: 'bx-trending-up', color: '#629987' },
    { match: /positive psychology/i, icon: 'bx-happy', color: '#d9a03a' },
    { match: /integrity/i, icon: 'bx-shield-quarter', color: '#5c78a8' },
    { match: /imposter/i, icon: 'bx-trophy', color: '#c9962f' },
    { match: /interpersonal/i, icon: 'bx-user-plus', color: '#4b93a3' },
    { match: /teamwork/i, icon: 'bx-group', color: '#827dbd' },
    { match: /strengths/i, icon: 'bx-dumbbell', color: '#b5654a' },
    { match: /skills and behavior/i, icon: 'bx-star', color: '#c9962f' },
    { match: /self-?\s?leadership|^curiosity/i, icon: 'bx-compass', color: '#827dbd' },
    { match: /assertive/i, icon: 'bx-message-rounded-check', color: '#4b93a3' },
    { match: /feedback/i, icon: 'bx-message-rounded-dots', color: '#5c78a8' },
    { match: /non-violent/i, icon: 'bx-donate-heart', color: '#cf6577' },
    { match: /public speaking/i, icon: 'bx-microphone', color: '#d0705f' },
    { match: /communication/i, icon: 'bx-conversation', color: '#3f8fb0' },
    { match: /storytelling/i, icon: 'bx-book-open', color: '#a87a4d' },
    { match: /creativity/i, icon: 'bx-bulb', color: '#d9a03a' },
    { match: /productivity.*focus/i, icon: 'bx-target-lock', color: '#d0705f' },
    { match: /productivity.*habits/i, icon: 'bx-calendar-check', color: '#629987' },
    { match: /productivity.*organization/i, icon: 'bx-list-check', color: '#5c78a8' },
    { match: /productivity/i, icon: 'bx-timer', color: '#d97757' }
];

function certSealHtml(cert, category) {
    if (cert.seal) {
        return `<img class="cert-seal" src="images/seals/${cert.seal}.webp" alt="" width="64" height="64" loading="lazy">`;
    }

    let seal = certSeals.find(rule => rule.match.test(cert.title)) || { icon: category.icon, color: '#827dbd' };
    let symbol = seal.logo
        ? `<span class="cert-seal-logo" style="-webkit-mask-image: url('images/seals/${seal.logo}.svg'); mask-image: url('images/seals/${seal.logo}.svg')"></span>`
        : `<i class='bx ${seal.icon}'></i>`;
    return `<span class="cert-seal" style="--seal: ${seal.color}" aria-hidden="true">${symbol}</span>`;
}
