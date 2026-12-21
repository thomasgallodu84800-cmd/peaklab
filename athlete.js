/* ==========================================
   PEAKLAB — ATHLETE DNA
   Version 0.3.1 · IDENTITY
   ========================================== */

(() => {
"use strict";

let athleteTab = "overview";
let athleteStep = 0;
let athleteDraft = null;
let firstCreation = false;

const colors = [
  "#63e6c9",
  "#76aeff",
  "#b59bff",
  "#ffa36c",
  "#f2ce78"
];

const families = {
  "Endurance":[
    "Cyclisme",
    "Natation",
    "Triathlon",
    "Marche sportive",
    "Aviron"
  ],
  "Force et fonctionnel":[
    "Calisthenics",
    "Haltérophilie",
    "Powerlifting",
    "Cross-training",
    "Hyrox"
  ],
  "Nature et montagne":[
    "Randonnée",
    "Escalade",
    "Ski",
    "VTT"
  ],
  "Sports collectifs":[
    "Football",
    "Basketball",
    "Rugby",
    "Handball",
    "Volley-ball"
  ],
  "Raquettes":[
    "Tennis",
    "Padel",
    "Badminton",
    "Tennis de table"
  ],
  "Combat":[
    "Boxe",
    "Judo",
    "Lutte",
    "MMA"
  ],
  "Mobilité et équilibre":[
    "Yoga",
    "Pilates",
    "Mobilité"
  ]
};

const extraSports = Object.values(families).flat();

const levels = [
  "À déterminer",
  "Je débute",
  "Moins de 6 mois",
  "6 à 12 mois",
  "1 à 2 ans",
  "2 à 4 ans",
  "Plus de 4 ans"
];

const goals = [
  "Devenir polyvalent",
  "Améliorer mon endurance",
  "Courir plus vite",
  "Progresser en trail",
  "Développer ma force",
  "Améliorer mes WOD",
  "Préparer une compétition",
  "Comprendre mes performances",
  "Améliorer ma mobilité",
  "Être plus régulier",
  "Découvrir le sport",
  "Entretenir ma condition physique"
];

const environments = [
  "Domicile",
  "Salle de sport",
  "Piste",
  "Route",
  "Sentiers",
  "Montagne",
  "Piscine",
  "Parc extérieur"
];

/* ==========================================
   IDENTITÉ GRAPHIQUE
   ========================================== */

const sheet = document.createElement("style");

sheet.textContent = `

.dna{
  --accent:var(--mint);
  min-width:0;
}

.dna *{
  box-sizing:border-box;
}

.dna-cover{
  position:relative;
  overflow:hidden;
  padding:28px;
  border:1px solid #2a414e;
  border-radius:23px;
  background:
    radial-gradient(
      ellipse at 95% 0%,
      var(--dna-glow,#19564f66),
      transparent 70%
    ),
    linear-gradient(130deg,#142a3b,#101c2c);
}

.dna-cover .mountain{
  position:absolute;
  width:55%;
  right:-25px;
  bottom:-30px;
  opacity:.22;
  pointer-events:none;
}

.dna-cover > *:not(.mountain){
  position:relative;
  z-index:1;
}

.dna-identity{
  display:flex;
  align-items:center;
  flex-wrap:wrap;
  gap:20px;
  margin:24px 0;
}

.dna-avatar{
  width:78px;
  height:78px;
  border-radius:50%;
  display:grid;
  place-items:center;
  background:#102534;
  border:2px solid var(--accent);
  color:var(--accent);
  font-size:29px;
  font-weight:750;
  letter-spacing:-1px;
  flex-shrink:0;
}

.dna-name{
  flex:1;
  min-width:150px;
}

.dna-name h1{
  font-size:32px;
  margin:0 0 7px;
  overflow-wrap:anywhere;
}

.dna-name p{
  font-size:14px;
}

.dna-tags{
  display:flex;
  flex-wrap:wrap;
  gap:8px;
}

.dna-tag{
  background:#1c3043;
  color:#c1d4e7;
  padding:7px 11px;
  border-radius:9px;
  font-size:12px;
  font-weight:600;
}

.dna-stats{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  border-top:1px solid #ffffff18;
  margin-top:23px;
  padding-top:22px;
  gap:15px;
}

.dna-stats strong{
  display:block;
  font-size:25px;
  letter-spacing:-.7px;
  margin-bottom:6px;
  font-variant-numeric:tabular-nums;
  overflow-wrap:anywhere;
}

.dna-stats small{
  font-size:12px;
}

.dna-tabs{
  display:flex;
  gap:8px;
  padding:5px;
  background:#0d1827;
  border:1px solid var(--line);
  border-radius:15px;
}

.dna-tabs button{
  flex:1;
  background:transparent;
  border:0;
  border-radius:11px;
  color:var(--muted);
  padding:13px 10px;
  font-size:14px;
  font-weight:600;
  min-width:0;
}

.dna-tabs button.selected{
  background:#193238;
  color:var(--mint);
}

.dna-section{
  display:grid;
  gap:17px;
  min-width:0;
}

.dna-line{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:20px;
  padding:14px 0;
  border-bottom:1px solid var(--line);
}

.dna-line:last-child{
  border-bottom:0;
  padding-bottom:0;
}

.dna-line span{
  color:var(--muted);
  font-size:14px;
}

.dna-line strong{
  font-size:14px;
  text-align:right;
  font-weight:600;
  max-width:65%;
  overflow-wrap:anywhere;
}

.dna-completion{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
}

.dna-completion b{
  color:var(--accent);
  font-size:27px;
  letter-spacing:-1px;
}

.dna-progress{
  height:7px;
  background:#23354a;
  border-radius:10px;
  overflow:hidden;
}

.dna-progress i{
  display:block;
  background:var(--accent);
  height:100%;
  border-radius:10px;
}

.dna-subtext{
  font-size:13px;
  line-height:1.6;
  color:var(--muted);
}

.dna-goal{
  padding:20px;
  background:#122b31;
  border:1px solid #265047;
  border-radius:17px;
  overflow-wrap:anywhere;
}

.dna-goal h2{
  margin:10px 0;
  font-size:23px;
}

.dna-goal p{
  white-space:pre-wrap;
}

.dna-sport{
  display:flex;
  align-items:center;
  justify-content:space-between;
  flex-wrap:wrap;
  gap:10px;
  border-bottom:1px solid var(--line);
  padding:13px 0;
}

.dna-sport:last-child{
  border-bottom:0;
}

.dna-sport span{
  font-size:13px;
}

.dna-setting{
  display:flex;
  justify-content:space-between;
  align-items:center;
  flex-wrap:wrap;
  gap:15px;
}

.dna-setting p{
  font-size:13px;
  margin-top:5px;
}

.dna-choice-grid{
  display:grid;
  grid-template-columns:
    repeat(2,minmax(0,1fr));
  gap:10px;
}

.dna-choice{
  display:flex;
  align-items:center;
  justify-content:space-between;
  min-height:55px;
  padding:14px;
  background:#142337;
  border:1px solid #293e56;
  border-radius:13px;
  color:var(--text);
  font-size:14px;
  font-weight:550;
  text-align:left;
  gap:8px;
}

.dna-choice.selected{
  background:#133832;
  border-color:#4fcfb3;
  color:var(--mint);
}

.dna-choice i{
  font-style:normal;
  font-size:17px;
}

.dna-wizard{
  display:grid;
  gap:20px;
  min-width:0;
}

.dna-wizard h2{
  font-size:27px;
  letter-spacing:-1px;
  line-height:1.2;
}

.dna-wizard p{
  font-size:14px;
}

.dna-step{
  font-size:11px;
  color:var(--mint);
  letter-spacing:1.5px;
  font-weight:700;
}

.dna-colors{
  display:flex;
  gap:13px;
  flex-wrap:wrap;
}

.dna-color{
  width:37px;
  height:37px;
  border-radius:50%;
  border:3px solid transparent;
  background:var(--chosen);
}

.dna-color.selected{
  outline:2px solid var(--chosen);
  outline-offset:4px;
}

.dna-wizard details{
  padding:14px 0 5px;
}

.dna-wizard summary{
  color:#c7d7ea;
  font-size:14px;
}

.dna-wizard details .dna-choice-grid{
  margin-top:14px;
}

.dna-actions{
  display:flex;
  gap:12px;
  padding-top:6px;
}

.dna-actions button{
  flex:1;
}

.dna-initial{
  min-height:100dvh;
  display:grid;
  place-items:center;
  padding:25px 15px;
}

.dna-initial-box{
  width:100%;
  max-width:650px;
}

.dna-icon-btn{
  background:#1b3043;
  color:var(--text);
  border:1px solid #31465d;
  border-radius:12px;
  padding:10px 14px;
  font-size:13px;
  font-weight:600;
}

.dna-note{
  padding:15px;
  background:#142b33;
  border:1px solid #22464b;
  border-radius:13px;
  color:#a2dcd4;
  font-size:13px;
  line-height:1.6;
}

.dna-empty{
  text-align:center;
  padding:20px 8px;
}

.dna-empty h3{
  margin-bottom:10px;
}

.dna-empty p{
  margin-bottom:15px;
}

@media(max-width:650px){

  .dna-cover{
    padding:20px;
    border-radius:19px;
  }

  .dna-identity{
    gap:14px;
    margin:20px 0;
  }

  .dna-avatar{
    width:61px;
    height:61px;
    font-size:22px;
  }

  .dna-name h1{
    font-size:25px;
  }

  .dna-name p{
    font-size:13px;
  }

  .dna-stats strong{
    font-size:21px;
  }

  .dna-stats small{
    font-size:11px;
  }

  .dna-tabs{
    gap:3px;
  }

  .dna-tabs button{
    padding:12px 5px;
    font-size:13px;
  }

  .dna-line{
    gap:12px;
  }

  .dna-line strong,
  .dna-line span{
    font-size:13px;
  }

  .dna-choice{
    font-size:13px;
    padding:12px;
    overflow-wrap:anywhere;
  }

  .dna-wizard h2{
    font-size:24px;
  }

  .dna-actions{
    gap:8px;
  }
}

@media(max-width:360px){

  .dna-choice-grid{
    grid-template-columns:1fr;
  }

  .dna-tabs button{
    font-size:12px;
  }
}

`;

document.head.appendChild(sheet);

/* ==========================================
   OUTILS DU PROFIL
   ========================================== */

function normalizeProfile(p={}){

  const primary = Array.isArray(p.sports)
    ?p.sports.filter(s=>sportNames.includes(s))
    :[];

  const extra = Array.isArray(p.extraSports)
    ?p.extraSports.filter(s=>extraSports.includes(s))
    :[];

  const places = Array.isArray(p.places)
    ?p.places.filter(s=>environments.includes(s))
    :[];

  const result = {

    ...p,

    name:String(p.name || ""),
    age:p.age ?? "",

    sports:[...new Set(primary)],

    extraSports:[...new Set(extra)],

    experience:levels.includes(p.experience)
      ?p.experience
      :"À déterminer",

    experienceBySport:
      p.experienceBySport &&
      typeof p.experienceBySport==="object"
        ?{...p.experienceBySport}
        :{},

    goal:goals.includes(p.goal)
      ?p.goal
      :"Devenir polyvalent",

    secondaryGoal:
      goals.includes(p.secondaryGoal)
        ?p.secondaryGoal
        :"",

    personalGoal:String(p.personalGoal || ""),

    deadline:
      typeof p.deadline==="string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(p.deadline)
        ?p.deadline
        :"",

    frequency:p.frequency ?? "",
    sleep:p.sleep ?? "",
    equipment:String(p.equipment || ""),

    height:p.height ?? "",
    weight:p.weight ?? "",

    referenceSex:[
      "",
      "Féminin",
      "Masculin"
    ].includes(p.referenceSex)
      ?p.referenceSex
      :"",

    places:[...new Set(places)],

    wearable:String(p.wearable || ""),

    accent:colors.includes(p.accent)
      ?p.accent
      :colors[0]

  };

  return result;

}

function initials(name){

  return name.trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0,2)
    .map(w=>w.charAt(0).toUpperCase())
    .join("") || "P";

}

function allDisciplines(p){

  return [...new Set([
    ...p.sports,
    ...p.extraSports
  ])];

}

function profileType(p){

  const all = allDisciplines(p);

  if(!all.length){
    return "Profil en construction";
  }

  if(all.length===1){
    return all[0];
  }

  return "Athlète multidisciplinaire";

}

function sportBadge(s){

  if(sportNames.includes(s)){
    return tag(s);
  }

  return `
    <span class="dna-tag">
      ${esc(s)}
    </span>
  `;

}

function line(label,value){

  return `

    <div class="dna-line">

      <span>${esc(label)}</span>

      <strong>${esc(value)}</strong>

    </div>

  `;

}

function filled(value){

  return value!==null &&
    value!==undefined &&
    String(value).trim()!=="";

}

function completeness(p){

  const all = allDisciplines(p);

  const checks = [

    {
      label:"Identité",
      ok:filled(p.name) && filled(p.age)
    },

    {
      label:"Disciplines",
      ok:all.length>0
    },

    {
      label:"Objectif principal",
      ok:filled(p.goal)
    },

    {
      label:"Expérience sportive",
      ok:all.length>0 &&
        all.every(s=>{
          const level = p.experienceBySport[s];
          return levels.includes(level) &&
            level!=="À déterminer";
        })
    },

    {
      label:"Fréquence habituelle",
      ok:filled(p.frequency)
    },

    {
      label:"Environnement sportif",
      ok:p.places.length>0
    }

  ];

  const count = checks.filter(x=>x.ok).length;

  return {
    count,
    total:checks.length,
    pct:Math.round(count/checks.length*100),
    missing:checks.filter(x=>!x.ok)
  };

}

/* ==========================================
   CARTE D'IDENTITÉ
   ========================================== */

function identityCard(p){

  const all = allDisciplines(p);

  const totalSeconds = sum(
    db.sessions,
    s=>s.seconds
  );

  const hours = totalSeconds/3600;

  return `

    <section
      class="dna-cover"
      style="--dna-glow:${p.accent}24">

      ${mountain()}

      <div class="row">

        <div
          class="eyebrow"
          style="color:var(--accent)">

          ATHLETE DNA

        </div>

        <button
          class="dna-icon-btn"
          onclick="peakEditAthlete()">

          Modifier

        </button>

      </div>

      <div class="dna-identity">

        <div class="dna-avatar">
          ${esc(initials(p.name))}
        </div>

        <div class="dna-name">

          <h1>${esc(p.name)}</h1>

          <p>
            ${esc(p.age)} ans ·
            ${esc(profileType(p))}
          </p>

        </div>

      </div>

      <div class="dna-tags">

        ${all.map(sportBadge).join("")}

      </div>

      <div class="dna-stats">

        <div>

          <strong>
            ${db.sessions.length}
          </strong>

          <small>
            ${db.sessions.length===1
              ?"Séance"
              :"Séances"}
          </small>

        </div>

        <div>

          <strong>
            ${all.length}
          </strong>

          <small>
            ${all.length===1
              ?"Discipline"
              :"Disciplines"}
          </small>

        </div>

        <div>

          <strong>
            ${hours>0 && hours<1
              ?num(totalSeconds/60)+" min"
              :num(hours)+" h"}
          </strong>

          <small>Entraînement</small>

        </div>

      </div>

    </section>

  `;

}

/* ==========================================
   APERÇU
   ========================================== */

function overview(p){

  const info = completeness(p);

  const all = allDisciplines(p);

  const list = selected(28);

  const minutes = sum(
    list,s=>s.seconds
  )/60;

  return `

    <div class="dna-section">

      <section class="card">

        <div class="row">

          <h2>Mon identité sportive</h2>

          <button
            class="peak-link"
            onclick="peakEditAthlete(1)">

            Modifier →

          </button>

        </div>

        ${line(
          "Objectif principal",
          p.goal
        )}

        ${line(
          "Fréquence habituelle",
          filled(p.frequency)
            ?p.frequency+" / semaine"
            :"À renseigner"
        )}

        ${line(
          "Expérience générale",
          p.experience
        )}

        ${line(
          "Environnement",
          p.places.length
            ?p.places.join(", ")
            :"Non renseigné"
        )}

      </section>

      <section class="card stack">

        <div class="dna-completion">

          <h2>Mon profil</h2>

          <b>${info.pct} %</b>

        </div>

        <div
          class="dna-progress"
          role="progressbar"
          aria-label="Complétude du profil"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="${info.pct}">

          <i style="width:${info.pct}%"></i>

        </div>

        <p class="dna-subtext">

          ${info.count} rubriques renseignées
          sur ${info.total}.
          Cet indicateur concerne uniquement
          les informations de ton profil,
          pas ton niveau sportif.

        </p>

        ${info.missing.length?`

          <details>

            <summary>
              Informations à compléter
            </summary>

            ${info.missing.map(x=>

              line(x.label,"À renseigner")

            ).join("")}

          </details>

          <button
            class="secondary full"
            onclick="peakEditAthlete()">

            Compléter mon profil

          </button>

        `:`

          <div class="dna-note">

            Tes informations sportives principales
            sont renseignées.

          </div>

        `}

      </section>

      <section class="card">

        <div
          class="row"
          style="margin-bottom:8px">

          <h2>Mes disciplines</h2>

          <button
            class="peak-link"
            onclick="peakEditAthlete(1)">

            Gérer →

          </button>

        </div>

        ${all.map(s=>{

          const count = db.sessions.filter(
            item=>item.sport===s
          ).length;

          const level = p.experienceBySport[s];

          return `

            <div class="dna-sport">

              <div>

                ${sportBadge(s)}

                <p
                  style="font-size:12px;
                  margin-top:7px">

                  ${esc(
                    levels.includes(level)
                      ?level
                      :"À préciser"
                  )}

                </p>

              </div>

              <small>

                ${sportNames.includes(s)
                  ?count+
                    (count===1
                      ?" séance"
                      :" séances")
                  :"Profil uniquement"
                }

              </small>

            </div>

          `;

        }).join("")}

      </section>

      <section class="card">

        <h2>Mes habitudes</h2>

        <p
          class="dna-subtext"
          style="margin:8px 0">

          D'après les 28 derniers jours enregistrés.

        </p>

        ${list.length?`

          ${line(
            "Séances enregistrées",
            list.length
          )}

          ${line(
            "Moyenne sur 4 semaines",
            num(list.length/4)+" séances / sem."
          )}

          ${line(
            "Temps total",
            duration(minutes*60)
          )}

          ${line(
            "Durée moyenne",
            duration(minutes*60/list.length)
          )}

          <div style="margin-top:20px">

            <button
              class="peak-link"
              onclick="go('Progression')">

              Explorer ma progression →

            </button>

          </div>

        `:`

          <div class="dna-empty">

            <h3>À toi de jouer.</h3>

            <p>

              Enregistre tes entraînements
              pour observer tes habitudes.

            </p>

            <button
              class="primary"
              onclick="workout()">

              Ajouter une séance

            </button>

          </div>

        `}

      </section>

    </div>

  `;

}

/* ==========================================
   OBJECTIFS
   ========================================== */

function goalsView(p){

  return `

    <div class="dna-section">

      <section class="card stack">

        <div class="row">

          <h2>Ma direction</h2>

          <button
            class="peak-link"
            onclick="peakEditAthlete(3)">

            Modifier →

          </button>

        </div>

        <div class="dna-goal">

          <div class="eyebrow">
            Objectif principal
          </div>

          <h2>${esc(p.goal)}</h2>

        </div>

        ${p.secondaryGoal?`

          <div>

            <div class="eyebrow">
              Objectif secondaire
            </div>

            <h3 style="margin-top:10px">
              ${esc(p.secondaryGoal)}
            </h3>

          </div>

        `:""}

      </section>

      <section class="card stack">

        <h2>Mon défi personnel</h2>

        ${p.personalGoal?`

          <div class="dna-goal">

            <p style="color:var(--text)">
              ${esc(p.personalGoal)}
            </p>

          </div>

          ${p.deadline?line(
            "Échéance",
            niceDate(p.deadline)
          ):""}

          <button
            class="secondary full"
            onclick="peakEditAthlete(3)">

            Modifier mon défi

          </button>

        `:`

          <div class="dna-empty">

            <h3>Donne un cap à ta pratique.</h3>

            <p>

              Définis un objectif qui compte
              pour toi, avec ou sans échéance.

            </p>

            <button
              class="primary"
              onclick="peakEditAthlete(3)">

              Définir mon objectif

            </button>

          </div>

        `}

      </section>

      <div class="dna-note">

        Tes objectifs décrivent tes priorités.
        Ils ne constituent pas une prescription
        d'entraînement.

      </div>

    </div>

  `;

}

/* ==========================================
   PARAMÈTRES
   ========================================== */

function settingsView(p){

  return `

    <div class="dna-section">

      <section class="card stack">

        <div class="dna-setting">

          <div>

            <h2>Informations personnelles</h2>

            <p>

              Identité et personnalisation
              de ton espace.

            </p>

          </div>

          <button
            class="secondary"
            onclick="peakEditAthlete(0)">

            Modifier

          </button>

        </div>

        <details>

          <summary>Mes informations</summary>

          ${line("Prénom ou pseudo",p.name)}

          ${line("Âge",p.age+" ans")}

          ${line(
            "Taille",
            filled(p.height)
              ?p.height+" cm"
              :"Non renseignée"
          )}

          ${line(
            "Masse corporelle",
            filled(p.weight)
              ?p.weight+" kg"
              :"Non renseignée"
          )}

          ${line(
            "Référence physiologique",
            p.referenceSex || "Non renseignée"
          )}

          ${line(
            "Sommeil habituel",
            filled(p.sleep)
              ?p.sleep+" h"
              :"Non renseigné"
          )}

          <button
            class="peak-link"
            style="margin-top:15px"
            onclick="peakEditAthlete(4)">

            Modifier ces informations →

          </button>

        </details>

      </section>

      <section class="card stack">

        <div class="row">

          <h2>Mon environnement</h2>

          <button
            class="peak-link"
            onclick="peakEditAthlete(5)">

            Modifier →

          </button>

        </div>

        <div class="dna-tags">

          ${p.places.length

            ?p.places.map(s=>`

              <span class="dna-tag">
                ${esc(s)}
              </span>

            `).join("")

            :`<small>
                Aucun lieu renseigné.
              </small>`
          }

        </div>

        ${line(
          "Matériel",
          p.equipment || "Non renseigné"
        )}

        ${line(
          "Montre ou capteur",
          p.wearable || "Non renseigné"
        )}

      </section>

      <section class="card stack">

        <h2>Mes données</h2>

        <p>

          Tes informations sont conservées
          localement dans ce navigateur.
          Elles ne sont pas synchronisées
          entre tes appareils.

        </p>

        <button
          class="primary full"
          onclick="backup()">

          Exporter ma sauvegarde

        </button>

        <button
          class="secondary full"
          onclick="restore()">

          Restaurer une sauvegarde

        </button>

        <p class="dna-subtext">

          Une restauration remplace les données
          actuelles. Conserve tes fichiers de
          sauvegarde dans un emplacement privé.

        </p>

      </section>

      <section class="card stack">

        ${logo()}

        <p>
          La science de ton potentiel.
        </p>

        <small>
          Version 0.3.1 · Identity
        </small>

      </section>

    </div>

  `;

}

/* ==========================================
   NOUVELLE PAGE PROFIL
   ========================================== */

window.peakAthleteTab = function(tab){

  if(!["overview","goals","settings"].includes(tab)){
    return;
  }

  athleteTab = tab;

  const content = $("dna-content");

  if(content){

    const p = normalizeProfile(db.profile);

    content.innerHTML = tab==="overview"
      ?overview(p)
      :tab==="goals"
        ?goalsView(p)
        :settingsView(p);

    document.querySelectorAll(
      ".dna-tabs button"
    ).forEach(btn=>{

      const active = btn.dataset.tab===tab;

      btn.classList.toggle(
        "selected",active
      );

      btn.setAttribute(
        "aria-pressed",String(active)
      );

    });

  }

};

profile = function(){

  const p = normalizeProfile(db.profile);

  const tabs = [
    ["overview","Aperçu"],
    ["goals","Objectifs"],
    ["settings","Paramètres"]
  ];

  return `

    <div
      class="dna stack"
      style="--accent:${p.accent}">

      ${identityCard(p)}

      <div
        class="dna-tabs"
        role="group"
        aria-label="Sections du profil">

        ${tabs.map(([id,label])=>`

          <button
            data-tab="${id}"
            class="${athleteTab===id
              ?"selected"
              :""}"
            aria-pressed="${athleteTab===id}"
            onclick="peakAthleteTab('${id}')">

            ${label}

          </button>

        `).join("")}

      </div>

      <div id="dna-content">

        ${athleteTab==="overview"
          ?overview(p)
          :athleteTab==="goals"
            ?goalsView(p)
            :settingsView(p)
        }

      </div>

    </div>

  `;

};

/* ==========================================
   QUESTIONNAIRE INTERACTIF
   ========================================== */

function inputField(
  label,
  id,
  value,
  type="text",
  attrs=""
){

  return `

    <label>

      ${esc(label)}

      <input
        id="${id}"
        type="${type}"
        value="${esc(value)}"
        ${attrs}>

    </label>

  `;

}

function selectField(label,id,list,value){

  return `

    <label>

      ${esc(label)}

      <select id="${id}">

        ${options(list,value)}

      </select>

    </label>

  `;

}

function choice(label,group,index,selected){

  return `

    <button
      type="button"
      class="dna-choice ${selected
        ?"selected"
        :""}"
      aria-pressed="${selected}"
      onclick="peakToggleChoice(
        '${group}',${index},this
      )">

      <span>${esc(label)}</span>

      <i>${selected?"✓":"+"}</i>

    </button>

  `;

}

window.peakToggleChoice = function(
  group,index,button
){

  const sources = {
    sports:sportNames,
    extraSports:extraSports,
    places:environments
  };

  const source = sources[group];

  if(!source || !source[index]){
    return;
  }

  const value = source[index];

  const current = athleteDraft[group];

  const selected = current.includes(value);

  athleteDraft[group] = selected

    ?current.filter(x=>x!==value)

    :[...current,value];

  button.classList.toggle(
    "selected",!selected
  );

  button.setAttribute(
    "aria-pressed",String(!selected)
  );

  button.querySelector("i").textContent =
    selected?"+":"✓";

};

window.peakColor = function(index){

  if(!colors[index]){
    return;
  }

  athleteDraft.accent = colors[index];

  document.querySelectorAll(
    ".dna-color"
  ).forEach((btn,i)=>{

    btn.classList.toggle(
      "selected",i===index
    );

    btn.setAttribute(
      "aria-pressed",String(i===index)
    );

  });

};

/* ==========================================
   CONTENU DES ÉTAPES
   ========================================== */

function wizardBody(){

  const p = athleteDraft;

  if(athleteStep===0){

    return `

      <div>

        <h2>Faisons connaissance.</h2>

        <p style="margin-top:10px">

          Construisons un espace sportif
          qui te ressemble.

        </p>

      </div>

      ${inputField(
        "Prénom ou pseudonyme",
        "dna-name",
        p.name,
        "text",
        'required maxlength="40" autocomplete="given-name"'
      )}

      ${inputField(
        "Âge",
        "dna-age",
        p.age,
        "number",
        'required min="1" max="110" step="1"'
      )}

      <div>

        <h3>Ta couleur de profil</h3>

        <div
          class="dna-colors"
          style="margin-top:17px">

          ${colors.map((c,i)=>`

            <button
              type="button"
              class="dna-color
                ${p.accent===c?"selected":""}"
              style="--chosen:${c}"
              aria-label="Couleur ${[
                "menthe",
                "bleue",
                "violette",
                "orange",
                "dorée"
              ][i]}"
              aria-pressed="${p.accent===c}"
              onclick="peakColor(${i})">
            </button>

          `).join("")}

        </div>

      </div>

    `;

  }

  if(athleteStep===1){

    return `

      <div>

        <h2>Ton univers sportif.</h2>

        <p style="margin-top:10px">

          Sélectionne les disciplines
          qui font partie de ton quotidien.

        </p>

      </div>

      <div class="dna-choice-grid">

        ${sportNames.map((s,i)=>choice(
          s,
          "sports",
          i,
          p.sports.includes(s)
        )).join("")}

      </div>

      <div>

        <h3>Autres disciplines</h3>

        <p
          class="dna-subtext"
          style="margin:8px 0 12px">

          Disponibles dans ton profil.
          Leur suivi détaillé arrivera
          progressivement dans le journal.

        </p>

        ${Object.entries(families)
          .map(([family,list])=>`

          <details>

            <summary>

              ${esc(family)}

              ${list.some(
                x=>p.extraSports.includes(x)
              )?" · sélectionnée":""}

            </summary>

            <div class="dna-choice-grid">

              ${list.map(s=>choice(
                s,
                "extraSports",
                extraSports.indexOf(s),
                p.extraSports.includes(s)
              )).join("")}

            </div>

          </details>

        `).join("")}

      </div>

    `;

  }

  if(athleteStep===2){

    return `

      <div>

        <h2>Ton expérience.</h2>

        <p style="margin-top:10px">

          Tu peux être expérimenté dans
          une discipline et débutant dans
          une autre.

        </p>

      </div>

      ${selectField(
        "Expérience sportive générale",
        "dna-experience",
        levels,
        p.experience
      )}

      ${inputField(
        "Séances habituelles par semaine",
        "dna-frequency",
        p.frequency,
        "number",
        'min="0" max="30" step="1" placeholder="Facultatif"'
      )}

      <h3>Par discipline</h3>

      ${allDisciplines(p).map((s,i)=>

        selectField(
          s,
          "dna-level-"+i,
          levels,
          p.experienceBySport[s] ||
            "À déterminer"
        )

      ).join("")}

    `;

  }

  if(athleteStep===3){

    return `

      <div>

        <h2>Quelle est ta direction ?</h2>

        <p style="margin-top:10px">

          Tes priorités peuvent évoluer.
          Tu pourras les modifier librement.

        </p>

      </div>

      ${selectField(
        "Objectif principal",
        "dna-goal",
        goals,
        p.goal
      )}

      ${selectField(
        "Objectif secondaire",
        "dna-secondary",
        ["Aucun",...goals],
        p.secondaryGoal || "Aucun"
      )}

      <label>

        Mon défi personnel · facultatif

        <textarea
          id="dna-personal"
          maxlength="300"
          placeholder="Ex. : terminer mon premier trail, améliorer ma régularité…">${esc(p.personalGoal)}</textarea>

      </label>

      ${inputField(
        "Échéance facultative",
        "dna-deadline",
        p.deadline,
        "date"
      )}

    `;

  }

  if(athleteStep===4){

    return `

      <div>

        <h2>Quelques repères.</h2>

        <p style="margin-top:10px">

          Toutes les informations de cette
          étape sont facultatives.

        </p>

      </div>

      <div class="grid">

        ${inputField(
          "Taille (cm)",
          "dna-height",
          p.height,
          "number",
          'min="30" max="280" step="any"'
        )}

        ${inputField(
          "Masse corporelle (kg)",
          "dna-weight",
          p.weight,
          "number",
          'min="1" max="500" step="any"'
        )}

      </div>

      ${selectField(
        "Sexe pour les références scientifiques",
        "dna-reference",
        [
          "Non renseigné",
          "Féminin",
          "Masculin"
        ],
        p.referenceSex || "Non renseigné"
      )}

      <p class="dna-subtext">

        Certaines études utilisent des groupes
        de référence distincts. Cette information
        ne sera utile que pour les comparaisons
        compatibles avec leur méthodologie.

      </p>

      ${inputField(
        "Sommeil habituel (heures)",
        "dna-sleep",
        p.sleep,
        "number",
        'min="0" max="24" step="any"'
      )}

      <div class="dna-note">

        Ces données ne sont pas nécessaires
        pour compléter ton profil.
        Elles restent stockées localement.

      </div>

    `;

  }

  if(athleteStep===5){

    return `

      <div>

        <h2>Ton terrain de jeu.</h2>

        <p style="margin-top:10px">

          Où pratiques-tu habituellement
          tes entraînements ?

        </p>

      </div>

      <div class="dna-choice-grid">

        ${environments.map((s,i)=>choice(
          s,
          "places",
          i,
          p.places.includes(s)
        )).join("")}

      </div>

      <label>

        Matériel disponible

        <textarea
          id="dna-equipment"
          maxlength="500"
          placeholder="Haltères, barre de traction, élastiques…">${esc(p.equipment)}</textarea>

      </label>

      ${inputField(
        "Montre ou capteurs · facultatif",
        "dna-wearable",
        p.wearable,
        "text",
        'maxlength="100" placeholder="Modèle de montre ou capteur"'
      )}

      <p class="dna-subtext">

        Cette information décrit ton équipement.
        Aucune connexion automatique à ta montre
        n'est effectuée dans cette version.

      </p>

    `;

  }

  return `

    <div>

      <div class="eyebrow">
        ATHLETE DNA
      </div>

      <h2 style="margin-top:12px">

        Ton profil est prêt.

      </h2>

      <p style="margin-top:10px">

        Voici le début de ton portrait sportif.

      </p>

    </div>

    <div
      class="dna"
      style="--accent:${p.accent}">

      ${identityCard(p)
        .replace(
          /<button[\s\S]*?<\/button>/,
          ""
        )}

    </div>

    <div class="dna-goal">

      <div class="eyebrow">

        Ta priorité

      </div>

      <h2>${esc(p.goal)}</h2>

    </div>

    <p class="dna-subtext">

      Ton niveau sportif sera documenté
      à partir de tes résultats réels.
      Aucune performance fictive
      ne sera ajoutée.

    </p>

  `;

}

/* ==========================================
   AFFICHAGE DU QUESTIONNAIRE
   ========================================== */

function showWizard(){

  const progress = Math.round(
    (athleteStep+1)/7*100
  );

  const html = `

    <form
      id="dna-wizard-form"
      class="dna-wizard">

      <div class="row">

        <div class="dna-step">

          ÉTAPE ${athleteStep+1} / 7

        </div>

        ${!firstCreation?`

          <button
            type="button"
            class="dna-icon-btn"
            onclick="peakCancelAthlete()">

            Annuler

          </button>

        `:""}

      </div>

      <div class="dna-progress">

        <i
          style="width:${progress}%;
          background:var(--mint)">
        </i>

      </div>

      ${wizardBody()}

      <div class="dna-actions">

        ${athleteStep>0?`

          <button
            type="button"
            class="secondary"
            onclick="peakWizardBack()">

            Retour

          </button>

        `:""}

        <button
          type="submit"
          class="primary">

          ${athleteStep===6
            ?"Enregistrer le profil"
            :"Continuer →"}

        </button>

      </div>

      ${!firstCreation && athleteStep<6?`

        <button
          type="button"
          class="secondary full"
          onclick="peakWizardSave()">

          Enregistrer maintenant

        </button>

      `:""}

      ${firstCreation && athleteStep===0?`

        <button
          type="button"
          class="secondary full"
          onclick="restore()">

          Restaurer une sauvegarde

        </button>

      `:""}

    </form>

  `;

  if(firstCreation){

    $("app").innerHTML = `

      <div class="dna-initial">

        <div class="dna-initial-box stack">

          ${logo()}

          <div class="card">

            ${html}

          </div>

        </div>

      </div>

    `;

    window.scrollTo(0,0);

  }else{

    openDialog(html);

  }

  $("dna-wizard-form").onsubmit = e=>{

    e.preventDefault();

    if(!collectStep()){
      return;
    }

    if(athleteStep===6){

      finishWizard();

    }else{

      athleteStep++;

      showWizard();

    }

  };

}

/* ==========================================
   VALIDATION DES INFORMATIONS
   ========================================== */

function collectStep(validateFields=true){

  const p = athleteDraft;

  if(
    validateFields &&
    !$("dna-wizard-form").reportValidity()
  ){
    return false;
  }

  if(athleteStep===0){

    p.name = $("dna-name").value.trim();

    p.age = Number($("dna-age").value);

    if(
      validateFields &&
      (
        !p.name ||
        !Number.isInteger(p.age) ||
        p.age<1 ||
        p.age>110
      )
    ){

      alert("Vérifie ton prénom et ton âge.");

      return false;

    }

  }

  if(athleteStep===1){

    if(
      validateFields &&
      !allDisciplines(p).length
    ){

      alert("Choisis au moins une discipline.");

      return false;

    }

  }

  if(athleteStep===2){

    p.experience =
      $("dna-experience").value;

    p.frequency =
      $("dna-frequency").value;

    allDisciplines(p).forEach((s,i)=>{

      p.experienceBySport[s] =
        $("dna-level-"+i).value;

    });

  }

  if(athleteStep===3){

    p.goal = $("dna-goal").value;

    const secondary =
      $("dna-secondary").value;

    p.secondaryGoal =
      secondary==="Aucun"?"":secondary;

    p.personalGoal =
      $("dna-personal").value.trim();

    p.deadline =
      $("dna-deadline").value;

    if(
      validateFields &&
      p.secondaryGoal===p.goal
    ){

      alert(
        "Choisis deux objectifs différents "+
        "ou sélectionne Aucun."
      );

      return false;

    }

    if(
      validateFields &&
      p.deadline &&
      !p.personalGoal
    ){

      alert(
        "Indique ton défi personnel "+
        "ou retire l'échéance."
      );

      return false;

    }

  }

  if(athleteStep===4){

    p.height = $("dna-height").value;

    p.weight = $("dna-weight").value;

    p.sleep = $("dna-sleep").value;

    const reference =
      $("dna-reference").value;

    p.referenceSex =
      reference==="Non renseigné"
        ?""
        :reference;

  }

  if(athleteStep===5){

    p.equipment =
      $("dna-equipment").value.trim();

    p.wearable =
      $("dna-wearable").value.trim();

  }

  return true;

}

/* ==========================================
   ENREGISTREMENT
   ========================================== */

function finishWizard(){

  const p = normalizeProfile(athleteDraft);

  if(
    !p.name.trim() ||
    !Number.isInteger(p.age) ||
    p.age<1 ||
    p.age>110
  ){

    athleteStep = 0;

    showWizard();

    alert("Vérifie ton identité.");

    return;

  }

  if(!allDisciplines(p).length){

    athleteStep = 1;

    showWizard();

    alert("Choisis au moins une discipline.");

    return;

  }

  if(
    p.secondaryGoal===p.goal ||
    (p.deadline && !p.personalGoal)
  ){

    athleteStep = 3;

    showWizard();

    alert("Vérifie tes objectifs.");

    return;

  }

  const validOptional = (v,min,max)=>
    !filled(v) ||
    (
      Number.isFinite(Number(v)) &&
      Number(v)>=min &&
      Number(v)<=max
    );

  if(
    !validOptional(p.frequency,0,30) ||
    (
      filled(p.frequency) &&
      !Number.isInteger(Number(p.frequency))
    )
  ){

    athleteStep = 2;

    showWizard();

    alert("Vérifie ta fréquence sportive.");

    return;

  }

  if(
    !validOptional(p.height,30,280) ||
    !validOptional(p.weight,1,500) ||
    !validOptional(p.sleep,0,24)
  ){

    athleteStep = 4;

    showWizard();

    alert("Vérifie les valeurs renseignées.");

    return;

  }

  const newData = {

    ...db,

    profile:{
      ...p,
      identityVersion:1
    }

  };

  if(!validate(newData)){

    alert(
      "Les données ne sont pas valides. "+
      "Aucune modification enregistrée."
    );

    return;

  }

  if(!commit(newData)){
    return;
  }

  const created = firstCreation;

  if($("modal").open){
    $("modal").close();
  }

  athleteDraft = null;

  firstCreation = false;

  athleteTab = "overview";

  page = created?"Accueil":"Profil";

  render();

  window.scrollTo(0,0);

  notify(
    created
      ?"Bienvenue dans PEAKLAB"
      :"Profil enregistré ✓"
  );

}

window.peakWizardBack = function(){

  collectStep(false);

  athleteStep = Math.max(
    0,athleteStep-1
  );

  showWizard();

};

window.peakWizardSave = function(){

  if(collectStep()){
    finishWizard();
  }

};

window.peakCancelAthlete = function(){

  athleteDraft = null;

  if($("modal").open){
    $("modal").close();
  }

};

window.peakEditAthlete = function(index=0){

  if(!db.profile){
    return;
  }

  firstCreation = false;

  athleteDraft = normalizeProfile(
    JSON.parse(
      JSON.stringify(db.profile)
    )
  );

  athleteStep =
    Number.isInteger(index) &&
    index>=0 &&
    index<=5
      ?index
      :0;

  showWizard();

};

editProfile = function(){

  peakEditAthlete(0);

};

/* ==========================================
   PREMIÈRE INSCRIPTION
   ========================================== */

onboarding = function(){

  firstCreation = true;

  athleteStep = 0;

  athleteDraft = normalizeProfile({

    name:"",
    age:"",
    sports:[],
    extraSports:[],
    goal:"Devenir polyvalent",
    experience:"À déterminer"

  });

  showWizard();

};

/* ==========================================
   VERSION ET NAVIGATION
   ========================================== */

const signatureRender = render;

render = function(){

  signatureRender();

  const version =
    document.querySelector(".version-label");

  if(version){

    version.textContent =
      "PEAKLAB · IDENTITY 0.3.1";

  }

  const caption =
    document.querySelector(
      ".account-button small"
    );

  if(caption){

    caption.textContent =
      "Mon compte";

  }

};

/* ==========================================
   DÉMARRAGE
   ========================================== */

if(
  db.profile ||
  document.querySelector("#app .welcomeBox")
){

  render();

}

})();
