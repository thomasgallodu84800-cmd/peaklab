/* ==========================================
   PEAKLAB — SIGNATURE
   Version 0.2
   Extension du prototype personnel v0.1
   ========================================== */

(() => {
"use strict";

let dashboardPeriod = 7;

/* ────────────────────────────────────────
   IDENTITÉ VISUELLE
──────────────────────────────────────── */

const style = document.createElement("style");

style.textContent = `

:root{
  --bg:#070d16;
  --panel:#101b2a;
  --panel2:#142235;
  --line:#223247;

  --mint:#63e6c9;
  --blue:#76aeff;
  --orange:#ffa36c;
  --purple:#b59bff;

  --text:#f1f5fa;
  --muted:#97a9c0;
}

html{
  background:var(--bg);
  color-scheme:dark;
}

body{
  background:
    radial-gradient(
      ellipse at 85% 0%,
      #12333242,
      transparent 42%
    ),
    var(--bg);

  font-family:
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;

  letter-spacing:-.15px;
}

button,
input,
textarea,
select{
  font-family:inherit;
}

button{
  -webkit-tap-highlight-color:transparent;
}

.layout{
  grid-template-columns:232px minmax(0,1fr);
}

main{
  margin:0 auto;
  align-self:start;
  width:100%;
  max-width:1550px;
  min-width:0;
  padding:32px 36px 60px;
}

#content{
  min-width:0;
  animation:peakAppear .32s ease-out;
}

@keyframes peakAppear{
  from{
    opacity:0;
    transform:translateY(5px);
  }
  to{
    opacity:1;
    transform:translateY(0);
  }
}

h1{
  font-size:clamp(29px,3.5vw,42px);
  letter-spacing:-1.55px;
  line-height:1.15;
}

h2{
  font-size:19px;
  letter-spacing:-.45px;
}

p{
  font-size:15px;
}

.stack{
  gap:18px;
}

.card{
  border:1px solid var(--line);
  background:
    linear-gradient(
      135deg,
      #132032,
      #0e1928
    );
  border-radius:21px;
  padding:23px;
  min-width:0;
}

.hero{
  background:
    radial-gradient(
      ellipse at 95% 10%,
      #1c5f535e,
      transparent 65%
    ),
    linear-gradient(
      120deg,
      #13273a,
      #0e1d2b
    );

  border-color:#274548;
  border-radius:23px;
}

.primary{
  background:var(--mint);
  color:#08251e;
  font-weight:700;
  border-radius:12px;
  padding:14px 20px;
  font-size:15px;
}

.primary:hover{
  background:#83f4dc;
  box-shadow:0 6px 24px #63e6c91a;
}

.secondary{
  background:#192a3f;
  border:1px solid #2b405a;
  border-radius:12px;
  font-size:14px;
}

.secondary:hover{
  background:#243951;
}

.danger{
  border-radius:12px;
}

input,
select,
textarea{
  border-color:#2a3e55;
  background:#0a1421;
  border-radius:12px;
}

input:focus,
select:focus,
textarea:focus{
  border-color:var(--mint);
  outline:2px solid #63e6c936;
}

dialog{
  background:#101c2c;
  border:1px solid #2a3c51;
  border-radius:24px;
}

dialog::backdrop{
  background:#02060dc9;
  backdrop-filter:blur(9px);
}

.eyebrow{
  color:var(--mint);
  letter-spacing:2px;
  font-size:10px;
  font-weight:750;
}

.peak-icon{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  flex-shrink:0;
}

.peak-icon svg{
  width:21px;
  height:21px;
}

.peak-logo{
  display:flex;
  align-items:center;
  gap:10px;
  font-size:21px;
  font-weight:900;
  letter-spacing:1.1px;
  white-space:nowrap;
}

.peak-logo svg{
  width:36px;
  height:36px;
  flex-shrink:0;
}

.peak-logo b{
  color:var(--mint);
}

/* MENU LATÉRAL */

aside.peak-sidebar{
  background:#0a1320;
  border-right:1px solid #1d2b3e;
  padding:25px 16px 20px;
  gap:0;
  z-index:10;
}

.peak-sidebar .peak-logo{
  margin:0 7px 30px;
}

.peak-sidebar nav{
  display:flex;
  flex-direction:column;
  gap:5px;
}

.nav-category{
  color:#71839c;
  font-size:10px;
  font-weight:700;
  letter-spacing:1.5px;
  text-transform:uppercase;
  margin:19px 13px 9px;
}

.peak-sidebar nav button{
  display:flex;
  align-items:center;
  gap:12px;
  padding:13px 14px;
  min-height:47px;
  color:#9bacc1;
  border-radius:12px;
  font-size:14px;
  font-weight:550;
  border:1px solid transparent;
}

.peak-sidebar nav button:hover{
  color:var(--text);
  background:#142438;
}

.peak-sidebar nav button.active{
  background:#12342f;
  color:var(--mint);
  border-color:#1d4b41;
}

.peak-sidebar nav span{
  width:auto;
}

.account-area{
  margin-top:auto;
  padding-top:28px;
}

.account-button{
  display:flex;
  align-items:center;
  gap:12px;
  background:#101e30;
  width:100%;
  border:1px solid var(--line);
  border-radius:15px;
  padding:12px;
  color:var(--text);
  text-align:left;
  overflow:hidden;
}

.account-button div:last-child{
  min-width:0;
}

.account-name{
  display:block;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}

.avatar{
  width:38px;
  height:38px;
  border-radius:50%;
  display:grid;
  place-items:center;
  background:#1b443d;
  color:var(--mint);
  font-size:16px;
  font-weight:750;
  flex-shrink:0;
}

.version-label{
  margin-top:16px;
  color:#71839c;
  text-align:center;
  font-size:10px;
  letter-spacing:1px;
}

/* TABLEAU DE BORD */

.dashboard-header{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:20px;
  flex-wrap:wrap;
  padding:3px 0 10px;
}

.dashboard-header h1{
  margin:9px 0;
}

.dashboard-date{
  color:var(--mint);
  text-transform:uppercase;
  font-size:11px;
  letter-spacing:1.6px;
  font-weight:700;
}

.dashboard-header p{
  font-size:15px;
}

.dashboard-actions{
  display:flex;
  gap:9px;
  flex-wrap:wrap;
}

.peak-grid{
  display:grid;
  grid-template-columns:
    minmax(0,1.25fr) minmax(0,1fr);
  gap:18px;
  min-width:0;
}

.peak-profile{
  position:relative;
  overflow:hidden;
  display:flex;
  flex-direction:column;
  gap:17px;
  background:
    radial-gradient(
      ellipse at 100% 0%,
      #1c665343,
      transparent 75%
    ),
    linear-gradient(135deg,#132a36,#101d2c);
}

.peak-profile > *:not(.mountain){
  position:relative;
  z-index:1;
}

.peak-profile .mountain{
  position:absolute;
  right:-38px;
  bottom:-28px;
  width:72%;
  opacity:.25;
  pointer-events:none;
}

.peak-profile h2{
  font-size:26px;
  letter-spacing:-.8px;
}

.peak-profile .profile-title{
  font-size:26px;
  font-weight:750;
  letter-spacing:-.8px;
  overflow-wrap:anywhere;
}

.profile-tags{
  display:flex;
  flex-wrap:wrap;
  gap:7px;
}

.tag{
  padding:7px 10px;
}

.status-pill{
  font-size:11px;
  font-weight:600;
  border:1px solid #2f554f;
  color:#86e9d3;
  padding:7px 10px;
  border-radius:25px;
  background:#143b354f;
}

.peak-link{
  display:inline-flex;
  align-items:center;
  gap:8px;
  background:transparent;
  color:var(--mint);
  border:0;
  padding:5px 0;
  font-weight:650;
  font-size:14px;
  width:fit-content;
  text-align:left;
}

.peak-link:hover{
  color:white;
}

.peak-bottom{
  margin-top:auto;
}

.recovery-preview{
  display:flex;
  flex-direction:column;
  gap:15px;
}

.recovery-line{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:8px;
  border-bottom:1px solid var(--line);
  padding-bottom:12px;
}

.recovery-line span{
  color:var(--muted);
  font-size:14px;
}

.recovery-line strong{
  font-size:19px;
  font-weight:650;
}

.report-empty{
  color:var(--muted);
  font-size:13px;
}

.period-selector{
  display:flex;
  gap:4px;
  background:#0c1624;
  padding:4px;
  border:1px solid var(--line);
  border-radius:12px;
  flex-wrap:wrap;
}

.period-selector button{
  border:0;
  color:var(--muted);
  border-radius:8px;
  background:transparent;
  padding:9px 13px;
  font-size:13px;
  font-weight:650;
}

.period-selector button.chosen{
  color:var(--mint);
  background:#173d38;
}

/* STATISTIQUES */

.metrics{
  gap:14px;
}

.metric{
  padding:20px;
  background:
    linear-gradient(
      145deg,
      #132133,
      #0f1b2b
    );
  border-radius:18px;
  border:1px solid var(--line);
  min-width:0;
  transition:transform .2s,border-color .2s;
}

.metric:hover{
  transform:translateY(-2px);
  border-color:#38506c;
}

.metric b{
  font-size:clamp(24px,3.2vw,35px);
  letter-spacing:-1.3px;
  margin:15px 0 3px;
  overflow-wrap:anywhere;
}

.metric small{
  font-size:13px;
}

.metric .unit{
  font-size:14px;
  font-weight:500;
}

.metric-heading{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:5px;
}

.metric-heading .peak-icon{
  opacity:.8;
}

.metric-heading .peak-icon svg{
  width:18px;
  height:18px;
}

.metric-caption{
  font-size:12px;
  color:#8296b0;
  margin-top:9px;
  line-height:1.5;
}

/* GRAPHIQUES */

.chart{
  height:225px;
  padding-top:22px;
}

.chart .bar{
  background:linear-gradient(
    180deg,
    #76efd4,
    #238e81
  );

  border-radius:7px 7px 3px 3px;
  transition:.25s;
}

.chart .bar:hover,
.chart .bar:focus{
  background:var(--blue);
}

.peak-distribution{
  display:flex;
  align-items:center;
  justify-content:space-around;
  gap:25px;
  flex-wrap:wrap;
}

.peak-donut{
  position:relative;
  width:154px;
  height:154px;
  border-radius:50%;
  display:grid;
  place-items:center;
  flex-shrink:0;
}

.peak-donut-center{
  width:120px;
  height:120px;
  border-radius:50%;
  background:#101c2c;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:3px;
}

.peak-donut-center b{
  font-size:27px;
  letter-spacing:-1px;
}

.peak-legend{
  display:grid;
  gap:14px;
  min-width:145px;
  flex:1;
}

.legend-line{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  font-size:13px;
  color:var(--muted);
}

.legend-line b{
  color:var(--text);
  font-weight:650;
}

.legend-name{
  display:flex;
  align-items:center;
  gap:8px;
}

.legend-dot{
  width:9px;
  height:9px;
  border-radius:50%;
  display:inline-block;
  flex-shrink:0;
}

.insight-card{
  display:flex;
  flex-direction:column;
  gap:16px;
  overflow:hidden;
  position:relative;
  background:
    radial-gradient(
      ellipse at 100% 0%,
      #37316750,
      transparent 80%
    ),
    #111b2c;
}

.insight-heading{
  display:flex;
  align-items:center;
  gap:9px;
  color:var(--purple);
  font-size:11px;
  font-weight:750;
  letter-spacing:1.7px;
}

.insight-card h2{
  font-size:22px;
}

.insight-card .peak-link{
  color:var(--purple);
}

.session:first-child{
  border-top:0;
  padding-top:0;
}

.session{
  gap:15px;
}

.notice{
  border-radius:15px;
}

.mobile-menu{
  display:none;
}

.mobile-logo{
  display:none;
}

.menu-dialog{
  display:grid;
  gap:10px;
}

.menu-dialog button{
  display:flex;
  align-items:center;
  gap:13px;
  text-align:left;
}

/* TABLETTES */

@media(max-width:1150px){

  .layout{
    grid-template-columns:200px minmax(0,1fr);
  }

  main{
    padding:26px 24px 50px;
  }

  aside.peak-sidebar{
    padding:22px 12px;
  }

  .peak-sidebar nav button{
    font-size:14px;
    padding:12px 10px;
  }

  .card{
    padding:20px;
  }

  .metric{
    padding:16px;
  }

  .peak-grid{
    grid-template-columns:
      minmax(0,1fr) minmax(0,1fr);
    gap:15px;
  }
}

@media(max-width:1000px){

  .metrics{
    grid-template-columns:
      repeat(2,minmax(0,1fr));
  }

  .peak-grid{
    grid-template-columns:1fr;
  }
}

/* SMARTPHONES */

@media(max-width:800px){

  .layout{
    display:block;
  }

  aside.peak-sidebar{
    display:none;
  }

  main{
    padding:18px 16px;
    padding-bottom:
      calc(110px + env(safe-area-inset-bottom));
  }

  .mobile-logo{
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:12px;
    padding:
      calc(12px + env(safe-area-inset-top))
      17px 12px;
    background:#0a1421ee;
    backdrop-filter:blur(18px);
    border-bottom:1px solid var(--line);
  }

  .mobile-logo .peak-logo{
    font-size:19px;
  }

  .mobile-logo .avatar{
    border:1px solid #2d574e;
  }

  .mobile-menu{
    position:fixed;
    bottom:0;
    left:0;
    right:0;
    display:grid;
    grid-template-columns:
      repeat(5,minmax(0,1fr));
    gap:3px;
    z-index:20;
    padding:8px 8px;
    padding-bottom:
      calc(9px + env(safe-area-inset-bottom));
    background:#0b1523f5;
    border-top:1px solid var(--line);
    backdrop-filter:blur(20px);
  }

  .mobile-menu button{
    background:none;
    border:0;
    padding:7px 2px;
    color:var(--muted);
    font-size:10px;
    font-weight:600;
    display:flex;
    flex-direction:column;
    justify-content:center;
    align-items:center;
    gap:5px;
    border-radius:12px;
    min-width:0;
  }

  .mobile-menu button.active{
    color:var(--mint);
    background:#15352f;
  }

  .mobile-menu .add-mobile{
    background:var(--mint);
    color:#0c2620;
    border-radius:15px;
  }

  .mobile-menu .peak-icon svg{
    width:23px;
    height:23px;
  }

  .dashboard-header{
    gap:15px;
    padding-bottom:0;
  }

  .dashboard-actions{
    width:100%;
  }

  .dashboard-actions button{
    flex:1;
    padding:13px 10px;
  }

  .card{
    padding:17px;
    border-radius:18px;
  }

  .stack{
    gap:15px;
  }

  .metrics{
    gap:10px;
  }

  .metric{
    padding:15px;
    border-radius:16px;
  }

  .metric b{
    font-size:27px;
  }

  .metric small{
    font-size:12px;
  }

  .peak-grid{
    grid-template-columns:1fr;
    gap:15px;
  }

  .peak-profile{
    gap:14px;
  }

  .peak-profile .profile-title{
    font-size:24px;
  }

  .grid{
    grid-template-columns:1fr;
  }

  .chart{
    gap:5px;
  }

  .column{
    font-size:10px;
  }

  .column span{
    text-align:center;
    overflow-wrap:anywhere;
  }

  .period-selector button{
    padding:8px 11px;
  }

  #toast{
    bottom:calc(95px + env(safe-area-inset-bottom));
  }
}

@media(max-width:380px){

  .metric-heading .peak-icon{
    display:none;
  }

  .dashboard-actions{
    flex-direction:column;
  }

  .primary,
  .secondary{
    font-size:13px;
  }

  .metric b{
    font-size:23px;
  }
}

@media(prefers-reduced-motion:reduce){

  *{
    transition:none!important;
    animation:none!important;
  }
}

`;

document.head.appendChild(style);

/* ────────────────────────────────────────
   ICÔNES VECTORIELLES
──────────────────────────────────────── */

const paths = {

  home:
    `<path d="M3 10L12 3L21 10V21H15V14H9V21H3Z"/>`,

  journal:
    `<rect x="5" y="3" width="16" height="18" rx="3"/>
     <path d="M3 7H7M3 12H7M3 17H7M11 8H17M11 12H17M11 16H15"/>`,

  chart:
    `<path d="M3 3V21H21"/>
     <path d="M6 15L11 10L15 13L21 6"/>
     <path d="M16 6H21V11"/>`,

  lab:
    `<path d="M9 3H15M10 3V9L4 19Q3 21 6 21H18Q21 21 20 19L14 9V3"/>
     <path d="M7 15H17"/>`,

  heart:
    `<path d="M20.8 4.6C18.5 2.3 14.7 2.5 12 5.4C9.3 2.5 5.5 2.3 3.2 4.6C.5 7.3 1.5 11.6 4.2 14.3L12 21L19.8 14.3C22.5 11.6 23.5 7.3 20.8 4.6Z"/>
     <path d="M5 11H9L11 8L13 14L15 11H19"/>`,

  insights:
    `<path d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z"/>`,

  user:
    `<circle cx="12" cy="8" r="4"/>
     <path d="M4 21V19A6 6 0 0 1 10 13H14A6 6 0 0 1 20 19V21"/>`,

  plus:
    `<path d="M12 5V19M5 12H19"/>`,

  more:
    `<circle cx="5" cy="12" r="1.3"/>
     <circle cx="12" cy="12" r="1.3"/>
     <circle cx="19" cy="12" r="1.3"/>`,

  distance:
    `<circle cx="5" cy="6" r="2"/>
     <circle cx="19" cy="18" r="2"/>
     <path d="M7 6H16A3 3 0 0 1 16 12H8A3 3 0 0 0 8 18H17"/>`,

  time:
    `<circle cx="12" cy="12" r="9"/>
     <path d="M12 6V12L16 15"/>`,

  mountain:
    `<path d="M2 20L9 6L13 13L16 8L22 20Z"/>
     <path d="M7 10L9 12L11 10"/>`,

  load:
    `<path d="M2 12H7L10 4L14 20L17 12H22"/>`,

  arrow:
    `<path d="M5 12H19M13 6L19 12L13 18"/>`,

  zap:
    `<path d="M13 2L3 14H11L10 22L21 10H13L14 2Z"/>`

};

function icon(name){

  return `
    <span class="peak-icon" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round">
        ${paths[name] || paths.more}
      </svg>
    </span>
  `;

}

/* ────────────────────────────────────────
   LOGO PEAKLAB
──────────────────────────────────────── */

logo = function(){

  return `
    <div class="peak-logo">

      <svg
        viewBox="0 0 48 42"
        fill="none"
        aria-hidden="true">

        <path
          d="M2 36L16 10L22 21L31 4L46 36H33L30 30H36L31 18L22 35L16 23L9 36Z"
          fill="#63e6c9"/>

        <path
          d="M19 36L23 29L27 36Z"
          fill="#63e6c9"
          opacity=".55"/>

      </svg>

      <div>PEAKLAB<b>.</b></div>

    </div>
  `;

};

/* ────────────────────────────────────────
   NAVIGATION
──────────────────────────────────────── */

const groups = [

  {
    title:"Mon espace",
    links:[
      ["Accueil","Tableau de bord","home"],
      ["Séances","Journal","journal"]
    ]
  },

  {
    title:"Performance",
    links:[
      ["Profil","Mon profil","user"],
      ["Progression","Progression","chart"],
      ["Récupération","Récupération","heart"]
    ]
  },

  {
    title:"Exploration",
    links:[
      ["Laboratoire","Laboratoire","lab"],
      ["Exercises","Exercises","zap"],
      ["Insights","Peak Insights","insights"]
    ]
  }

];

function navButton(p,label,i){

  return `
    <button
      class="${page===p?"active":""}"
      ${page===p?'aria-current="page"':""}
      onclick="go('${p}')">

      ${icon(i)}
      ${label}

    </button>
  `;

}

function sidebar(){

  const p = db.profile;

  return `
    <aside class="peak-sidebar">

      ${logo()}

      <nav aria-label="Navigation principale">

        ${groups.map(group=>`

          <div class="nav-category">
            ${group.title}
          </div>

          ${group.links.map(
            item=>navButton(...item)
          ).join("")}

        `).join("")}

      </nav>

      <div class="account-area">

        <button
          class="account-button"
          onclick="go('Profil')">

          <div class="avatar">
            ${esc(p.name.charAt(0).toUpperCase())}
          </div>

          <div>
            <strong class="account-name">
              ${esc(p.name)}
            </strong>

            <small>Mon espace</small>
          </div>

        </button>

        <div class="version-label">
          PEAKLAB · SIGNATURE 0.2
        </div>

      </div>

    </aside>
  `;

}

function mobileNavigation(){

  return `
    <div
      class="mobile-menu"
      role="navigation"
      aria-label="Navigation mobile">

      ${navButton("Accueil","Accueil","home")}

      ${navButton("Séances","Journal","journal")}

      <button
        class="add-mobile"
        onclick="workout()"
        aria-label="Ajouter une séance">

        ${icon("plus")}
        Ajouter

      </button>

      ${navButton(
        "Progression",
        "Progrès",
        "chart"
      )}

      <button
        class="${
          !["Accueil","Séances","Progression"]
          .includes(page)?"active":""
        }"
        onclick="peakMore()">

        ${icon("more")}
        Plus

      </button>

    </div>
  `;

}

window.peakMore = function(){

  openDialog(`

    <div class="stack">

      <div class="row">

        <h2>Explorer PEAKLAB</h2>

        <button
          class="secondary"
          onclick="document.getElementById('modal').close()">

          Fermer

        </button>

      </div>

      <div class="menu-dialog">

        ${groups.flatMap(g=>g.links)
          .map(([p,label,i])=>`

            <button
              class="secondary"
              onclick="document.getElementById('modal').close();go('${p}')">

              ${icon(i)}
              ${label}

            </button>

          `).join("")}

      </div>

      <small>
        PEAKLAB · Signature 0.2
      </small>

    </div>

  `);

};

/* ────────────────────────────────────────
   CARTES STATISTIQUES
──────────────────────────────────────── */

function signatureMetric(
  title,
  value,
  unit,
  color,
  symbol,
  caption
){

  return `

    <div class="metric">

      <div class="metric-heading">

        <small>${title}</small>

        <span style="color:${color}">
          ${icon(symbol)}
        </span>

      </div>

      <b style="color:${color}">

        ${value}

        <span class="unit">
          ${unit}
        </span>

      </b>

      <div class="metric-caption">
        ${caption}
      </div>

    </div>

  `;

}

function signatureMetrics(list){

  const km = sum(list,s=>s.km);
  const seconds = sum(list,s=>s.seconds);
  const up = sum(list,s=>s.up);
  const charge = sum(list,load);

  return `

    <div class="metrics">

      ${signatureMetric(
        "Distance",
        num(km,2),
        "km",
        "var(--mint)",
        "distance",
        "Distance enregistrée"
      )}

      ${signatureMetric(
        "Durée",
        num(seconds/60),
        "min",
        "var(--blue)",
        "time",
        list.length===1
          ?"1 séance"
          :list.length+" séances"
      )}

      ${signatureMetric(
        "Dénivelé +",
        num(up),
        "m",
        "var(--orange)",
        "mountain",
        "Dénivelé renseigné"
      )}

      ${signatureMetric(
        "Charge interne",
        list.length?num(charge):"—",
        list.length?"UA":"",
        "var(--purple)",
        "load",
        "Méthode session-RPE"
      )}

    </div>

  `;

}

/* ────────────────────────────────────────
   PROFIL ATHLÈTE
──────────────────────────────────────── */

function athletePreview(){

  const p = db.profile;
  const count = db.sessions.length;

  return `

    <section class="card peak-profile">

      ${mountain()}

      <div class="row">

        <div class="eyebrow">
          Athlete Profile
        </div>

        <div class="status-pill">
          ${count?"En construction":"À découvrir"}
        </div>

      </div>

      <div>

        <div class="profile-title">
          ${esc(p.name)}
        </div>

        <p style="margin-top:6px">
          ${esc(p.goal)}
        </p>

      </div>

      <div class="profile-tags">
        ${p.sports.map(tag).join("")}
      </div>

      <p>

        ${count===0
          ?"Enregistre ta première séance pour commencer à documenter ton activité sportive."
          :count===1
            ?"Une première séance enregistrée. Ton journal commence à prendre forme."
            :count+" séances enregistrées dans ton journal sportif."
        }

      </p>

      <div class="peak-bottom">

        <button
          class="peak-link"
          onclick="go('Profil')">

          Explorer mon profil
          ${icon("arrow")}

        </button>

      </div>

    </section>

  `;

}

/* ────────────────────────────────────────
   RÉCUPÉRATION
──────────────────────────────────────── */

function recoveryPreview(){

  const w = db.wellness.find(
    item=>item.date===today()
  );

  return `

    <section class="card recovery-preview">

      <div class="row">

        <h2>Récupération</h2>

        <span style="color:var(--mint)">
          ${icon("heart")}
        </span>

      </div>

      <div class="recovery-line">

        <span>Sommeil</span>

        <strong>
          ${w?num(w.sleep)+" h":"—"}
        </strong>

      </div>

      <div class="recovery-line">

        <span>Qualité du sommeil</span>

        <strong>
          ${w?w.quality+"/10":"—"}
        </strong>

      </div>

      <div class="recovery-line">

        <span>Fatigue ressentie</span>

        <strong>
          ${w?w.fatigue+"/10":"—"}
        </strong>

      </div>

      <div class="report-empty">

        ${w
          ?"Bilan du jour enregistré."
          :"Comment te sens-tu aujourd'hui ?"
        }

      </div>

      <div class="peak-bottom">

        <button
          class="secondary full"
          onclick="checkin()">

          ${w
            ?"Modifier mon bilan"
            :"Ajouter mon bilan"
          }

        </button>

      </div>

    </section>

  `;

}

/* ────────────────────────────────────────
   RÉPARTITION CIRCULAIRE
──────────────────────────────────────── */

function signatureDistribution(list){

  const total = sum(list,s=>s.seconds);

  const parts = sportNames.map(s=>{

    const time = sum(
      list.filter(x=>x.sport===s),
      x=>x.seconds
    );

    return {
      name:s,
      color:sports[s].color,
      time,
      pct:total?time/total*100:0
    };

  });

  let position = 0;

  const slices = parts
    .filter(p=>p.time>0)
    .map(p=>{

      const start = position;
      position += p.pct;

      return `
        ${p.color}
        ${start}%
        ${position}%
      `;

    });

  const background = total
    ?"conic-gradient("+slices.join(",")+")"
    :"#25354b";

  return `

    <section class="card stack">

      <div>

        <h2>Répartition sportive</h2>

        <p style="margin-top:6px;font-size:13px">
          Temps consacré à chaque discipline
        </p>

      </div>

      <div class="peak-distribution">

        <div
          class="peak-donut"
          aria-hidden="true"
          style="background:${background}">

          <div class="peak-donut-center">

            <b>${list.length}</b>

            <small>
              ${list.length===1?"séance":"séances"}
            </small>

          </div>

        </div>

        <div class="peak-legend">

          ${parts.map(p=>`

            <div class="legend-line">

              <span class="legend-name">

                <i
                  class="legend-dot"
                  style="background:${p.color}">
                </i>

                ${esc(p.name)}

              </span>

              <b>
                ${total?num(p.pct)+" %":"—"}
              </b>

            </div>

          `).join("")}

        </div>

      </div>

      <button
        class="peak-link"
        onclick="peakOpenProgress()">

        Voir ma progression
        ${icon("arrow")}

      </button>

    </section>

  `;

}

window.peakOpenProgress = function(){

  period = dashboardPeriod;
  go("Progression");

};

/* ────────────────────────────────────────
   APERÇU PEAK INSIGHTS
──────────────────────────────────────── */

function signatureInsight(list){

  const previous = selected(
    dashboardPeriod,
    dashboardPeriod
  );

  const currentTime = sum(
    list,s=>s.seconds
  );

  const previousTime = sum(
    previous,s=>s.seconds
  );

  let title = "";
  let text = "";

  if(!list.length){

    title = "Ton journal t'attend.";

    text =
      "Aucune séance enregistrée sur cette période. "+
      "Ajoute tes entraînements pour commencer "+
      "à observer tes habitudes.";

  }else if(previousTime>0){

    const diff =
      (currentTime-previousTime)
      /previousTime*100;

    title = "Ton volume évolue.";

    text =
      "Ton temps d'entraînement enregistré a varié de "+
      (diff>0?"+":"")+
      num(diff)+" % par rapport à la période précédente. "+
      "Une variation de volume ne signifie pas "+
      "nécessairement une évolution de tes capacités.";

  }else if(list.length===1){

    title = "Un premier repère.";

    text =
      "Une séance de "+
      duration(currentTime)+
      " est enregistrée sur cette période. "+
      "Il faudra davantage de données comparables "+
      "pour observer une tendance.";

  }else{

    const dominant = sportNames
      .map(name=>({

        name,

        seconds:sum(
          list.filter(s=>s.sport===name),
          s=>s.seconds
        )

      }))
      .sort((a,b)=>b.seconds-a.seconds)[0];

    title = "Ton activité en perspective.";

    text =
      dominant.name+
      " représente "+
      num(dominant.seconds/currentTime*100)+
      " % de ton temps d'entraînement enregistré. "+
      "Cette répartition décrit ta pratique, "+
      "pas encore ton niveau sportif.";

  }

  return `

    <section class="card insight-card">

      <div class="insight-heading">

        ${icon("insights")}

        PEAK INSIGHTS

      </div>

      <h2>${esc(title)}</h2>

      <p>${esc(text)}</p>

      <small>

        Analyse locale ·
        ${dashboardPeriod} derniers jours

      </small>

      <div class="peak-bottom">

        <button
          class="peak-link"
          onclick="go('Insights')">

          Voir mon bilan sur 7 jours
          ${icon("arrow")}

        </button>

      </div>

    </section>

  `;

}

/* ────────────────────────────────────────
   PÉRIODES D'ANALYSE
──────────────────────────────────────── */

window.peakPeriod = function(days){

  if(![7,28,90,180].includes(days)){
    return;
  }

  dashboardPeriod = days;

  render();

};

function periodSelector(){

  return `

    <div class="period-selector">

      ${[7,28,90,180].map(n=>`

        <button
          class="${dashboardPeriod===n?"chosen":""}"
          aria-pressed="${dashboardPeriod===n}"
          onclick="peakPeriod(${n})">

          ${n} j

        </button>

      `).join("")}

    </div>

  `;

}

/* ────────────────────────────────────────
   NOUVEL ACCUEIL
──────────────────────────────────────── */

dashboard = function(){

  const list = selected(dashboardPeriod);

  const currentDate =
    new Date().toLocaleDateString(
      "fr-FR",
      {
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
      }
    );

  const firstName = db.profile.name;

  return `

    <header class="dashboard-header">

      <div>

        <div class="dashboard-date">
          ${esc(currentDate)}
        </div>

        <h1>
          Bonjour, ${esc(firstName)}.
        </h1>

        <p>
          Voici ton aperçu sportif.
        </p>

      </div>

      <div class="dashboard-actions">

        <button
          class="primary"
          onclick="workout()">

          ＋ Nouvelle séance

        </button>

      </div>

    </header>

    <div class="peak-grid">

      ${athletePreview()}

      ${recoveryPreview()}

    </div>

    <div class="row">

      <div>

        <h2>Mon activité</h2>

        <p style="font-size:13px;margin-top:5px">

          ${niceDate(before(dashboardPeriod-1))}
          —
          ${niceDate(today())}

        </p>

      </div>

      ${periodSelector()}

    </div>

    ${signatureMetrics(list)}

    ${graph(list,dashboardPeriod)}

    <div class="peak-grid">

      ${signatureDistribution(list)}

      ${signatureInsight(list)}

    </div>

    <section class="card">

      <div
        class="row"
        style="margin-bottom:16px">

        <h2>Dernières activités</h2>

        <button
          class="peak-link"
          onclick="go('Séances')">

          Tout voir
          ${icon("arrow")}

        </button>

      </div>

      ${
        sorted(db.sessions)
          .slice(0,4)
          .map(sessionRow)
          .join("")

        ||

        `<div class="empty">

          <h3>
            Ton histoire commence ici.
          </h3>

          <p style="margin:10px 0 18px">

            Enregistre ta première activité
            pour construire ton journal sportif.

          </p>

          <button
            class="primary"
            onclick="workout()">

            Ajouter une séance

          </button>

        </div>`
      }

    </section>

    <section class="card">

      <div class="row">

        <div>

          <div class="eyebrow">
            Science de l'entraînement
          </div>

          <h2 style="margin:10px 0">

            Comprendre tes données.

          </h2>

          <p>

            Découvre les méthodes de calcul,
            leurs références et leurs limites.

          </p>

        </div>

        <button
          class="secondary"
          onclick="go('Laboratoire')">

          Explorer le laboratoire

        </button>

      </div>

    </section>

  `;

};

/* ────────────────────────────────────────
   MODERNISATION DU JOURNAL
──────────────────────────────────────── */

historyView = function(){

  const all = filter==="Tous"
    ?db.sessions
    :db.sessions.filter(s=>s.sport===filter);

  return `

    <div class="row">

      <div>

        <div class="eyebrow">
          Training Log
        </div>

        <h1 style="margin:9px 0">
          Mon journal
        </h1>

        <p>

          ${all.length}
          ${all.length===1
            ?"activité enregistrée"
            :"activités enregistrées"
          }

        </p>

      </div>

      <button
        class="primary"
        onclick="workout()">

        ＋ Nouvelle séance

      </button>

    </div>

    <div class="row">

      <h2>Historique</h2>

      <select
        class="compact"
        aria-label="Filtrer les disciplines"
        onchange="filter=this.value;render()">

        ${options(
          ["Tous",...sportNames],
          filter
        )}

      </select>

    </div>

    <div class="card">

      ${
        sorted(all)
          .map(sessionRow)
          .join("")

        ||

        `<div class="empty">

          <h3>
            Aucune activité.
          </h3>

          <p style="margin:10px 0 18px">

            Aucune séance ne correspond
            à cette sélection.

          </p>

          <button
            class="secondary"
            onclick="workout()">

            Ajouter une séance

          </button>

        </div>`
      }

    </div>

  `;

};

/* ────────────────────────────────────────
   ACTUALISATION DE LA VERSION
──────────────────────────────────────── */

const oldProfile = profile;

profile = function(){

  return oldProfile().replace(
    "Édition personnelle · Version 0.1",
    "PEAKLAB Signature · Version 0.2"
  );

};

/* ────────────────────────────────────────
   AFFICHAGE PRINCIPAL
──────────────────────────────────────── */

render = function(){

  if(!db.profile){

    onboarding();
    return;

  }

  const p = db.profile;

  $("app").innerHTML = `

    <div class="layout">

      ${sidebar()}

      <div class="mobile-logo">

        ${logo()}

        <button
          class="avatar"
          onclick="go('Profil')"
          aria-label="Mon profil">

          ${esc(p.name.charAt(0).toUpperCase())}

        </button>

      </div>

      <main>

        <div
          id="content"
          class="stack">
        </div>

      </main>

      ${mobileNavigation()}

    </div>

  `;

  const views = {

    "Accueil":dashboard,

    "Séances":historyView,

    "Progression":progressView,

    "Laboratoire":lab,

    "Exercises":window.exercisesListView||dashboard,

    "Récupération":recovery,

    "Insights":insights,

    "Profil":profile

  };

  $("content").innerHTML =
    (views[page] || dashboard)();

};

/* ────────────────────────────────────────
   DÉMARRAGE
──────────────────────────────────────── */

if(
  db.profile ||
  document.querySelector("#app .welcomeBox")
){

  render();

}

})();
