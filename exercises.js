/* ==========================================
   PEAKLAB — EXERCISE LIBRARY
   Version 1.0 · Bodyweight Exercise Bank
   ========================================== */

(() => {
"use strict";

/* ==========================================
   DONNÉES — BANQUE D'EXERCICES
   ========================================== */

const DIFFICULTY = {
  "Débutant":     { color: "#63e6c9", level: 1 },
  "Intermédiaire":{ color: "#76aeff", level: 2 },
  "Avancé":       { color: "#ffa36c", level: 3 },
  "Expert":       { color: "#f2ce78", level: 4 }
};

const EQUIPMENT = {
  "Poids du corps": { icon: "●", color: "#63e6c9" },
  "Barre de tractions": { icon: "▬", color: "#76aeff" },
  "Banc": { icon: "▤", color: "#b59bff" },
  "Box / Step": { icon: "□", color: "#ffa36c" },
  "Anneaux": { icon: "○", color: "#f2ce78" },
  "Chaise": { icon: "⌐", color: "#97a9c0" }
};

const MUSCLE_GROUPS = {
  "Pectoraux":      { icon: "♥", color: "#ff6b6b", region: "Haut du corps" },
  "Dorsaux":        { icon: "▼", color: "#4ecdc4", region: "Haut du corps" },
  "Épaules":        { icon: "◆", color: "#45b7d1", region: "Haut du corps" },
  "Biceps":         { icon: "●", color: "#96ceb4", region: "Haut du corps" },
  "Triceps":        { icon: "◗", color: "#ffeaa7", region: "Haut du corps" },
  "Abdos":          { icon: "▣", color: "#dda15e", region: "Tronc" },
  "Gainage":        { icon: "▤", color: "#cb997e", region: "Tronc" },
  "Fessiers":       { icon: "◆", color: "#b5838d", region: "Bas du corps" },
  "Quadriceps":     { icon: "▲", color: "#6d6875", region: "Bas du corps" },
  "Ischio-jambiers":{ icon: "▼", color: "#e56b6f", region: "Bas du corps" },
  "Mollets":        { icon: "●", color: "#8e9aaf", region: "Bas du corps" },
  "Hanches":        { icon: "◈", color: "#9d4edd", region: "Bas du corps" }
};

const EXERCISES = [
  // ─── PECTORaux / PUSH ───
  {
    id: "pompes-classiques",
    name: "Pompes classiques",
    description: "Le fondamental des pompes. Travaille les pectoraux, les triceps et le gainage.",
    muscles: ["Pectoraux", "Triceps", "Épaules", "Gainage"],
    primary: "Pectoraux",
    difficulty: "Débutant",
    equipment: ["Poids du corps"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=pompes+classiques+technique",
    steps: [
      "Place tes mains légèrement plus large que les épaules, bras tendus",
      "Corps gainé, ligne droite des tête aux talons",
      "Descends en fléchissant les coudes jusqu'à effleurer le sol",
      "Pousse pour revenir à la position initiale"
    ],
    tips: "Garde les coudes à 45° du corps, ne les ouvre pas à 90°. Serre les fessiers pour le gainage."
  },
  {
    id: "pompes-diamant",
    name: "Pompes diamant",
    description: "Variation des pompes avec les mains rapprochées. Ciblage intense des triceps.",
    muscles: ["Triceps", "Pectoraux", "Épaules"],
    primary: "Triceps",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=pompes+diamant+diamond+pushup",
    steps: [
      "Place tes mains sous ta poitrine, index et pouces formant un losange",
      "Corps gainé en ligne droite",
      "Descends en gardant les coudes collés au corps",
      "Pousse en contractant les triceps"
    ],
    tips: "Les coudes doivent rester près du corps. Si trop difficile, fais-les sur les genoux."
  },
  {
    id: "pompes-inclinees",
    name: "Pompes inclinées (banc)",
    description: "Pompes avec les pieds surélevés sur un banc. Accentue le travail des pectoraux hauts.",
    muscles: ["Pectoraux", "Épaules", "Triceps", "Gainage"],
    primary: "Pectoraux",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps", "Banc"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=incline+pushup+feet+elevated",
    steps: [
      "Place tes pieds sur un banc stable, mains au sol",
      "Corps en ligne droite, gainé",
      "Descends jusqu'à effleurer le sol",
      "Pousse pour remonter"
    ],
    tips: "Plus le banc est haut, plus c'est difficile. Garde le corps gainé en permanence."
  },
  {
    id: "pompes-arcier",
    name: "Pompes archer",
    description: "Pompes unilatérales partielles. Prépare les pompes à une bras.",
    muscles: ["Pectoraux", "Triceps", "Épaules"],
    primary: "Pectoraux",
    difficulty: "Avancé",
    equipment: ["Poids du corps"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=archer+pushup",
    steps: [
      "Écarte large les mains, bras tendus",
      "Descends en pliant un coude, l'autre bras reste tendu",
      "Pousse sur le côté working",
      "Alterne les côtés"
    ],
    tips: "Transferts ton poids sur le bras qui plie. L'autre bras guide le mouvement."
  },

  // ─── DOS / PULL ───
  {
    id: "tractions",
    name: "Tractions",
    description: "Le roi des exercices de tirage. Travaille les dorsaux, biceps et avant-bras.",
    muscles: ["Dorsaux", "Biceps", "Avant-bras", "Gainage"],
    primary: "Dorsaux",
    difficulty: "Intermédiaire",
    equipment: ["Barre de tractions"],
    type: "Pull",
    video: "https://www.youtube.com/results?search_query=tractions+barre+fixe+technique",
    steps: [
      "Attrape la barre à la largeur des épaules, paumes vers l'avant",
      "Pends bras tendus, corps gainé",
      "Tire pour amener ton menton au-dessus de la barre",
      "Descends lentement en contrôle"
    ],
    tips: "Initie le mouvement avec les omoplates (scapula). Évite de balancer le corps."
  },
  {
    id: "tractions-prise-large",
    name: "Tractions prise large",
    description: "Tractions avec une prise large. Ciblage des dorsaux høj.",
    muscles: ["Dorsaux", "Biceps", "Épaules"],
    primary: "Dorsaux",
    difficulty: "Avancé",
    equipment: ["Barre de tractions"],
    type: "Pull",
    video: "https://www.youtube.com/results?search_query=wide+grip+pullup",
    steps: [
      "Attrape la barre très large (2x largeur épaules)",
      "Pends bras tendus",
      "Tire en amenant la poitrine vers la barre",
      "Descends en contrôle"
    ],
    tips: "Prise large = moins de biceps, plus de dorsaux. Amplitude réduite mais densité musculaire max."
  },
  {
    id: "tractions-australiennes",
    name: "Tractions australiennes (table)",
    description: "Tractions horizontales sous une table. Excellent pour débuter les tractions.",
    muscles: ["Dorsaux", "Biceps", "Gainage"],
    primary: "Dorsaux",
    difficulty: "Débutant",
    equipment: ["Barre de tractions", "Table"],
    type: "Pull",
    video: "https://www.youtube.com/results?search_query=australian+pullup+inverted+row",
    steps: [
      "Place-toi sous une table robuste, attrape le bord",
      "Corps gainé en ligne droite, talons au sol",
      "Tire ta poitrine vers la table",
      "Descends en contrôle"
    ],
    tips: "Plus ton corps est horizontal, plus c'est difficile. Parfait pour progresser vers les tractions."
  },
  {
    id: "rowings-haltere",
    name: "Rowing inversé",
    description: "Tirage horizontal sous une barre basse. Travaille tout le dos.",
    muscles: ["Dorsaux", "Biceps", "Fessiers", "Gainage"],
    primary: "Dorsaux",
    difficulty: "Intermédiaire",
    equipment: ["Barre de tractions"],
    type: "Pull",
    video: "https://www.youtube.com/results?search_query=inverted+row+bodyweight",
    steps: [
      "Place une barre à hauteur de hanches dans un rack",
      "Passe sous la barre, attrape-la",
      "Corps gainé, talons au sol",
      "Tire ta poitrine vers la barre"
    ],
    tips: "Garde le corps gainé comme une planche. Ne cambre pas le bas du dos."
  },

  // ─── ÉPAULES ───
  {
    id: "pike-pompes",
    name: "Pompes pike",
    description: "Pompes en position inversée. Ciblage des deltoïdes (épaules).",
    muscles: ["Épaules", "Triceps", "Pectoraux"],
    primary: "Épaules",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=pike+pushup",
    steps: [
      "Pars en position de planche, remonte les fesses vers le ciel",
      "Corps en V inversé, jambes tendues",
      "Descends la tête vers le sol en pliant les coudes",
      "Pousse pour revenir en position haute"
    ],
    tips: "Plus tu remontes les fesses, plus tu travailles les épaules. Garde les jambes tendues."
  },
  {
    id: "pompes-diamant-serrees",
    name: "Pompes serrés",
    description: "Pompes avec mains jointes. Travail intense des triceps.",
    muscles: ["Triceps", "Pectoraux", "Épaules"],
    primary: "Triceps",
    difficulty: "Avancé",
    equipment: ["Poids du corps"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=close+grip+pushup",
    steps: [
      "Place tes mains jointes sous ta poitrine",
      "Corps gainé en ligne droite",
      "Descends en gardant les coudes collés",
      "Pousse en contractant les triceps"
    ],
    tips: "Coudes collés au corps en permanence. Si trop dur, écarte légèrement les mains."
  },

  // ─── JAMBES / QUADRICEPS ───
  {
    id: "squats",
    name: "Squats",
    description: "Le roi des exercices jambe. Travaille quadriceps, fessiers et gainage.",
    muscles: ["Quadriceps", "Fessiers", "Gainage", "Mollets"],
    primary: "Quadriceps",
    difficulty: "Débutant",
    equipment: ["Poids du corps"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=squat+parfait+technique",
    steps: [
      "Pieds à largeur des épaules, pointes légèrement outward",
      "Descends en poussant les fesses vers l'arrière",
      "Genoux suivent la direction des pointes",
      "Descends jusqu'aux cuisses parallèles au sol (ou plus bas)",
      "Remonte en poussant dans les talons"
    ],
    tips: "Garde le dos droit, poitrine ouverte. Les genoux ne doivent pas passer devant les pointes."
  },
  {
    id: "squats-bulgares",
    name: "Squat bulgare",
    description: "Squat unilatéral avec pied arrière surélevé. Excellent pour les jambes.",
    muscles: ["Quadriceps", "Fessiers", "Ischio-jambiers", "Gainage"],
    primary: "Quadriceps",
    difficulty: "Avancé",
    equipment: ["Poids du corps", "Banc"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=bulgarian+split+squat",
    steps: [
      "Place un pied en arrière sur un banc",
      "Descends en fléchissant la jambe avant",
      "Le genou arrière descend vers le sol",
      "Remonte en poussant dans le talon avant"
    ],
    tips: "Garde 80% de ton poids sur la jambe avant. Le genou avant suit la pointe de pied."
  },
  {
    id: "fentes",
    name: "Fentes",
    description: "Exercice unilatéral complet pour les jambes et les fessiers.",
    muscles: ["Quadriceps", "Fessiers", "Ischio-jambiers", "Gainage"],
    primary: "Quadriceps",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=fentes+lunges+technique",
    steps: [
      "Fais un pas en avant avec une jambe",
      "Descends en fléchissant les deux genoux",
      "Le genou arrière frôle le sol",
      "Remonte en poussant dans le talon avant",
      "Alterne les jambes"
    ],
    tips: "Garde le buste droit. Le genou avant ne dépasse pas la pointe de pied."
  },
  {
    id: "squats-pistolet",
    name: "Squat pistolet",
    description: "Squat sur une jambe. Niveau expert, excellent pour l'équilibre et la force.",
    muscles: ["Quadriceps", "Fessiers", "Mollets", "Gainage"],
    primary: "Quadriceps",
    difficulty: "Expert",
    equipment: ["Poids du corps"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=pistol+squat+progressions",
    steps: [
      "Debout sur une jambe, l'autre tendue devant",
      "Descends en fléchissant la jambe d'appui",
      "La jambe tendue monte pour l'équilibre",
      "Descends aussi bas que possible en contrôle",
      "Remonte en poussant dans le talon"
    ],
    tips: "Commence avec les deux mains tendues devant pour l'équilibre. Progression : assistance, puis libre."
  },
  {
    id: "mollets-debout",
    name: "Extensions de mollets",
    description: "Travail isolé des mollets, debout sur pointes.",
    muscles: ["Mollets"],
    primary: "Mollets",
    difficulty: "Débutant",
    equipment: ["Poids du corps", "Marche"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=calf+raises+mollets",
    steps: [
      "Debout, pieds à largeur des hanches",
      "Monte sur la pointe des pieds",
      "Contracte les mollets en haut",
      "Descends lentement en contrôle"
    ],
    tips: "Amplitude maximale : descends jusqu'à sentir l'étirement. Pour plus de difficulté, utilise une marche."
  },

  // ─── ISCHIO-JAMBIERS / FESSIERS ───
  {
    id: "pont-fessiers",
    name: "Pont fessier",
    description: "Exercice isolé des fessiers et ischio-jambiers. Excellent pour le bas du corps.",
    muscles: ["Fessiers", "Ischio-jambiers", "Gainage"],
    primary: "Fessiers",
    difficulty: "Débutant",
    equipment: ["Poids du corps"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=glute+bridge+pont+fessier",
    steps: [
      "Allongé sur le dos, genoux fléchis, pieds au sol",
      "Pousse dans les talons pour soulever le bassin",
      "Contracte les fessiers en haut",
      "Descends lentement"
    ],
    tips: "Ne cambre pas le bas du dos. Contracte les fessiers et garde le gainage."
  },
  {
    id: "pont-fessiers-une-jambe",
    name: "Pont fessier une jambe",
    description: "Version unilatérale du pont fessier. Travail intense des fessiers.",
    muscles: ["Fessiers", "Ischio-jambiers", "Gainage"],
    primary: "Fessiers",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=single+leg+glute+bridge",
    steps: [
      "Allongé sur le dos, un pied au sol, l'autre jambe tendue",
      "Pousse dans le talon au sol pour soulever le bassin",
      "Contracte les fessiers",
      "Descends en contrôle"
    ],
    tips: "Garde le bassin stable, pas de rotation. Contracte fort les fessiers en haut."
  },
  {
    id: "nordiques",
    name: "Curl nordique",
    description: "Exercice avancé pour les ischio-jambiers. Très difficile, très efficace.",
    muscles: ["Ischio-jambiers", "Fessiers"],
    primary: "Ischio-jambiers",
    difficulty: "Expert",
    equipment: ["Poids du corps", "Point fixe"],
    type: "Legs",
    video: "https://www.youtube.com/results?search_query=nordic+hamstring+curl",
    steps: [
      "Agenouillé, pieds coincés sous un meuble fixe",
      "Corps gainé, descends en avant en contrôlant",
      "Attrape-toi avec les mains pour éviter la chute",
      "Pousse pour revenir en position agenouillé"
    ],
    tips: "Exercice très avancé. Commence avec une assistance (élastique, partenaire)."
  },

  // ─── ABDOS / GAINAGE ───
  {
    id: "planche",
    name: "Planche",
    description: "Le fondement du gainage. Travaille toute la sangle abdominale.",
    muscles: ["Gainage", "Abdos", "Épaules", "Fessiers"],
    primary: "Gainage",
    difficulty: "Débutant",
    equipment: ["Poids du corps"],
    type: "Core",
    video: "https://www.youtube.com/results?search_query=planche+gainage+technique",
    steps: [
      "Position de pompes, avant-bras au sol",
      "Corps gainé en ligne droite des tête aux talons",
      "Contracte les abdos et les fessiers",
      "Maintiens la position"
    ],
    tips: "Ne laisse pas le bassin descendre. Respire normalement. Commence avec 20-30 secondes."
  },
  {
    id: "planche-laterale",
    name: "Planche latérale",
    description: "Gainage sur le côté. Travaille les obliques et le gainage latéral.",
    muscles: ["Gainage", "Abdos", "Épaules"],
    primary: "Gainage",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Core",
    video: "https://www.youtube.com/results?search_query=planche+latérale+side+plank",
    steps: [
      "Allongé sur le côté, appui sur l'avant-bras",
      "Lève le bassin pour former une ligne droite",
      "L'autre bras peut être tendu vers le ciel",
      "Maintiens la position"
    ],
    tips: "Garde le corps gainé. Si trop dur, pose le genou au sol. Travaille les deux côtés."
  },
  {
    id: "crunch",
    name: "Crunch",
    description: "Exercice classique pour les abdos. Contraction du grand droit.",
    muscles: ["Abdos"],
    primary: "Abdos",
    difficulty: "Débutant",
    equipment: ["Poids du corps"],
    type: "Core",
    video: "https://www.youtube.com/results?search_query=crunch+abdos+technique",
    steps: [
      "Allongé sur le dos, genoux fléchis, pieds au sol",
      "Mains derrière la tête ou croisées sur la poitrine",
      "Contracte les abdos pour décoller les omoplates",
      "Descends lentement"
    ],
    tips: "Ne tire pas sur la nuque. Le mouvement vient des abdos, pas du cou."
  },
  {
    id: "releve-jambes",
    name: "Relevé de jambes",
    description: "Travail des abdos bas et des fléchisseurs de hanche.",
    muscles: ["Abdos", "Hanches"],
    primary: "Abdos",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Core",
    video: "https://www.youtube.com/results?search_query=leg+raise+abdos+bas",
    steps: [
      "Allongé sur le dos, jambes tendues",
      "Lève les jambes ensemble jusqu'à la verticale",
      "Descends lentement sans toucher le sol",
      "Contrôle le mouvement"
    ],
    tips: "Garde le bas du dos plaqué au sol. Si ça cambre, plie les genoux."
  },
  {
    id: "hollow-body",
    name: "Hollow body hold",
    description: "Gainage avancé. Position en banane, travail complet du centre.",
    muscles: ["Gainage", "Abdos", "Hanches"],
    primary: "Gainage",
    difficulty: "Avancé",
    equipment: ["Poids du corps"],
    type: "Core",
    video: "https://www.youtube.com/results?search_query=hollow+body+hold+gainage",
    steps: [
      "Allongé sur le dos, bras au-dessus de la tête",
      "Lève les omoplates et les jambes en même temps",
      "Corps en forme de banane, seul le bas du dos touche",
      "Maintiens la position"
    ],
    tips: "Plus tu écartes bras et jambes, plus c'est difficile. Garde le bas du dos plaqué."
  },

  // ─── CORPS ENTIER / FULL BODY ───
  {
    id: "burpees",
    name: "Burpees",
    description: "Exercice full body dynamique. Cardio + renforcement.",
    muscles: ["Pectoraux", "Épaules", "Quadriceps", "Gainage", "Mollets"],
    primary: "Corps entier",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Full",
    video: "https://www.youtube.com/results?search_query=burpee+technique+parfaite",
    steps: [
      "Debout, descends en squat",
      "Pose les mains au sol, reverse les pieds en planche",
      "Fais une pompe (optionnel)",
      "Reverse les pieds, remont en squat",
      "Saute en l'air avec les bras levés"
    ],
    tips: "Garde un rythme régulier. Adapte la hauteur du saut à ton niveau."
  },
  {
    id: "mountain-climbers",
    name: "Mountain climbers",
    description: "Grimpeur. Cardio et gainage dynamique.",
    muscles: ["Gainage", "Abdos", "Épaules", "Quadriceps"],
    primary: "Corps entier",
    difficulty: "Intermédiaire",
    equipment: ["Poids du corps"],
    type: "Full",
    video: "https://www.youtube.com/results?search_query=mountain+climbers+technique",
    steps: [
      "Position de planche haute, bras tendus",
      "Porte un genou vers la poitrine",
      "Reverse rapidement et alterne les jambes",
      "Garde le bassin stable"
    ],
    tips: "Commence lentement pour contrôler, puis accélère. Garde les épaules au-dessus des mains."
  },
  {
    id: "pompes-plongeon",
    name: "Pompes plongeon (dips)",
    description: "Dips au poids du corps entre deux supports. Excellent pour les triceps et pectoraux.",
    muscles: ["Triceps", "Pectoraux", "Épaules"],
    primary: "Triceps",
    difficulty: "Avancé",
    equipment: ["Poids du corps", "Banc", "Chaise"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=dips+parallètes+poids+corps",
    steps: [
      "Place deux chaises ou bancs parallèles",
      "Appuie-toi sur les accoudoirs, bras tendus",
      "Descends en fléchissant les coudes",
      "Pousse pour remonter"
    ],
    tips: "Garde les coudes pointés vers l'arrière. Ne descends pas trop bas pour éviter les blessures d'épaule."
  },
  {
    id: "pompes-une-brasse",
    name: "Pompes une bras",
    description: "Pompes sur une seule bras. Niveau expert, force et stabilité maximales.",
    muscles: ["Pectoraux", "Triceps", "Épaules", "Gainage"],
    primary: "Pectoraux",
    difficulty: "Expert",
    equipment: ["Poids du corps"],
    type: "Push",
    video: "https://www.youtube.com/results?search_query=one+arm+pushup+progressions",
    steps: [
      "Écarte large les pieds pour l'équilibre",
      "Une main sur le sol, l'autre dans le dos",
      "Descends en fléchissant le bras d'appui",
      "Pousse pour remonter"
    ],
    tips: "Progression : pompes archer → pompes avec pied surélevé → pompes une bras. Patience !"
  },
  {
    id: "tractions-neutre",
    name: "Tractions prise neutre",
    description: "Tractions avec prise neutres (paumes face à face). Travail des biceps et dorsaux.",
    muscles: ["Dorsaux", "Biceps", "Avant-bras"],
    primary: "Dorsaux",
    difficulty: "Avancé",
    equipment: ["Barre de tractions", "Anneaux"],
    type: "Pull",
    video: "https://www.youtube.com/results?search_query=neutral+grip+pullup+anneaux",
    steps: [
      "Utilise des anneaux ou une barre avec poignées neutres",
      "Paumes face à face",
      "Tire en amenant la poitrine entre les mains",
      "Descends en contrôle"
    ],
    tips: "Prise neutre = plus de biceps, moins de stress sur les poignets. Excellent pour les articulations."
  },
  {
    id: "muscle-up",
    name: "Muscle-up",
    description: "L'exercice ultime de calisthénie. Traction + dip en un mouvement.",
    muscles: ["Dorsaux", "Pectoraux", "Triceps", "Biceps", "Épaules"],
    primary: "Corps entier",
    difficulty: "Expert",
    equipment: ["Barre de tractions"],
    type: "Full",
    video: "https://www.youtube.com/results?search_query=muscle+up+tutorial+progressions",
    steps: [
      "Attrape la barre en traction classique",
      "Tire fort pour amener la poitrine vers la barre",
      "Pendant que tu tires, pousse sur la barre",
      "Passe au-dessus de la barre en position dip",
      "Descends en contrôle"
    ],
    tips: "Nécessite de être capable de faire 10+ tractions strictes et 10+ dips. Progression longue mais possible."
  }
];

/* ==========================================
   ÉTAT LOCAL
   ========================================== */

let exFilter = {
  muscle: "Tous",
  difficulty: "Tous",
  equipment: "Tous",
  type: "Tous",
  search: ""
};

let exView = "list"; // "list" ou "anatomy"
let selectedExercise = null;

/* ==========================================
   STYLES CSS
   ========================================== */

const exStyle = document.createElement("style");
exStyle.textContent = `
.ex-header{
  display:flex;align-items:center;justify-content:space-between;
  gap:16px;flex-wrap:wrap;margin-bottom:8px;
}
.ex-view-toggle{display:flex;gap:8px;}
.ex-view-toggle button{
  padding:10px 18px;border-radius:12px;border:1px solid var(--line);
  background:var(--panel);color:var(--muted);font-weight:600;font-size:14px;
}
.ex-view-toggle button.active{
  background:var(--mint);color:#09251f;border-color:var(--mint);
}
.ex-filters{
  display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));
  gap:12px;padding:18px;background:var(--panel);border:1px solid var(--line);
  border-radius:18px;margin-bottom:20px;
}
.ex-filters label{font-size:12px;}
.ex-filters select,.ex-filters input{
  padding:10px 12px;font-size:14px;min-height:40px;border-radius:10px;
}
.ex-search{grid-column:1/-1;}
.ex-grid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;
}
.ex-card{
  background:var(--panel);border:1px solid var(--line);border-radius:18px;
  padding:18px;cursor:pointer;transition:.18s;display:flex;flex-direction:column;gap:12px;
}
.ex-card:hover{border-color:var(--mint);transform:translateY(-2px);}
.ex-card h3{font-size:16px;line-height:1.3;}
.ex-card .ex-desc{font-size:13px;color:var(--muted);line-height:1.5;flex:1;}
.ex-tags{display:flex;flex-wrap:wrap;gap:6px;}
.ex-tag{
  font-size:11px;font-weight:600;padding:4px 9px;border-radius:8px;
  display:inline-flex;align-items:center;gap:4px;
}
.ex-difficulty{
  display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;
}
.ex-difficulty .dot{width:8px;height:8px;border-radius:50%;}
.ex-equipment{display:flex;flex-wrap:wrap;gap:6px;}
.ex-equip-tag{
  font-size:11px;padding:3px 8px;border-radius:6px;
  background:#1a2b40;color:var(--muted);
}
.ex-anatomy-grid{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px;
}
.ex-muscle-card{
  background:var(--panel);border:1px solid var(--line);border-radius:16px;
  padding:20px 14px;text-align:center;cursor:pointer;transition:.18s;
  display:flex;flex-direction:column;align-items:center;gap:8px;
}
.ex-muscle-card:hover{border-color:var(--mint);transform:translateY(-2px);}
.ex-muscle-card.selected{border-color:var(--mint);background:#123934;}
.ex-muscle-icon{font-size:32px;line-height:1;}
.ex-muscle-name{font-size:13px;font-weight:600;color:var(--text);}
.ex-muscle-region{font-size:11px;color:var(--muted);}
.ex-muscle-count{
  font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;
  background:#1a2b40;color:var(--mint);
}
.ex-modal-video{
  width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;
  background:#0a1424;border:1px solid var(--line);margin-bottom:16px;
  display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;
}
.ex-modal-video .play-btn{
  width:60px;height:60px;border-radius:50%;background:var(--mint);
  display:flex;align-items:center;justify-content:center;font-size:24px;color:#09251f;
  cursor:pointer;transition:.18s;
}
.ex-modal-video .play-btn:hover{transform:scale(1.1);}
.ex-modal-video p{font-size:13px;}
.ex-steps{counter-reset:step;list-style:none;padding:0;margin:12px 0;}
.ex-steps li{
  counter-increment:step;position:relative;padding-left:36px;margin-bottom:12px;
  font-size:14px;line-height:1.6;color:var(--text);
}
.ex-steps li::before{
  content:counter(step);position:absolute;left:0;top:0;
  width:24px;height:24px;border-radius:50%;background:var(--mint);color:#09251f;
  display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;
}
.ex-tips{
  background:#183139;border:1px solid #27514e;padding:14px 16px;border-radius:12px;
  font-size:13px;line-height:1.6;color:#acf1df;margin-top:12px;
}
.ex-tips strong{color:var(--mint);}
.ex-empty{text-align:center;padding:50px 20px;color:var(--muted);}
.ex-empty .icon{font-size:48px;margin-bottom:16px;opacity:.5;}
.ex-count{font-size:13px;color:var(--muted);margin-bottom:16px;}
.ex-count b{color:var(--mint);}
@media(max-width:600px){
  .ex-filters{grid-template-columns:1fr 1fr;}
  .ex-grid{grid-template-columns:1fr;}
  .ex-anatomy-grid{grid-template-columns:repeat(2,1fr);}
}
`;
document.head.appendChild(exStyle);

/* ==========================================
   FONCTIONS UTILITAIRES
   ========================================== */

function getFilteredExercises() {
  return EXERCISES.filter(ex => {
    if (exFilter.muscle !== "Tous" && !ex.muscles.includes(exFilter.muscle)) return false;
    if (exFilter.difficulty !== "Tous" && ex.difficulty !== exFilter.difficulty) return false;
    if (exFilter.equipment !== "Tous" && !ex.equipment.includes(exFilter.equipment)) return false;
    if (exFilter.type !== "Tous" && ex.type !== exFilter.type) return false;
    if (exFilter.search) {
      const q = exFilter.search.toLowerCase();
      if (!ex.name.toLowerCase().includes(q) &&
          !ex.description.toLowerCase().includes(q) &&
          !ex.muscles.some(m => m.toLowerCase().includes(q))) return false;
    }
    return true;
  });
}

function difficultyBadge(diff) {
  const d = DIFFICULTY[diff];
  return `<span class="ex-difficulty">
    <span class="dot" style="background:${d.color}"></span>
    <span style="color:${d.color}">${diff}</span>
  </span>`;
}

function equipmentTags(equipment) {
  return equipment.map(eq => {
    const e = EQUIPMENT[eq] || { icon: "●", color: "#97a9c0" };
    return `<span class="ex-equip-tag">${e.icon} ${eq}</span>`;
  }).join("");
}

function muscleTags(muscles) {
  return muscles.slice(0, 3).map(m => {
    const mg = MUSCLE_GROUPS[m];
    const color = mg ? mg.color : "#97a9c0";
    return `<span class="ex-tag" style="color:${color};background:${color}18">${m}</span>`;
  }).join("");
}

/* ==========================================
   VUES
   ========================================== */

function exercisesListView() {
  const filtered = getFilteredExercises();
  const muscles = ["Tous", ...Object.keys(MUSCLE_GROUPS)];
  const difficulties = ["Tous", ...Object.keys(DIFFICULTY)];
  const equipments = ["Tous", ...Object.keys(EQUIPMENT)];
  const types = ["Tous", "Push", "Pull", "Legs", "Core", "Full"];

  return `
  <div class="ex-header">
    <div>
      <div class="eyebrow">Banque d'exercises</div>
      <h1 style="margin-top:6px">Exercises <span style="color:var(--mint)">poids du corps</span></h1>
      <p style="margin-top:8px">${EXERCISES.length} exercises · Filtrage par muscle, difficulté, équipement</p>
    </div>
    <div class="ex-view-toggle">
      <button class="${exView === 'list' ? 'active' : ''}" onclick="peakExSetView('list')">▤ Liste</button>
      <button class="${exView === 'anatomy' ? 'active' : ''}" onclick="peakExSetView('anatomy')">◉ Anatomie</button>
    </div>
  </div>

  ${exView === 'list' ? `
  <div class="ex-filters">
    <div class="ex-search">
      <label>Rechercher
        <input type="text" placeholder="Nom, muscle, description…" value="${exFilter.search}"
          oninput="peakExFilter('search', this.value)">
      </label>
    </div>
    <label>Muscle principal
      <select onchange="peakExFilter('muscle', this.value)">
        ${muscles.map(m => `<option ${exFilter.muscle === m ? 'selected' : ''}>${m}</option>`).join("")}
      </select>
    </label>
    <label>Difficulté
      <select onchange="peakExFilter('difficulty', this.value)">
        ${difficulties.map(d => `<option ${exFilter.difficulty === d ? 'selected' : ''}>${d}</option>`).join("")}
      </select>
    </label>
    <label>Équipement
      <select onchange="peakExFilter('equipment', this.value)">
        ${equipments.map(e => `<option ${exFilter.equipment === e ? 'selected' : ''}>${e}</option>`).join("")}
      </select>
    </label>
    <label>Type de mouvement
      <select onchange="peakExFilter('type', this.value)">
        ${types.map(t => `<option ${exFilter.type === t ? 'selected' : ''}>${t === 'Tous' ? t : t === 'Push' ? 'Push (poussée)' : t === 'Pull' ? 'Pull (tirage)' : t === 'Legs' ? 'Jambes' : t === 'Core' ? 'Gainage' : 'Full body'}</option>`).join("")}
      </select>
    </label>
  </div>

  <div class="ex-count"><b>${filtered.length}</b> exercise(s) trouvé(s)</div>

  ${filtered.length === 0 ? `
    <div class="ex-empty">
      <div class="icon">⌕</div>
      <p>Aucun exercise ne correspond à tes filtres.</p>
      <button class="secondary" style="margin-top:16px" onclick="peakExResetFilters()">Réinitialiser les filtres</button>
    </div>
  ` : `
  <div class="ex-grid">
    ${filtered.map(ex => `
      <div class="ex-card" onclick="peakExOpen('${ex.id}')">
        <div class="row" style="justify-content:space-between;align-items:flex-start">
          <h3>${ex.name}</h3>
          ${difficultyBadge(ex.difficulty)}
        </div>
        <p class="ex-desc">${ex.description}</p>
        <div class="ex-tags">${muscleTags(ex.muscles)}</div>
        <div class="ex-equipment">${equipmentTags(ex.equipment)}</div>
      </div>
    `).join("")}
  </div>
  `}
  ` : `
  <p style="margin-bottom:20px">Clique sur un groupe musculaire pour voir les exercises correspondants.</p>
  <div class="ex-anatomy-grid">
    ${Object.entries(MUSCLE_GROUPS).map(([name, mg]) => {
      const count = EXERCISES.filter(ex => ex.muscles.includes(name)).length;
      const isSelected = exFilter.muscle === name;
      return `
      <div class="ex-muscle-card ${isSelected ? 'selected' : ''}"
        onclick="peakExFilter('muscle', '${isSelected ? 'Tous' : name}'); peakExSetView('list')">
        <div class="ex-muscle-icon" style="color:${mg.color}">${mg.icon}</div>
        <div class="ex-muscle-name">${name}</div>
        <div class="ex-muscle-region">${mg.region}</div>
        <div class="ex-muscle-count">${count} exo(s)</div>
      </div>
      `;
    }).join("")}
  </div>
  `}
  `;
}

function exerciseDetailModal(ex) {
  const d = DIFFICULTY[ex.difficulty];
  return `
  <div style="margin-bottom:20px">
    <div class="eyebrow">${ex.type === 'Push' ? 'Poussée' : ex.type === 'Pull' ? 'Tirage' : ex.type === 'Legs' ? 'Jambes' : ex.type === 'Core' ? 'Gainage' : 'Full body'}</div>
    <h2 style="margin-top:6px">${ex.name}</h2>
    <p style="margin-top:8px">${ex.description}</p>
  </div>

  <div class="ex-modal-video">
    <div class="play-btn" onclick="window.open('${ex.video}', '_blank')">▶</div>
    <p>Vidéo de démonstration<br><small>(ouvre YouTube)</small></p>
  </div>

  <div class="row" style="gap:12px;margin-bottom:16px">
    ${difficultyBadge(ex.difficulty)}
    <div class="ex-equipment">${equipmentTags(ex.equipment)}</div>
  </div>

  <h3 style="margin-bottom:8px">Muscles travaillés</h3>
  <div class="ex-tags" style="margin-bottom:20px">
    ${ex.muscles.map(m => {
      const mg = MUSCLE_GROUPS[m];
      const color = mg ? mg.color : "#97a9c0";
      const isPrimary = m === ex.primary;
      return `<span class="ex-tag" style="color:${color};background:${color}18;
        ${isPrimary ? 'border:1px solid ' + color : ''}">
        ${isPrimary ? '◆ ' : ''}${m}${isPrimary ? ' (principal)' : ''}
      </span>`;
    }).join("")}
  </div>

  <h3 style="margin-bottom:8px">Exécution</h3>
  <ol class="ex-steps">
    ${ex.steps.map(s => `<li>${s}</li>`).join("")}
  </ol>

  <div class="ex-tips">
    <strong>💡 Conseil :</strong> ${ex.tips}
  </div>

  <div style="margin-top:24px;display:flex;gap:12px;justify-content:flex-end">
    <button class="secondary" onclick="$('modal').close()">Fermer</button>
    <button class="primary" onclick="window.open('${ex.video}', '_blank')">▶ Voir la vidéo</button>
  </div>
  `;
}

/* ==========================================
   EXPOSITION GLOBALE & INTÉGRATION
   ========================================== */

window.exercisesListView = exercisesListView;

window.peakExSetView = function(view) {
  exView = view;
  render();
};

window.peakExFilter = function(key, value) {
  exFilter[key] = value;
  render();
};

window.peakExResetFilters = function() {
  exFilter = { muscle: "Tous", difficulty: "Tous", equipment: "Tous", type: "Tous", search: "" };
  render();
};

window.peakExOpen = function(id) {
  const ex = EXERCISES.find(e => e.id === id);
  if (!ex) return;
  selectedExercise = ex;
  const modal = $("modal");
  modal.innerHTML = exerciseDetailModal(ex);
  modal.showModal();
};

/* ==========================================
   INITIALISATION
   ========================================== */

if (db.profile || document.querySelector("#app .welcomeBox")) {
  render();
}

})();
