(() => {
"use strict";

/* =====================================================
   PEAKLAB 0.3.2
   ATHLETE DNA — CAPACITÉS PHYSIQUES
   ===================================================== */

if (
  typeof profile !== "function" ||
  typeof window.peakAthleteTab !== "function"
) {
  console.warn("PEAKLAB : athlete.js doit être chargé avant abilities.js");
  return;
}

const qualities = [
  {
    id: "aerobic",
    name: "Endurance aérobie",
    short: "Endurance",
    color: "#63e6c9",
    intro:
      "Ta capacité à maintenir un effort prolongé en mobilisant principalement les mécanismes énergétiques aérobies.",
    science:
      "Elle dépend notamment de la capacité à transporter et utiliser l’oxygène, de l’économie de mouvement et de l’intensité que tu peux maintenir dans le temps.",
    limit:
      "Une performance de course dépend aussi du terrain, de la météo, de la motivation et de la gestion de l’allure.",
    tests: [
      {
        id: "cooper12",
        name: "Cooper · 12 minutes",
        unit: "m",
        min: 1,
        max: 10000,
        step: 1,
        direction: 1,
        equipment: "Piste mesurée et chronomètre.",
        protocol: [
          "Utiliser un parcours plat dont la distance est connue.",
          "Effectuer un échauffement progressif adapté.",
          "Mesurer la distance parcourue en 12 minutes.",
          "Enregistrer la distance totale en mètres."
        ],
        meaning:
          "La distance parcourue renseigne sur la performance d’endurance en course sur cette durée.",
        warning:
          "Test intense. Il nécessite une préparation adaptée et un encadrement approprié, notamment chez les mineurs.",
        source:
          "Cooper KH. A Means of Assessing Maximal Oxygen Intake. JAMA, 1968;203(3):201–204. Étude originale chez des hommes adultes : aucune norme adolescente n’est appliquée ici."
      },
      {
        id: "run6",
        name: "Course · 6 minutes",
        unit: "m",
        min: 1,
        max: 5000,
        step: 1,
        direction: 1,
        equipment: "Piste mesurée et chronomètre.",
        protocol: [
          "Choisir un parcours plat et mesuré.",
          "Réaliser un échauffement progressif adapté.",
          "Mesurer la distance parcourue en 6 minutes.",
          "Noter la distance totale en mètres."
        ],
        meaning:
          "La vitesse moyenne sur 6 minutes est calculée à partir de la distance. Elle ne constitue pas automatiquement une mesure de VMA.",
        warning:
          "Un effort maximal nécessite un encadrement adapté à ton âge, à ton expérience et à ton état de santé.",
        source:
          "Calcul cinématique : vitesse moyenne = distance en kilomètres ÷ durée en heures. Aucun modèle de prédiction physiologique n’est appliqué."
      }
    ]
  },

  {
    id: "strength",
    name: "Force relative",
    short: "Force",
    color: "#b59bff",
    intro:
      "Ta capacité à produire de la force relativement à ta masse corporelle.",
    science:
      "La force dépend notamment des adaptations du système nerveux, de la masse musculaire, de la technique et des caractéristiques mécaniques du mouvement.",
    limit:
      "Un seul exercice ne représente pas la force de tout le corps. Les comparaisons dépendent du mouvement et de la méthode de normalisation.",
    tests: [
      {
        id: "griprelative",
        name: "Préhension relative",
        unit: "kgf/kg",
        min: 0.001,
        max: 5,
        step: 0.001,
        direction: 1,
        equipment: "Dynamomètre de préhension et balance.",
        protocol: [
          "Utiliser un dynamomètre adapté et correctement réglé.",
          "Conserver la même main, la même posture et le même appareil.",
          "Relever la force de préhension en kilogrammes-force.",
          "Diviser cette valeur par la masse corporelle en kilogrammes.",
          "Enregistrer le rapport obtenu et préciser la main dans les notes."
        ],
        meaning:
          "Ce rapport décrit la force de préhension rapportée à la masse corporelle, pas la force globale.",
        warning:
          "Ne pas réaliser le test en présence de douleur à la main, au poignet ou au coude.",
        source:
          "Roberts HC et al. A review of the measurement of grip strength in clinical and epidemiological studies. Age and Ageing, 2011;40:423–429. Le rapport utilisé ici est un indicateur descriptif personnel."
      }
    ]
  },

  {
    id: "muscular",
    name: "Endurance musculaire",
    short: "End. musc.",
    color: "#ffa36c",
    intro:
      "Ta capacité à répéter un mouvement ou maintenir une contraction musculaire dans le temps.",
    science:
      "Elle dépend des muscles sollicités, de la résistance utilisée, de la technique, de la cadence et de la capacité à maintenir la production de force.",
    limit:
      "Les résultats ne sont comparables que si la posture, l’amplitude et les conditions du test restent similaires.",
    tests: [
      {
        id: "pushups60",
        name: "Pompes · 60 secondes",
        unit: "rép.",
        min: 0,
        max: 200,
        step: 1,
        direction: 1,
        equipment: "Sol stable et chronomètre.",
        protocol: [
          "Adopter une position de pompe sur les pieds, corps aligné.",
          "Conserver les mains à la même largeur à chaque test.",
          "Descendre jusqu’à environ 90° de flexion du coude.",
          "Revenir bras tendus sans perdre l’alignement.",
          "Compter uniquement les répétitions valides en 60 secondes."
        ],
        meaning:
          "Ce test suit l’endurance musculaire de poussée du haut du corps.",
        warning:
          "Arrêter dès que la technique se dégrade ou en cas de douleur.",
        source:
          "Protocole de suivi personnel PEAKLAB. Il ne doit pas être confondu avec les tests à cadence imposée. Aucune norme externe appliquée."
      },
      {
        id: "plank",
        name: "Gainage ventral",
        unit: "s",
        min: 1,
        max: 86400,
        step: 1,
        direction: 1,
        equipment: "Tapis et chronomètre.",
        protocol: [
          "Se placer en appui sur les avant-bras et les pieds.",
          "Positionner les coudes sous les épaules.",
          "Maintenir l’alignement du tronc et du bassin.",
          "Respirer normalement.",
          "Arrêter le chronomètre dès que la position ne peut plus être maintenue."
        ],
        meaning:
          "Le temps de maintien renseigne sur l’endurance du tronc dans cette posture.",
        warning:
          "Ne pas bloquer la respiration ni prolonger le test en cas de douleur.",
        source:
          "Protocole descriptif de suivi personnel. Les variantes de planche ne sont pas directement interchangeables."
      }
    ]
  },

  {
    id: "speed",
    name: "Vitesse",
    short: "Vitesse",
    color: "#76aeff",
    intro:
      "Ta capacité à réaliser un déplacement dans un temps court.",
    science:
      "L’accélération et la vitesse maximale dépendent notamment de la force appliquée au sol, de la coordination et de la technique de course.",
    limit:
      "Un sprint sur 20 mètres renseigne surtout sur l’accélération, pas nécessairement sur la vitesse maximale.",
    tests: [
      {
        id: "sprint20",
        name: "Sprint · 20 mètres",
        unit: "s",
        min: 1,
        max: 120,
        step: 0.01,
        direction: -1,
        equipment: "Distance mesurée de 20 mètres et chronométrage.",
        protocol: [
          "Utiliser une surface plane, dégagée et adaptée à la course.",
          "Mesurer précisément la distance.",
          "Réaliser un échauffement progressif spécifique.",
          "Conserver un départ arrêté et la même méthode de chronométrage.",
          "Noter le temps en secondes et la méthode de mesure dans les notes."
        ],
        meaning:
          "Un temps plus court correspond à une meilleure performance sur cette distance dans des conditions comparables.",
        warning:
          "Prévoir un espace de décélération. Un sprint maximal nécessite une préparation et une supervision adaptées.",
        source:
          "Haugen T, Buchheit M. Sprint Running Performance Monitoring: Methodological and Practical Considerations. Sports Medicine, 2016;46:641–656. Le chronométrage manuel introduit une incertitude importante."
      }
    ]
  },

  {
    id: "power",
    name: "Puissance",
    short: "Puissance",
    color: "#f2ce78",
    intro:
      "Ta capacité à produire rapidement un effort mécanique important.",
    science:
      "La puissance mécanique correspond au travail réalisé par unité de temps. Dans certaines conditions, elle s’exprime comme le produit de la force et de la vitesse.",
    limit:
      "La distance d’un saut est un indicateur de performance explosive. Elle n’est pas une mesure directe de puissance en watts.",
    tests: [
      {
        id: "longjump",
        name: "Saut en longueur sans élan",
        unit: "cm",
        min: 1,
        max: 600,
        step: 1,
        direction: 1,
        equipment: "Mètre et surface stable avec réception sécurisée.",
        protocol: [
          "Se placer derrière une ligne, pieds parallèles.",
          "Effectuer une impulsion simultanée des deux pieds, sans course d’élan.",
          "Les bras peuvent accompagner le saut.",
          "Se réceptionner sur les deux pieds de manière stable.",
          "Mesurer jusqu’au talon le plus proche de la ligne de départ.",
          "Conserver le meilleur de deux essais valides dans les mêmes conditions."
        ],
        meaning:
          "La distance renseigne sur la performance explosive horizontale des membres inférieurs.",
        warning:
          "Utiliser une zone de réception non glissante et adaptée. Ne pas sauter en cas de douleur.",
        source:
          "Ruiz JR et al. Field-based fitness assessment in young people: the ALPHA health-related fitness test battery for children and adolescents. British Journal of Sports Medicine, 2011;45:518–524."
      }
    ]
  },

  {
    id: "mobility",
    name: "Mobilité",
    short: "Mobilité",
    color: "#63e6c9",
    intro:
      "Ta capacité à utiliser une amplitude de mouvement au niveau de tes articulations.",
    science:
      "La mobilité dépend notamment des structures articulaires, des propriétés des tissus, du contrôle musculaire et de la tolérance au mouvement.",
    limit:
      "La mobilité de la cheville ne représente pas celle des hanches, des épaules ou de l’ensemble du corps. Une amplitude plus grande n’est pas toujours préférable.",
    tests: [
      {
        id: "ankleright",
        name: "Genou au mur · droite",
        unit: "cm",
        min: 0,
        max: 50,
        step: 0.1,
        direction: 0,
        equipment: "Mur et mètre.",
        protocol: [
          "Placer le pied droit face au mur.",
          "Avancer le genou vers le mur dans l’axe du pied.",
          "Maintenir le talon au sol.",
          "Reculer progressivement le pied sans forcer.",
          "Mesurer la distance maximale entre le gros orteil et le mur permettant un contact du genou."
        ],
        meaning:
          "Cette distance décrit la dorsiflexion de la cheville droite en charge selon ce protocole.",
        warning:
          "Le mouvement doit rester confortable. Ne pas chercher à dépasser une douleur.",
        source:
          "Bennell KL et al. Intra-rater and inter-rater reliability of a weight-bearing lunge measure of ankle dorsiflexion. Australian Journal of Physiotherapy, 1998;44(3):175–180."
      },
      {
        id: "ankleleft",
        name: "Genou au mur · gauche",
        unit: "cm",
        min: 0,
        max: 50,
        step: 0.1,
        direction: 0,
        equipment: "Mur et mètre.",
        protocol: [
          "Placer le pied gauche face au mur.",
          "Avancer le genou vers le mur dans l’axe du pied.",
          "Maintenir le talon au sol.",
          "Reculer progressivement le pied sans forcer.",
          "Mesurer la distance maximale entre le gros orteil et le mur permettant un contact du genou."
        ],
        meaning:
          "Cette distance décrit la dorsiflexion de la cheville gauche en charge selon ce protocole.",
        warning:
          "Le mouvement doit rester confortable. Ne pas chercher à dépasser une douleur.",
        source:
          "Bennell KL et al. Intra-rater and inter-rater reliability of a weight-bearing lunge measure of ankle dorsiflexion. Australian Journal of Physiotherapy, 1998;44(3):175–180."
      }
    ]
  },

  {
    id: "agility",
    name: "Agilité",
    short: "Agilité",
    color: "#b59bff",
    intro:
      "Ta capacité à modifier rapidement tes déplacements en réponse à une information ou à une situation.",
    science:
      "L’agilité associe les capacités physiques de changement de direction à la perception, à l’anticipation et à la prise de décision.",
    limit:
      "Un parcours connu à l’avance évalue surtout le changement de direction planifié. Il ne mesure pas toute l’agilité réactive.",
    tests: [],
    source:
      "Sheppard JM, Young WB. Agility literature review: classifications, training and testing. Journal of Sports Sciences, 2006;24(9):919–932."
  },

  {
    id: "anaerobic",
    name: "Capacité anaérobie",
    short: "Anaérobie",
    color: "#ffa36c",
    intro:
      "Ta capacité à fournir de l’énergie par les voies anaérobies pendant des efforts intenses.",
    science:
      "Les systèmes phosphagène, glycolytique et aérobie contribuent simultanément à l’effort, dans des proportions variables selon son intensité et sa durée.",
    limit:
      "Un sprint ou un WOD ne permet pas, à lui seul, de quantifier précisément ta capacité anaérobie. Les tests spécialisés nécessitent des conditions contrôlées.",
    tests: [],
    source:
      "Gastin PB. Energy System Interaction and Relative Contribution During Maximal Exercise. Sports Medicine, 2001;31(10):725–741."
  }
];

const allTests = qualities.flatMap(q => q.tests);

function findTest(id) {
  return allTests.find(t => t.id === id);
}

function findQuality(id) {
  return qualities.find(q => q.id === id);
}

/* =====================================================
   DONNÉES ET VALIDATION
   ===================================================== */

function validDate(date) {
  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    date > today()
  ) return false;

  const d = new Date(date + "T12:00:00Z");

  return (
    Number.isFinite(d.getTime()) &&
    d.toISOString().slice(0, 10) === date
  );
}

function validValue(test, value) {
  if (!test || !Number.isFinite(value)) return false;

  if (value < test.min || value > test.max) return false;

  const ratio = value / test.step;

  return Math.abs(ratio - Math.round(ratio)) < 0.000001;
}

function validEntry(entry) {
  if (!entry || typeof entry !== "object") return false;

  const test = findTest(entry.test);

  return (
    typeof entry.id === "string" &&
    /^[a-zA-Z0-9-]{1,100}$/.test(entry.id) &&
    validDate(entry.date) &&
    validValue(test, entry.value) &&
    typeof entry.notes === "string" &&
    entry.notes.length <= 800 &&
    entry.source === "declared" &&
    entry.protocol === 1
  );
}

function validCollection(list) {
  if (!Array.isArray(list)) return false;

  const ids = new Set();

  return list.every(entry => {
    if (!validEntry(entry) || ids.has(entry.id)) return false;
    ids.add(entry.id);
    return true;
  });
}

function storageOK() {
  return (
    db.abilities === undefined ||
    validCollection(db.abilities)
  );
}

function results() {
  if (!storageOK()) return [];

  return [...(db.abilities || [])]
    .reverse()
    .sort((a, b) => b.date.localeCompare(a.date));
}

function testResults(id) {
  return results().filter(r => r.test === id);
}

function qualityResults(q) {
  const ids = q.tests.map(t => t.id);

  return results().filter(r => ids.includes(r.test));
}

function saveResults(list) {
  if (!storageOK() || !validCollection(list)) {
    alert("Les résultats ne peuvent pas être enregistrés. Tes données actuelles sont conservées.");
    return false;
  }

  return commit({
    ...db,
    abilities: list
  });
}

const originalValidation = validate;

validate = function(data) {
  const result = originalValidation(data);

  if (
    data &&
    data.abilities !== undefined &&
    !validCollection(data.abilities)
  ) {
    throw new Error("Résultats physiques invalides ou incompatibles.");
  }

  return result;
};

/* =====================================================
   DESIGN
   ===================================================== */

const style = document.createElement("style");

style.textContent = `
.ab-card{
  position:relative;
  overflow:hidden;
  padding:24px;
  background:
    radial-gradient(
      ellipse at 12% 12%,
      rgba(99,230,201,.055),
      transparent 56%
    ),
    var(--panel);
}

.ab-top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:14px;
}

.ab-top h2,
.ab-sheet h2,
.ab-sheet h3{
  margin:0;
}

.ab-kicker{
  font-size:10px;
  font-weight:800;
  letter-spacing:2.3px;
  color:var(--mint);
  margin-bottom:9px;
  text-transform:uppercase;
}

.ab-counter{
  display:flex;
  align-items:center;
  gap:9px;
  background:rgba(99,230,201,.07);
  border:1px solid rgba(99,230,201,.15);
  padding:10px 14px;
  border-radius:13px;
  font-size:12px;
  color:var(--muted);
}

.ab-counter strong{
  font-size:20px;
  color:var(--mint);
}

.ab-layout{
  display:grid;
  grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);
  gap:24px;
  align-items:center;
  margin-top:16px;
}

.ab-radar{
  width:100%;
  max-width:480px;
  margin:auto;
  display:block;
  overflow:visible;
}

.ab-radar text{
  font-family:inherit;
}

.ab-node{
  cursor:pointer;
  outline:none;
}

.ab-node .ab-node-ring{
  transition:stroke-width .18s ease,fill .18s ease;
}

.ab-node:hover .ab-node-ring,
.ab-node:focus-visible .ab-node-ring{
  stroke-width:4;
}

.ab-node:focus-visible text{
  text-decoration:underline;
}

.ab-list{
  display:grid;
  gap:0;
  min-width:0;
}

.ab-item{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  padding:13px 2px;
  min-height:51px;
  border:none;
  border-bottom:1px solid var(--line);
  border-radius:0;
  background:none;
  color:var(--text);
  width:100%;
  text-align:left;
  cursor:pointer;
  font-size:13px;
  font-weight:600;
}

.ab-item:last-child{
  border-bottom:none;
}

.ab-item:hover{
  color:var(--mint);
  background:rgba(99,230,201,.035);
}

.ab-item-left{
  display:flex;
  align-items:center;
  gap:9px;
  min-width:0;
}

.ab-dot{
  width:8px;
  height:8px;
  border:1.5px solid var(--dot);
  border-radius:50%;
  flex-shrink:0;
}

.ab-dot.done{
  background:var(--dot);
}

.ab-item-right{
  color:var(--muted);
  font-size:11px;
  font-weight:500;
  white-space:nowrap;
}

.ab-item-right.done{
  color:var(--mint);
}

.ab-foot{
  border-top:1px solid var(--line);
  padding-top:15px;
  margin-top:18px;
  color:var(--muted);
  font-size:12px;
  line-height:1.7;
}

.ab-sheet{
  display:grid;
  gap:20px;
  min-width:0;
}

.ab-sheet p{
  margin:0;
  line-height:1.7;
}

.ab-sheet .muted{
  font-size:14px;
}

.ab-sheet-head{
  display:flex;
  justify-content:space-between;
  align-items:flex-start;
  gap:12px;
}

.ab-sheet-head button{
  flex-shrink:0;
}

.ab-sheet details{
  border-top:1px solid var(--line);
  padding:15px 0;
  margin:0;
}

.ab-sheet summary{
  cursor:pointer;
  font-weight:650;
  font-size:14px;
  color:var(--text);
  line-height:1.5;
}

.ab-sheet details[open] summary{
  margin-bottom:12px;
  color:var(--mint);
}

.ab-sheet ol{
  padding-left:22px;
  margin:12px 0;
  color:var(--muted);
  font-size:14px;
  line-height:1.75;
}

.ab-sheet li{
  padding-left:4px;
  margin:7px 0;
}

.ab-test{
  padding:17px;
  border:1px solid var(--line);
  border-radius:18px;
  display:grid;
  gap:13px;
  background:rgba(7,13,22,.34);
}

.ab-test-title{
  font-size:16px;
  font-weight:700;
}

.ab-result{
  font-size:35px;
  font-weight:750;
  letter-spacing:-1px;
  line-height:1.2;
  color:var(--mint);
}

.ab-result small{
  font-size:16px;
  letter-spacing:0;
  color:var(--muted);
}

.ab-result-empty{
  font-size:16px;
  font-weight:600;
  color:var(--muted);
}

.ab-result-date{
  font-size:12px;
  color:var(--muted);
  margin-top:5px;
}

.ab-note{
  border:1px solid rgba(99,230,201,.15);
  border-radius:13px;
  padding:14px;
  background:rgba(99,230,201,.055);
  color:#addbd4;
  font-size:13px;
  line-height:1.7;
}

.ab-caution{
  background:rgba(255,163,108,.055);
  border:1px solid rgba(255,163,108,.18);
  color:#ecc3a8;
  font-size:13px;
  line-height:1.65;
  padding:13px;
  border-radius:13px;
}

.ab-reference{
  font-size:12px;
  color:var(--muted);
  line-height:1.7;
  overflow-wrap:anywhere;
}

.ab-action{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:10px;
}

.ab-action button{
  flex:1;
  min-height:45px;
}

.ab-record{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  padding:16px 0;
  border-bottom:1px solid var(--line);
}

.ab-record:last-child{
  border-bottom:0;
}

.ab-record-info{
  min-width:0;
}

.ab-record strong{
  font-size:17px;
}

.ab-record small{
  display:block;
  color:var(--muted);
  line-height:1.6;
  margin-top:5px;
  overflow-wrap:anywhere;
  white-space:pre-wrap;
}

.ab-delete{
  border:1px solid rgba(255,125,125,.20);
  background:rgba(255,125,125,.06);
  border-radius:10px;
  padding:9px 12px;
  font-size:12px;
  color:#ffa2a2;
  flex-shrink:0;
  cursor:pointer;
}

.ab-chart{
  width:100%;
  height:auto;
  max-height:180px;
  display:block;
}

.ab-chart text{
  font-family:inherit;
}

.ab-form{
  display:grid;
  gap:17px;
}

.ab-form input,
.ab-form textarea{
  width:100%;
  margin-top:7px;
  font-size:16px;
}

.ab-form textarea{
  min-height:90px;
  resize:vertical;
}

.ab-form label{
  font-size:14px;
  font-weight:600;
}

.ab-form small{
  color:var(--muted);
  font-size:12px;
  line-height:1.6;
}

.ab-delta{
  color:var(--muted);
  font-size:13px;
  line-height:1.6;
}

.ab-delta strong{
  color:var(--text);
}

@media(max-width:1050px){
  .ab-layout{
    grid-template-columns:1fr;
    gap:8px;
  }

  .ab-list{
    grid-template-columns:repeat(2,minmax(0,1fr));
    column-gap:22px;
  }

  .ab-radar{
    max-width:400px;
  }
}

@media(max-width:620px){
  .ab-card{
    padding:17px;
  }

  .ab-list{
    grid-template-columns:1fr;
  }

  .ab-top h2{
    font-size:21px;
  }

  .ab-item{
    font-size:14px;
    min-height:51px;
  }

  .ab-counter strong{
    font-size:17px;
  }

  .ab-sheet-head h2{
    font-size:22px;
  }

  .ab-test{
    padding:14px;
  }

  .ab-action button{
    flex-basis:100%;
  }
}

@media(prefers-reduced-motion:reduce){
  .ab-node .ab-node-ring{
    transition:none;
  }
}
`;

document.head.appendChild(style);

/* =====================================================
   RADAR VECTORIEL
   ===================================================== */

function radar() {
  const cx = 200;
  const cy = 195;
  const radius = 119;

  function point(index, distance) {
    const angle = -Math.PI / 2 + index * Math.PI / 4;

    return {
      x: cx + Math.cos(angle) * distance,
      y: cy + Math.sin(angle) * distance
    };
  }

  function polygon(distance) {
    return qualities.map((q, i) => {
      const p = point(i, distance);
      return `${p.x.toFixed(2)},${p.y.toFixed(2)}`;
    }).join(" ");
  }

  let rings = "";

  [0.25, 0.5, 0.75, 1].forEach((ratio, i) => {
    rings += `
      <polygon
        points="${polygon(radius * ratio)}"
        fill="${i === 3 ? "rgba(99,230,201,.018)" : "none"}"
        stroke="${i === 3 ? "#385269" : "#263b50"}"
        stroke-width="${i === 3 ? 1.5 : 1}"
      />
    `;
  });

  const axes = qualities.map((q, i) => {
    const p = point(i, radius);
    const complete = qualityResults(q).length > 0;

    return `
      <line
        x1="${cx}"
        y1="${cy}"
        x2="${p.x}"
        y2="${p.y}"
        stroke="${complete ? q.color : "#2b4155"}"
        stroke-opacity="${complete ? .6 : 1}"
        stroke-dasharray="3 5"
        stroke-width="1.2"
      />
    `;
  }).join("");

  const nodes = qualities.map((q, i) => {
    const p = point(i, radius);
    const label = point(i, 157);
    const complete = qualityResults(q).length > 0;

    return `
      <g
        class="ab-node"
        role="button"
        tabindex="0"
        aria-label="${esc(q.name)} : ${
          complete ? "documentée" : "à évaluer"
        }"
        onclick="peakAbility('${q.id}')"
        onkeydown="if(event.key==='Enter'||event.key===' '){
          event.preventDefault();
          peakAbility('${q.id}')
        }"
      >
        <circle
          cx="${p.x}"
          cy="${p.y}"
          r="24"
          fill="transparent"
        />

        <circle
          cx="${p.x}"
          cy="${p.y}"
          r="13"
          fill="${q.color}"
          opacity="${complete ? .18 : .06}"
        />

        <circle
          class="ab-node-ring"
          cx="${p.x}"
          cy="${p.y}"
          r="6.5"
          stroke="${q.color}"
          stroke-width="2"
          fill="${complete ? q.color : "#0c1725"}"
        />

        <text
          x="${label.x}"
          y="${label.y + 4}"
          text-anchor="middle"
          fill="${complete ? q.color : "#b3c4d8"}"
          font-size="11.5"
          font-weight="600"
        >${esc(q.short)}</text>
      </g>
    `;
  }).join("");

  const count = qualities.filter(q => qualityResults(q).length).length;

  return `
    <svg
      class="ab-radar"
      viewBox="0 0 400 390"
      role="group"
      aria-label="Carte interactive de tes huit capacités physiques"
    >
      <defs>
        <radialGradient id="ab-glow">
          <stop offset="0%" stop-color="#63e6c9" stop-opacity=".10"/>
          <stop offset="100%" stop-color="#63e6c9" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <circle cx="200" cy="195" r="165" fill="url(#ab-glow)"/>

      ${rings}
      ${axes}

      <circle
        cx="200"
        cy="195"
        r="35"
        fill="#101e2c"
        stroke="#315364"
        stroke-width="1"
      />

      <text
        x="200"
        y="195"
        text-anchor="middle"
        fill="#63e6c9"
        font-size="21"
        font-weight="750"
      >${count}/8</text>

      <text
        x="200"
        y="209"
        text-anchor="middle"
        fill="#97a9c0"
        font-size="8"
        letter-spacing="1"
      >SUIVI</text>

      ${nodes}
    </svg>
  `;
}

/* =====================================================
   CARTE PRINCIPALE
   ===================================================== */

function abilitiesCard() {
  if (!storageOK()) {
    return `
      <section class="card ab-card" id="ab-main">
        <div class="ab-kicker">ATHLETE DNA</div>
        <h2>Mes capacités physiques</h2>
        <p class="muted">
          Certains résultats sont incompatibles avec cette version.
          Ils sont conservés sans modification.
          Exporte une sauvegarde avant toute intervention.
        </p>
      </section>
    `;
  }

  const count = qualities.filter(q => qualityResults(q).length).length;

  return `
    <section class="card ab-card" id="ab-main">

      <div class="ab-top">
        <div>
          <div class="ab-kicker">ATHLETE DNA</div>
          <h2>Mes capacités physiques</h2>
        </div>

        <div class="ab-counter">
          <strong>${count}/8</strong>
          qualités documentées
        </div>
      </div>

      <div class="ab-layout">

        <div>
          ${radar()}
        </div>

        <div class="ab-list">
          ${qualities.map(q => {
            const done = qualityResults(q).length > 0;

            return `
              <button
                type="button"
                class="ab-item"
                onclick="peakAbility('${q.id}')"
              >
                <span class="ab-item-left">
                  <span
                    class="ab-dot ${done ? "done" : ""}"
                    style="--dot:${q.color}"
                  ></span>

                  <span>${esc(q.name)}</span>
                </span>

                <span class="ab-item-right ${done ? "done" : ""}">
                  ${done ? "Documentée" : "À évaluer"} →
                </span>
              </button>
            `;
          }).join("")}
        </div>

      </div>

      <div class="ab-foot">
        Sélectionne une qualité pour la découvrir.
        Un point plein indique qu’un résultat a été enregistré,
        pas un niveau de performance.
      </div>

    </section>
  `;
}

/* =====================================================
   CALCULS PERSONNELS
   ===================================================== */

function displayValue(test, value) {
  const decimals = test.step === 1
    ? 0
    : test.step === 0.1
      ? 1
      : test.step === 0.01
        ? 2
        : 3;

  return num(value, decimals);
}

function calculatedInfo(test, entry) {
  if (!entry) return "";

  if (test.id === "run6") {
    const speed = entry.value / 100;

    return `
      <div class="ab-note">
        <strong>${num(speed, 2)} km/h</strong>
        · vitesse moyenne calculée
        <br>
        Distance en mètres ÷ 100.
        Ce résultat n’est pas une mesure directe de VMA.
      </div>
    `;
  }

  if (test.id === "cooper12") {
    const speed = entry.value / 200;

    return `
      <div class="ab-note">
        Vitesse moyenne calculée :
        <strong>${num(speed, 2)} km/h</strong>
      </div>
    `;
  }

  if (test.id === "sprint20") {
    const speed = 72 / entry.value;

    return `
      <div class="ab-note">
        Vitesse moyenne calculée :
        <strong>${num(speed, 2)} km/h</strong>
        <br>
        Cette valeur n’est pas ta vitesse de pointe.
      </div>
    `;
  }

  return "";
}

function evolution(test, list) {
  if (list.length < 2) return "";

  const latest = list[0];
  const previous = list[1];

  const diff = latest.value - previous.value;

  const sign = diff > 0 ? "+" : "";

  const percentage = previous.value !== 0
    ? diff / previous.value * 100
    : null;

  let interpretation = "Variation observée";

  if (diff === 0) {
    interpretation = "Résultat identique";
  } else if (test.direction !== 0) {
    interpretation = diff * test.direction > 0
      ? "Meilleure performance enregistrée que la précédente"
      : "Performance inférieure à la précédente";
  }

  return `
    <div class="ab-delta">
      <strong>
        ${sign}${displayValue(test, diff)} ${esc(test.unit)}
        ${
          percentage !== null
            ? ` · ${percentage > 0 ? "+" : ""}${num(percentage, 1)} %`
            : ""
        }
      </strong>
      <br>
      ${interpretation}.
      <br>
      À interpréter selon les conditions du test et
      l’incertitude de mesure.
    </div>
  `;
}

/* =====================================================
   FICHES SCIENTIFIQUES
   ===================================================== */

function testCard(test, quality) {
  const list = testResults(test.id);
  const last = list[0];

  return `
    <div class="ab-test">

      <div class="ab-test-title">
        ${esc(test.name)}
      </div>

      ${
        last
          ? `
            <div>
              <div class="ab-result">
                ${displayValue(test, last.value)}
                <small>${esc(test.unit)}</small>
              </div>

              <div class="ab-result-date">
                ${niceDate(last.date)} · Résultat déclaré
              </div>
            </div>

            ${calculatedInfo(test, last)}
            ${evolution(test, list)}
          `
          : `
            <div class="ab-result-empty">
              À évaluer
            </div>
          `
      }

      <p class="muted">${esc(test.meaning)}</p>

      <details>
        <summary>Comment réaliser ce test ?</summary>

        <p class="muted">
          <strong>Matériel</strong><br>
          ${esc(test.equipment)}
        </p>

        <ol>
          ${test.protocol.map(s => `<li>${esc(s)}</li>`).join("")}
        </ol>

        <div class="ab-caution">
          ${esc(test.warning)}
        </div>
      </details>

      <details>
        <summary>Méthode et références</summary>

        <div class="ab-reference">
          ${esc(test.source)}
          <br><br>
          Les résultats sont saisis manuellement.
          PEAKLAB ne vérifie pas les conditions réelles du test.
          Aucune comparaison à une population de référence
          n’est appliquée dans cette version.
        </div>
      </details>

      <div class="ab-action">
        <button
          type="button"
          class="primary"
          onclick="peakAbilityForm('${test.id}')"
        >
          Enregistrer un résultat
        </button>

        ${
          list.length
            ? `
              <button
                type="button"
                class="secondary"
                onclick="peakAbilityHistory('${test.id}')"
              >
                Historique · ${list.length}
              </button>
            `
            : ""
        }
      </div>

    </div>
  `;
}

window.peakAbility = function(id) {
  const q = findQuality(id);

  if (!q || !storageOK()) return;

  openDialog(`
    <div class="ab-sheet">

      <div class="ab-sheet-head">
        <div>
          <div class="ab-kicker" style="color:${q.color}">
            CAPACITÉ PHYSIQUE
          </div>
          <h2>${esc(q.name)}</h2>
        </div>

        <button
          type="button"
          class="secondary"
          onclick="document.getElementById('modal').close()"
        >
          Fermer
        </button>
      </div>

      <p class="muted">${esc(q.intro)}</p>

      <div>
        <details>
          <summary>Comprendre cette capacité</summary>
          <p class="muted">${esc(q.science)}</p>
        </details>

        <details>
          <summary>Ce que les résultats ne disent pas</summary>
          <p class="muted">${esc(q.limit)}</p>

          ${
            q.source
              ? `<div class="ab-reference" style="margin-top:14px">
                   ${esc(q.source)}
                 </div>`
              : ""
          }
        </details>
      </div>

      ${
        q.tests.length
          ? `
            <div>
              <div class="ab-kicker">ÉVALUATION</div>
              <h3>Mes tests</h3>
            </div>

            ${
              db.profile && Number(db.profile.age) < 18
                ? `
                  <div class="ab-caution">
                    Les efforts maximaux nécessitent un encadrement
                    qualifié et un protocole adapté à ton âge.
                    Tu peux aussi simplement enregistrer les résultats
                    de tests déjà réalisés avec ton professeur ou ton entraîneur.
                  </div>
                `
                : ""
            }

            ${q.tests.map(t => testCard(t, q)).join("")}
          `
          : `
            <div class="ab-note">
              Cette dimension n’est pas encore évaluée dans PEAKLAB.
              Sa fiche scientifique reste consultable.
              Aucun score ne sera déduit automatiquement de tes séances.
            </div>
          `
      }

    </div>
  `);
};

/* =====================================================
   ENREGISTREMENT
   ===================================================== */

window.peakAbilityForm = function(id) {
  const test = findTest(id);

  const quality = qualities.find(q =>
    q.tests.some(t => t.id === id)
  );

  if (!test || !quality || !storageOK()) return;

  openDialog(`
    <div class="ab-sheet">

      <div class="ab-sheet-head">
        <div>
          <div class="ab-kicker">NOUVEAU RÉSULTAT</div>
          <h2>${esc(test.name)}</h2>
        </div>

        <button
          type="button"
          class="secondary"
          onclick="peakAbility('${quality.id}')"
        >
          Retour
        </button>
      </div>

      <form class="ab-form" id="ab-form">

        <label>
          Date du test
          <input
            type="date"
            name="date"
            max="${today()}"
            value="${today()}"
            required
          >
        </label>

        <label>
          Résultat (${esc(test.unit)})
          <input
            name="value"
            type="number"
            inputmode="${test.step === 1 ? "numeric" : "decimal"}"
            min="${test.min}"
            max="${test.max}"
            step="${test.step}"
            placeholder="Saisir ton résultat"
            required
          >
        </label>

        <label>
          Conditions du test · facultatif
          <textarea
            name="notes"
            maxlength="800"
            placeholder="Matériel, surface, météo, méthode de mesure, sensations…"
          ></textarea>
        </label>

        <div class="ab-note">
          Enregistre uniquement un résultat réel.
          Pour suivre ton évolution, essaie de conserver
          les mêmes conditions de mesure.
        </div>

        <div class="ab-action">
          <button
            type="button"
            class="secondary"
            onclick="peakAbility('${quality.id}')"
          >
            Annuler
          </button>

          <button type="submit" class="primary">
            Enregistrer
          </button>
        </div>

      </form>
    </div>
  `);

  $("ab-form").onsubmit = function(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const raw = String(form.get("value") || "").trim();
    const value = Number(raw);
    const date = String(form.get("date") || "");
    const notes = String(form.get("notes") || "").trim();

    if (
      !raw ||
      !validDate(date) ||
      !validValue(test, value) ||
      notes.length > 800
    ) {
      alert("Vérifie la date, le résultat et son unité.");
      return;
    }

    const duplicate = testResults(test.id).some(r =>
      r.date === date && r.value === value
    );

    if (
      duplicate &&
      !confirm("Un résultat identique existe déjà à cette date. Ajouter cet autre essai ?")
    ) return;

    const entry = {
      id: crypto.randomUUID(),
      test: test.id,
      date,
      value,
      notes,
      source: "declared",
      protocol: 1
    };

    const next = [...(db.abilities || []), entry];

    if (!saveResults(next)) return;

    refreshAbilities();
    peakAbility(quality.id);
    notify("Résultat enregistré.");
  };
};

/* =====================================================
   GRAPHIQUE D'ÉVOLUTION
   ===================================================== */

function historyChart(test, list) {
  if (list.length < 2) return "";

  const entries = list.slice(0, 12).reverse();
  const values = entries.map(r => r.value);
  const min = Math.min(...values);
  const max = Math.max(...values);

  const span = max - min;

  const pts = entries.map((entry, i) => {
    const x = 35 + i * 280 / (entries.length - 1);
    const y = span === 0
      ? 75
      : 115 - ((entry.value - min) / span * 80);

    return { x, y, value: entry.value, date: entry.date };
  });

  return `
    <div class="ab-test">

      <div class="ab-kicker">ÉVOLUTION PERSONNELLE</div>

      <svg
        class="ab-chart"
        viewBox="0 0 350 150"
        role="img"
        aria-label="Évolution des ${entries.length} derniers résultats"
      >
        ${[35, 75, 115].map(y => `
          <line
            x1="35"
            y1="${y}"
            x2="315"
            y2="${y}"
            stroke="#2b4055"
            stroke-dasharray="4 5"
          />
        `).join("")}

        <polyline
          points="${pts.map(p => `${p.x},${p.y}`).join(" ")}"
          fill="none"
          stroke="#63e6c9"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        ${pts.map((p, i) => `
          <circle
            cx="${p.x}"
            cy="${p.y}"
            r="${i === pts.length - 1 ? 5 : 3.5}"
            fill="#63e6c9"
            stroke="#102032"
            stroke-width="1.5"
          >
            <title>
              ${niceDate(p.date)} :
              ${displayValue(test, p.value)} ${esc(test.unit)}
            </title>
          </circle>
        `).join("")}

        <text
          x="35"
          y="140"
          fill="#97a9c0"
          font-size="10"
        >${esc(entries[0].date.slice(5).split("-").reverse().join("/"))}</text>

        <text
          x="315"
          y="140"
          text-anchor="end"
          fill="#97a9c0"
          font-size="10"
        >${esc(entries[entries.length - 1].date.slice(5).split("-").reverse().join("/"))}</text>

        <text
          x="175"
          y="16"
          text-anchor="middle"
          fill="#b4c6d9"
          font-size="11"
        >${displayValue(test, min)} – ${displayValue(test, max)} ${esc(test.unit)}</text>
      </svg>

      <div class="ab-reference">
        Jusqu’aux 12 derniers résultats, dans l’ordre chronologique.
        Espacement par essai, indépendamment du temps écoulé.
        Échelle adaptée aux valeurs enregistrées.
      </div>
    </div>
  `;
}

/* =====================================================
   HISTORIQUE ET SUPPRESSION
   ===================================================== */

window.peakAbilityHistory = function(id) {
  const test = findTest(id);

  const quality = qualities.find(q =>
    q.tests.some(t => t.id === id)
  );

  if (!test || !quality || !storageOK()) return;

  const list = testResults(id);

  openDialog(`
    <div class="ab-sheet">

      <div class="ab-sheet-head">
        <div>
          <div class="ab-kicker">HISTORIQUE</div>
          <h2>${esc(test.name)}</h2>
        </div>

        <button
          type="button"
          class="secondary"
          onclick="peakAbility('${quality.id}')"
        >
          Retour
        </button>
      </div>

      ${historyChart(test, list)}

      ${evolution(test, list)}

      <div>

        ${
          list.length
            ? list.map(r => `
              <div class="ab-record">

                <div class="ab-record-info">
                  <strong>
                    ${displayValue(test, r.value)} ${esc(test.unit)}
                  </strong>
                  <small>${niceDate(r.date)} · Déclaré</small>

                  ${
                    r.notes
                      ? `<small>${esc(r.notes)}</small>`
                      : ""
                  }
                </div>

                <button
                  class="ab-delete"
                  type="button"
                  onclick="peakAbilityDelete('${r.id}','${test.id}')"
                >
                  Supprimer
                </button>

              </div>
            `).join("")
            : `
              <p class="muted">
                Aucun résultat enregistré.
              </p>
            `
        }

      </div>

      <button
        type="button"
        class="primary full"
        onclick="peakAbilityForm('${test.id}')"
      >
        Ajouter un résultat
      </button>

    </div>
  `);
};

window.peakAbilityDelete = function(entryId, testId) {
  if (!storageOK()) return;

  const entry = results().find(r =>
    r.id === entryId && r.test === testId
  );

  if (!entry) return;

  if (!confirm("Supprimer définitivement ce résultat ?")) return;

  const next = (db.abilities || []).filter(r =>
    r.id !== entryId
  );

  if (!saveResults(next)) return;

  refreshAbilities();
  peakAbilityHistory(testId);
  notify("Résultat supprimé.");
};

/* =====================================================
   INTÉGRATION AVEC ATHLETE.JS
   ===================================================== */

function refreshAbilities() {
  const current = $("ab-main");

  if (current) {
    current.outerHTML = abilitiesCard();
  }
}

function mountAbilities() {
  const content = $("dna-content");

  if (!content || $("ab-main")) return;

  const active = document.querySelector(
    '.dna-tabs [data-tab="overview"].selected'
  );

  if (!active) return;

  const section = content.querySelector(".dna-section");

  if (section) {
    section.insertAdjacentHTML("afterbegin", abilitiesCard());
  } else {
    content.insertAdjacentHTML("afterbegin", abilitiesCard());
  }
}

const previousProfile = profile;

profile = function() {
  const result = previousProfile();
  mountAbilities();
  return result;
};

const previousTab = window.peakAthleteTab;

window.peakAthleteTab = function(tab) {
  const result = previousTab(tab);

  if (tab === "overview") {
    mountAbilities();
  }

  return result;
};

const previousRender = render;

render = function() {
  const result = previousRender();

  const label = document.querySelector(".version-label");

  if (label) {
    label.textContent = "PEAKLAB · DNA 0.3.2";
  }

  if (page === "Profil") {
    mountAbilities();
  }

  return result;
};

/* =====================================================
   INITIALISATION
   ===================================================== */

if (db.profile || document.querySelector("#app .welcomeBox")) {
  render();
}

})();
