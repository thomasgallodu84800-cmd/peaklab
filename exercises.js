/* ==========================================
   PEAKLAB — EXERCISE LIBRARY
   Version 2.0 · 100 bodyweight exercises
   Bank only — no programs created
   ========================================== */

(() => {
"use strict";

/* ==========================================
   RÉFÉRENTIELS
   ========================================== */

const DIFFICULTY = {
  "Débutant":      { color: "#63e6c9", level: 1 },
  "Intermédiaire": { color: "#76aeff", level: 2 },
  "Avancé":        { color: "#ffa36c", level: 3 },
  "Expert":        { color: "#f2ce78", level: 4 }
};

const EQUIPMENT = {
  "Poids du corps":     { icon: "●", color: "#63e6c9" },
  "Barre de tractions": { icon: "▬", color: "#76aeff" },
  "Barres parallèles":  { icon: "⊓", color: "#76aeff" },
  "Banc":               { icon: "▤", color: "#b59bff" },
  "Box / Step":         { icon: "□", color: "#ffa36c" },
  "Anneaux":            { icon: "○", color: "#f2ce78" },
  "Chaise":             { icon: "⌐", color: "#97a9c0" },
  "Table":              { icon: "▭", color: "#97a9c0" },
  "Mur":                { icon: "▮", color: "#97a9c0" },
  "Sac à dos":          { icon: "◆", color: "#b59bff" }
};

const MUSCLE_GROUPS = {
  "Pectoraux":       { icon: "♥", color: "#ff6b6b", region: "Haut du corps" },
  "Dorsaux":         { icon: "▼", color: "#4ecdc4", region: "Haut du corps" },
  "Épaules":         { icon: "◆", color: "#45b7d1", region: "Haut du corps" },
  "Biceps":          { icon: "●", color: "#96ceb4", region: "Haut du corps" },
  "Triceps":         { icon: "◗", color: "#ffeaa7", region: "Haut du corps" },
  "Avant-bras":      { icon: "◔", color: "#a8dadc", region: "Haut du corps" },
  "Abdos":           { icon: "▣", color: "#dda15e", region: "Tronc" },
  "Gainage":         { icon: "▤", color: "#cb997e", region: "Tronc" },
  "Hanches":         { icon: "◈", color: "#9d4edd", region: "Bas du corps" },
  "Fessiers":        { icon: "◆", color: "#b5838d", region: "Bas du corps" },
  "Quadriceps":      { icon: "▲", color: "#6d6875", region: "Bas du corps" },
  "Ischio-jambiers": { icon: "▼", color: "#e56b6f", region: "Bas du corps" },
  "Mollets":         { icon: "●", color: "#8e9aaf", region: "Bas du corps" }
};

const REGIONS = ["Tous", "Haut du corps", "Tronc", "Bas du corps"];
const TYPES = ["Push", "Pull", "Legs", "Core", "Full"];
const TYPE_LABELS = { Push: "Push (poussée)", Pull: "Pull (tirage)", Legs: "Jambes", Core: "Gainage / abdos", Full: "Full body / cardio" };
const SORTS = [
  ["nom", "Nom (A → Z)"],
  ["difficulty", "Difficulté (facile → expert)"],
  ["muscle", "Muscle principal"],
  ["type", "Type de mouvement"]
];

const FAV_KEY = "peaklab-exercices-fav-v1";

/* ==========================================
   BANQUE D'EXERCICES (100)
   ========================================== */

const RAW = [
{id:"pompes-classiques",name:"Pompes classiques",type:"Push",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Pectoraux","Triceps","Épaules","Gainage"],primary:"Pectoraux",description:"Le fondamental des pompes : développé couché au poids du corps, accessible partout.",steps:["Mains légèrement plus large que les épaules, bras tendus.","Corps gainé en ligne droite des tête aux talons.","Descends en fléchissant les coudes jusqu'à effleurer le sol.","Pousse pour revenir à la position de départ."],tips:"Garde les coudes à 45° du corps et serre les fessiers pour tenir le gainage."},
{id:"pompes-genoux",name:"Pompes sur les genoux",type:"Push",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Pectoraux","Triceps","Épaules"],primary:"Pectoraux",description:"Version allégée des pompes pour apprendre le mouvement en confiance.",steps:["Pars en position de pompes mais appuie-toi sur les genoux.","Garde le corps gainé des épaules aux genoux.","Descends la poitrine vers le sol.","Pousse pour remonter."],tips:"Idéal pour débuter ou pour terminer une série quand les bras lâchent."},
{id:"pompes-ecartees",name:"Pompes écartées (wide)",type:"Push",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Pectoraux","Épaules"],primary:"Pectoraux",description:"Pompes avec les mains très écartées pour accentuer le travail pectoral.",steps:["Écarte les mains bien plus large que les épaules.","Descends en gardant les coudes ouverts sur les côtés.","Pousse en contractant les pectoraux."],tips:"Amplitude plus courte mais contraction pectorale maximale en haut du mouvement."},
{id:"pompes-mains-box",name:"Pompes mains surélevées (box)",type:"Push",difficulty:"Débutant",equipment:["Poids du corps","Box / Step"],muscles:["Pectoraux","Triceps","Épaules"],primary:"Pectoraux",description:"Pompes avec les mains sur un support stable pour réduire la charge.",steps:["Place les mains sur une box ou un step stable.","Corps gainé en ligne droite.","Descends la poitrine vers le support.","Pousse pour remonter."],tips:"Plus le support est haut, plus c'est facile. Parfait pour progresser vers les pompes au sol."},
{id:"pompes-diamant",name:"Pompes diamant",type:"Push",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Triceps","Pectoraux","Épaules"],primary:"Triceps",description:"Mains rapprochées en losange pour cibler les triceps.",steps:["Place les mains sous la poitrine, index et pouces formant un losange.","Corps gainé, descends en gardant les coudes collés au corps.","Pousse en contractant les triceps."],tips:"Si c'est trop dur, écarte légèrement les mains ou fais-les sur les genoux."},
{id:"pompes-tempo",name:"Pompes tempo 3 secondes",type:"Push",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Pectoraux","Triceps","Gainage"],primary:"Pectoraux",description:"Pompes avec descente lente de 3 secondes pour maximiser la tension.",steps:["Pars en position de pompes classique.","Descends très lentement pendant 3 secondes.","Remonte de façon explosive ou contrôlée."],tips:"La phase excentrique lente augmente fortement le travail musculaire sans charger."},
{id:"pompes-spiderman",name:"Pompes spiderman",type:"Push",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Pectoraux","Abdos","Épaules"],primary:"Pectoraux",description:"Pompes où le genou rejoint le coude pour travailler aussi les obliques.",steps:["Descends en pompes classique.","À mi-descente, rapproche un genou vers le coude du même côté.","Remonte en alternant les côtés à chaque répétition."],tips:"Garde le bassin stable et le gainage actif pendant la rotation."},
{id:"pompes-pike",name:"Pompes pike",type:"Push",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Épaules","Triceps","Pectoraux"],primary:"Épaules",description:"Pompes en V inversé qui déplacent la charge sur les deltoïdes.",steps:["Pars en planche puis remonte les fesses vers le ciel en V inversé.","Jambes tendues, descends la tête vers le sol en pliant les coudes.","Pousse pour revenir en position haute."],tips:"Plus tu remontes les fesses, plus tu travailles les épaules."},
{id:"pompes-pieds-banc-corr",name:"Pompes déclinêes (pieds sur banc)",type:"Push",difficulty:"Intermédiaire",equipment:["Poids du corps","Banc"],muscles:["Pectoraux","Épaules","Triceps","Gainage"],primary:"Pectoraux",description:"Pompes avec les pieds surélevés sur un banc pour cibler le haut des pectoraux et les deltoïdes antérieurs.",steps:["Place les pieds sur un banc stable, mains au sol.","Corps gainé en ligne droite, descends la poitrine vers le sol.","Pousse pour remonter en contractant les pectoraux."],tips:"Plus le banc est haut, plus c'est difficile. Garde le gainage en permanence."},
{id:"pompes-mains-banc",name:"Pompes mains surélevées (banc)",type:"Push",difficulty:"Avancé",equipment:["Poids du corps","Banc"],muscles:["Épaules","Triceps","Pectoraux"],primary:"Épaules",description:"Pompes avec les mains surélevées sur un banc : développement des deltoïdes.",steps:["Place les mains sur un banc stable, pieds au sol loin devant.","Corps gainé, descends la tête entre les mains.","Pousse pour revenir en position haute."],tips:"Variante exigeante pour les épaules ; réduis l'angle si tu perds le gainage."},
{id:"pompes-archer",name:"Pompes archer",type:"Push",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Pectoraux","Triceps","Épaules"],primary:"Pectoraux",description:"Pompes unilatérales partielles, grande étape vers la pompe une bras.",steps:["Écarte large les mains, bras tendus.","Descends en pliant un coude pendant que l'autre bras reste tendu.","Pousse sur le côté qui travaille puis alterne."],tips:"Transfère ton poids sur le bras qui plie ; l'autre bras guide le mouvement."},
{id:"pompes-serrees",name:"Pompes serrées (close grip)",type:"Push",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Triceps","Pectoraux","Épaules"],primary:"Triceps",description:"Pompes avec les mains jointes pour un travail intense des triceps.",steps:["Place les mains jointes sous la poitrine.","Descends en gardant les coudes collés au corps.","Pousse en contractant fort les triceps."],tips:"Coudes collés en permanence ; si trop dur, écarte un peu les mains."},
{id:"pompes-explosives",name:"Pompes explosives (clap)",type:"Push",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Pectoraux","Triceps","Épaules"],primary:"Pectoraux",description:"Pompes avec impulsion pour décoller les mains et claquer des mains.",steps:["Descends en pompes classique.","Pousse suffisamment fort pour quitter le sol.","Claque des mains puis réceptionne en douceur."],tips:"Réceptionne sur des bras légèrement fléchis pour absorber le choc."},
{id:"pompes-rotation",name:"Pompes avec rotation (renegade)",type:"Push",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Pectoraux","Gainage","Épaules"],primary:"Pectoraux",description:"Pompes avec rotation du buste pour travailler gainage et stabilité.",steps:["Fais une pompe classique.","En haut, tourne le buste et lève un bras vers le ciel.","Reviens au centre et alterne les côtés."],tips:"Garde le bassin stable : c'est le gainage qui empêche la rotation parasite."},
{id:"pompes-typewriter",name:"Pompes typewriter",type:"Push",difficulty:"Expert",equipment:["Poids du corps"],muscles:["Triceps","Pectoraux","Épaules"],primary:"Triceps",description:"Pompes où l'on glisse latéralement d'une main à l'autre.",steps:["Pars en pompes avec les mains rapprochées.","Descends sur une main en glissant l'autre vers le côté.","Pousse pour revenir au centre puis alterne."],tips:"Mouvement lent et contrôlé ; garde le bassin gainé pendant le glissement."},
{id:"pompes-une-bras",name:"Pompes une bras",type:"Push",difficulty:"Expert",equipment:["Poids du corps"],muscles:["Pectoraux","Triceps","Épaules","Gainage"],primary:"Pectoraux",description:"Pompes sur une seule bras : force et stabilité maximales.",steps:["Écarte large les pieds pour l'équilibre.","Une main au sol, l'autre dans le dos.","Descends en fléchissant le bras d'appui.","Pousse pour remonter."],tips:"Progression : pompes archer puis pompe une bras assistée. Patience et régularité."},
{id:"pompes-anneaux",name:"Pompes aux anneaux",type:"Push",difficulty:"Avancé",equipment:["Poids du corps","Anneaux"],muscles:["Pectoraux","Épaules","Triceps","Gainage"],primary:"Pectoraux",description:"Pompes sur anneaux instables qui recrutent tout le haut du corps.",steps:["Tiens les anneaux au niveau de la poitrine, bras tendus.","Corps gainé, descends en fléchissant les coudes.","Pousse en gardant les anneaux stables."],tips:"Travaille la stabilité des épaules ; réduis l'amplitude si les anneaux oscillent trop."},
{id:"dips-chaises",name:"Dips entre deux chaises",type:"Push",difficulty:"Avancé",equipment:["Poids du corps","Chaise"],muscles:["Triceps","Pectoraux","Épaules"],primary:"Triceps",description:"Dips au poids du corps entre deux supports pour les triceps et pectoraux.",steps:["Place deux chaises stables parallèles, maintiens-toi sur les assises.","Bras tendus, descends en fléchissant les coudes.","Pousse pour remonter sans décoller les épaules."],tips:"Ne descends pas trop bas pour protéger les épaules ; garde les coudes vers l'arrière."},
{id:"dips-paralleles",name:"Dips barres parallèles",type:"Push",difficulty:"Intermédiaire",equipment:["Poids du corps","Barres parallèles"],muscles:["Triceps","Pectoraux","Épaules"],primary:"Triceps",description:"Le dip classique aux barres parallèles, référence pour triceps et pectoraux.",steps:["Tiens-toi sur les barres, bras tendus, épaules basses.","Descends en fléchissant les coudes jusqu'à un angle confortable.","Pousse pour revenir en position haute."],tips:"Corps légèrement penché en avant = plus de pectoraux ; plus vertical = plus de triceps."},
{id:"pompes-pseudo-planche",name:"Pompes pseudo planche",type:"Push",difficulty:"Expert",equipment:["Poids du corps"],muscles:["Épaules","Triceps","Gainage"],primary:"Épaules",description:"Développé épaules au sol, variante très avancée des pompes.",steps:["Pars en planche puis avance les pieds pour rapprocher les hanches des mains.","Descends la tête vers le sol en pliant les coudes.","Pousse pour revenir en position haute."],tips:"Réservé aux très avancés ; gainage et mobilité des épaules indispensables."},
{id:"tractions-classiques",name:"Tractions classiques",type:"Pull",difficulty:"Intermédiaire",equipment:["Barre de tractions"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Le roi des exercices de tirage au poids du corps.",steps:["Attrape la barre à la largeur des épaules, paumes vers l'avant.","Pends bras tendus, corps gainé.","Tire pour amener le menton au-dessus de la barre.","Descends lentement en contrôle."],tips:"Initie le mouvement avec les omoplates et évite de balancer le corps."},
{id:"tractions-large",name:"Tractions prise large",type:"Pull",difficulty:"Avancé",equipment:["Barre de tractions"],muscles:["Dorsaux","Biceps","Épaules"],primary:"Dorsaux",description:"Tractions avec une prise large pour maximiser le travail des dorsaux.",steps:["Attrape la barre plus large que les épaules.","Pends bras tendus, corps gainé.","Tire en amenant la poitrine vers la barre.","Descends en contrôle."],tips:"Prise large = moins de biceps, plus de dorsaux ; amplitude réduite mais dense."},
{id:"tractions-supination",name:"Tractions supination (underhand)",type:"Pull",difficulty:"Intermédiaire",equipment:["Barre de tractions"],muscles:["Biceps","Dorsaux","Avant-bras"],primary:"Biceps",description:"Tractions paumes vers toi pour accentuer le travail des biceps.",steps:["Attrape la barre paumes vers toi, mains à largeur d'épaule.","Tire en contractant les biceps.","Descends lentement en contrôle."],tips:"Garde les coudes près du corps pour maximiser la contraction bicipitale."},
{id:"tractions-neutre",name:"Tractions prise neutre",type:"Pull",difficulty:"Avancé",equipment:["Barre de tractions","Anneaux"],muscles:["Dorsaux","Biceps","Avant-bras"],primary:"Dorsaux",description:"Tractions avec les paumes face à face, plus doux pour les poignets.",steps:["Utilise des anneaux ou des poignées neutres.","Paumes face à face, tire la poitrine entre les mains.","Descends en contrôle."],tips:"Prise neutre = plus de biceps et moins de stress sur les poignets."},
{id:"tractions-marteau",name:"Tractions marteau",type:"Pull",difficulty:"Intermédiaire",equipment:["Anneaux","Barre de tractions"],muscles:["Biceps","Dorsaux"],primary:"Biceps",description:"Tractions avec prise marteau pour travailler les biceps et les avant-bras.",steps:["Attrape avec les paumes face à face comme un marteau.","Tire en gardant les poignets neutres.","Descends en contrôle."],tips:"Excellente pour les articulations si la prise classique irrite les poignets."},
{id:"tractions-anneaux",name:"Tractions aux anneaux",type:"Pull",difficulty:"Avancé",equipment:["Anneaux"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Tractions sur anneaux instables pour le dos et la stabilité des épaules.",steps:["Attrape les anneaux à hauteur de hanches puis monte.","Tire en gardant les anneaux stables près du corps.","Descends en contrôle."],tips:"Travaille la stabilité scapulaire ; réduis l'amplitude si les anneaux oscillent."},
{id:"tractions-une-bras",name:"Tractions une bras",type:"Pull",difficulty:"Expert",equipment:["Barre de tractions"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Tractions sur un seul bras, niveau très avancé de force de tirage.",steps:["Attrape la barre d'une main, l'autre derrière le dos.","Tire en gardant le corps stable.","Descends en contrôle puis alterne."],tips:"Progression : tractions classiques lourdes puis une bras assistée."},
{id:"tractions-archer",name:"Tractions archer",type:"Pull",difficulty:"Expert",equipment:["Barre de tractions"],muscles:["Dorsaux","Biceps"],primary:"Dorsaux",description:"Tractions unilatérales partielles, étape vers la traction une bras.",steps:["Attrape la barre large.","Tire en pliant un coude pendant que l'autre bras reste tendu.","Pousse sur le côté qui travaille puis alterne."],tips:"Transfère ton poids sur le bras qui plie pour charger correctement."},
{id:"tractions-kipping",name:"Tractions kipping",type:"Pull",difficulty:"Expert",equipment:["Barre de tractions"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Tractions dynamiques avec élan du corps, courant en CrossFit.",steps:["Pars en suspension active.","Balance les hanches pour créer l'élan.","Passe la poitrine au-dessus de la barre en contrôle."],tips:"Technique avancée : maîtrise d'abord les tractions strictes et la mobilité des hanches."},
{id:"tractions-lestees",name:"Tractions lestées (sac à dos)",type:"Pull",difficulty:"Avancé",equipment:["Barre de tractions","Sac à dos"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Tractions avec un sac à dos pour augmenter la charge progressive.",steps:["Porte un sac à dos lesté dans les hanches ou les pieds.","Fais des tractions strictes avec cette charge.","Descends en contrôle."],tips:"Augmente la charge par petits paliers pour préserver la technique."},
{id:"tractions-australiennes",name:"Tractions australiennes (table)",type:"Pull",difficulty:"Débutant",equipment:["Table","Barre de tractions"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Tirage horizontal sous une table pour débuter vers les tractions.",steps:["Passe sous une table robuste et attrape le bord.","Corps gainé en ligne droite, talons au sol.","Tire la poitrine vers la table.","Descends en contrôle."],tips:"Plus ton corps est horizontal, plus c'est difficile."},
{id:"rowing-inverse",name:"Rowing inversé (barre basse)",type:"Pull",difficulty:"Intermédiaire",equipment:["Barre de tractions"],muscles:["Dorsaux","Biceps","Fessiers","Gainage"],primary:"Dorsaux",description:"Tirage horizontal sous une barre basse pour travailler tout le dos.",steps:["Place une barre stable à hauteur de hanches.","Passe dessous et attrape-la.","Corps gainé, talons au sol, tire la poitrine vers la barre."],tips:"Garde le corps gainé comme une planche, sans cambrer le bas du dos."},
{id:"rowing-une-bras",name:"Rowing inversé une bras",type:"Pull",difficulty:"Avancé",equipment:["Barre de tractions","Table"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Rowing horizontal unilatéral pour le dos et la stabilité.",steps:["Installe-toi sous une barre ou un bord de table stable.","Une main attrape le support, l'autre derrière le dos.","Tire la poitrine vers le support en gardant le bassin stable."],tips:"Garde les hanches de niveau pour éviter la rotation du buste."},
{id:"australiennes-pieds-sureles",name:"Australiennes pieds surélevés",type:"Pull",difficulty:"Avancé",equipment:["Table","Banc"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Tractions australiennes avec les pieds sur un banc pour augmenter la difficulté.",steps:["Place les pieds sur un banc sous une table solide.","Attrape le bord et gains le corps.","Tire la poitrine vers la table en contrôle."],tips:"Plus les pieds sont hauts, plus la charge sur le dos augmente."},
{id:"australiennes-tempo",name:"Australiennes tempo lentes",type:"Pull",difficulty:"Intermédiaire",equipment:["Table"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Tractions australiennes avec descente de 3 secondes pour plus de tension.",steps:["Pars en traction australienne sous une table.","Descends très lentement pendant 3 secondes.","Tire pour remonter de façon contrôlée."],tips:"La descente lente renforce le dos sans ajouter de charge externe."},
{id:"ring-rows",name:"Ring rows (anneaux)",type:"Pull",difficulty:"Intermédiaire",equipment:["Anneaux"],muscles:["Dorsaux","Biceps","Gainage"],primary:"Dorsaux",description:"Rowing horizontal sur anneaux pour le dos avec travail de stabilité.",steps:["Tiens les anneaux au niveau des hanches.","Corps gainé en diagonale, talons au sol.","Tire la poitrine vers les anneaux en les gardant stables."],tips:"Les anneaux recrutent les stabilisateurs des épaules en plus du dos."},
{id:"dead-hang",name:"Dead hang (suspension active)",type:"Pull",difficulty:"Débutant",equipment:["Barre de tractions"],muscles:["Dorsaux","Épaules","Gainage"],primary:"Dorsaux",description:"Suspension passive ou active à la barre pour les épaules, les avant-bras et le dos.",steps:["Attrape la barre bras tendus.","Laisse les épaules s'abaisser ou active-les en haut.","Tiens la position en respirant calmement."],tips:"Bonne base pour la santé des épaules et la préhension avant les tractions."},
{id:"scapular-pullup",name:"Scapular pull-up",type:"Pull",difficulty:"Intermédiaire",equipment:["Barre de tractions"],muscles:["Dorsaux","Épaules"],primary:"Dorsaux",description:"Tractions scapulaires pour activer les omoplates avant la traction complète.",steps:["Pends bras tendus à la barre.","Sans plier les coudes, rapproche les omoplates pour monter les épaules.","Relâche pour redescendre les omoplates."],tips:"Excellente pour apprendre à initier la traction avec le dos."},
{id:"toes-to-bar",name:"Toes to bar",type:"Pull",difficulty:"Avancé",equipment:["Barre de tractions"],muscles:["Abdos","Hanches","Dorsaux"],primary:"Abdos",description:"Relevé des pointes vers la barre en suspension, gainage et hanches.",steps:["Pends à la barre bras tendus.","Releve les jambes tendues pour toucher la barre avec les pointes.","Redescends en contrôle."],tips:"Initie le mouvement avec les abdos, pas avec un balancement des jambes."},
{id:"hanging-knee-raise",name:"Hanging knee raise",type:"Pull",difficulty:"Intermédiaire",equipment:["Barre de tractions"],muscles:["Abdos","Hanches","Gainage"],primary:"Abdos",description:"Relevé des genoux à la barre pour les abdos bas et les fléchisseurs de hanche.",steps:["Pends à la barre bras tendus.","Releve les genoux vers la poitrine en contractant les abdos.","Redescends lentement."],tips:"Garde le bassin stable et évite de balancer le corps."},
{id:"squat-classique",name:"Squat classique",type:"Legs",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Gainage","Mollets"],primary:"Quadriceps",description:"Le roi des exercices jambe au poids du corps.",steps:["Pieds à largeur d'épaules, pointes légèrement ouvertes.","Descends en poussant les fesses vers l'arrière.","Genoux suivent la direction des pointes.","Descends jusqu'aux cuisses parallèles au sol puis remonte."],tips:"Garde le dos droit et pousse dans les talons pour remonter."},
{id:"squat-sumo",name:"Squat sumo",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Hanches"],primary:"Quadriceps",description:"Squat jambe écartées qui cible davantage les fessiers et l'intérieur des cuisses.",steps:["Écarte large les pieds, pointes vers l'extérieur.","Descends en gardant le dos droit.","Remonte en contractant les fessiers."],tips:"Garde les genoux dans l'axe des pointes de pieds."},
{id:"box-squat",name:"Box squat",type:"Legs",difficulty:"Débutant",equipment:["Box / Step"],muscles:["Quadriceps","Fessiers","Gainage"],primary:"Quadriceps",description:"Squat vers une box pour apprendre la profondeur et le contrôle.",steps:["Place une box stable derrière toi.","Descends jusqu'à effleurer la box.","Remonte en poussant dans les talons."],tips:"Parfait pour débuter ou pour garantir une profondeur régulière."},
{id:"wall-sit",name:"Wall sit (chaise murale)",type:"Legs",difficulty:"Débutant",equipment:["Mur"],muscles:["Quadriceps","Fessiers"],primary:"Quadriceps",description:"Position assise contre un mur pour la résistance des quadriceps.",steps:["Dos contre un mur, descends jusqu'à des cuisses parallèles au sol.","Genoux à 90 degrés.","Tiens la position en respirant."],tips:"Plus tu descends bas, plus c'est dur ; garde le dos plaqué au mur."},
{id:"wall-sit-une-jambe",name:"Wall sit une jambe",type:"Legs",difficulty:"Avancé",equipment:["Mur"],muscles:["Quadriceps","Fessiers","Gainage"],primary:"Quadriceps",description:"Wall sit unilatéral pour une charge maximale sur une jambe.",steps:["Prends la position wall sit classique.","Tends une jambe devant toi.","Tiens la position sur l'autre jambe."],tips:"Garde le bassin de niveau pour ne pas te pencher du côté de la jambe tendue."},
{id:"fentes-avant",name:"Fentes avant",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Ischio-jambiers","Gainage"],primary:"Quadriceps",description:"Fentes vers l'avant pour les jambes et les fessiers en unilatéral.",steps:["Fais un pas en avant avec une jambe.","Descends en fléchissant les deux genoux.","Le genou arrière frôle le sol.","Remonte en poussant dans le talon avant."],tips:"Garde le buste droit et le genou avant dans l'axe de la pointe de pied."},
{id:"fentes-arriere",name:"Fentes arrière",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Ischio-jambiers"],primary:"Quadriceps",description:"Fentes vers l'arrière, plus doux pour les genoux et excellent pour l'équilibre.",steps:["Fais un pas en arrière avec une jambe.","Descends verticalement en fléchissant les genoux.","Remonte en poussant dans le pied avant."],tips:"Contrôle bien la descente ; la jambe avant fait tout le travail."},
{id:"fentes-laterales",name:"Fentes latérales",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Hanches","Quadriceps","Fessiers"],primary:"Hanches",description:"Fentes sur le côté pour mobiliser les hanches et l'intérieur des cuisses.",steps:["Fais un grand pas sur le côté.","Plie la jambe du côté et gardes l'autre tendue.","Pousse pour revenir au centre."],tips:"Garde la jambe tendue bien tendue et le pied à plat."},
{id:"fentes-rotation",name:"Fentes avec rotation du buste",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Quadriceps","Hanches","Abdos"],primary:"Quadriceps",description:"Fentes avec rotation du tronc pour ajouter mobilité et gainage.",steps:["Pars en fente avant.","En bas de la fente, tourne le buste vers la jambe avant.","Reviens au centre et alterne."],tips:"La rotation vient du tronc gainé, pas d'un pivot brutal du genou."},
{id:"fentes-sautes",name:"Fentes sautées",type:"Legs",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Mollets"],primary:"Quadriceps",description:"Fentes dynamiques avec changement de jambe en saut.",steps:["Pars en position de fente.","Pousse pour sauter et changer de jambe en l'air.","Réceptionne en fente de l'autre côté."],tips:"Réceptionne souple sur des genoux fléchis pour protéger les articulations."},
{id:"squat-bulgare",name:"Squat bulgare",type:"Legs",difficulty:"Avancé",equipment:["Banc","Poids du corps"],muscles:["Quadriceps","Fessiers","Ischio-jambiers","Gainage"],primary:"Quadriceps",description:"Squat unilatéral avec le pied arrière surélevé sur un banc.",steps:["Place un pied en arrière sur un banc stable.","Descends en fléchissant la jambe avant.","Le genou arrière descend vers le sol.","Remonte en poussant dans le talon avant."],tips:"Garde 80% du poids sur la jambe avant."},
{id:"squat-pistolet",name:"Squat pistolet",type:"Legs",difficulty:"Expert",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Mollets","Gainage"],primary:"Quadriceps",description:"Squat sur une jambe, niveau expert d'équilibre et de force.",steps:["Debout sur une jambe, l'autre tendue devant.","Descends en fléchissant la jambe d'appui.","La jambe tendue monte pour l'équilibre.","Remonte en poussant dans le talon."],tips:"Commence avec les mains tendues devant puis progresse vers le pistolet libre."},
{id:"jump-squat",name:"Jump squat",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Mollets"],primary:"Quadriceps",description:"Squat avec saut vertical pour la puissance des jambes.",steps:["Descends en squat classique.","Pousse fort pour sauter verticalement.","Réceptionne en squat amorti."],tips:"Réceptionne sur des genoux fléchis et des pointes de pieds souples."},
{id:"step-up-box",name:"Step up sur box",type:"Legs",difficulty:"Intermédiaire",equipment:["Box / Step"],muscles:["Quadriceps","Fessiers","Mollets"],primary:"Quadriceps",description:"Montée sur une box avec une jambe pour le travail unilatéral.",steps:["Place un pied bien à plat sur une box stable.","Pousse dans ce pied pour monter.","Descends en contrôle et alterne."],tips:"Garde le genou de la jambe d'appui dans l'axe de la pointe de pied."},
{id:"pont-fessier",name:"Pont fessier",type:"Legs",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Fessiers","Ischio-jambiers","Gainage"],primary:"Fessiers",description:"Exercice isolé des fessiers et ischio-jambiers, au sol.",steps:["Allongé sur le dos, genoux fléchis, pieds au sol.","Pousse dans les talons pour soulever le bassin.","Contracte les fessiers en haut.","Descends lentement."],tips:"Ne cambre pas le bas du dos ; contracte les fessiers en haut."},
{id:"pont-une-jambe",name:"Pont fessier une jambe",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Fessiers","Ischio-jambiers","Gainage"],primary:"Fessiers",description:"Version unilatérale du pont fessier pour les fessiers.",steps:["Allongé sur le dos, un pied au sol, l'autre jambe tendue.","Pousse dans le talon au sol pour soulever le bassin.","Contracte les fessiers puis redescends."],tips:"Garde le bassin stable sans rotation du côté de la jambe tendue."},
{id:"pont-pieds-box",name:"Pont fessier pieds sur box",type:"Legs",difficulty:"Avancé",equipment:["Box / Step"],muscles:["Fessiers","Ischio-jambiers"],primary:"Fessiers",description:"Pont fessier avec les pieds surélevés pour accentuer les ischio-jambiers.",steps:["Allongé sur le dos, talons ou pieds sur une box.","Pousse pour soulever le bassin.","Contracte les fessiers et les ischio en haut."],tips:"Plus les pieds sont hauts, plus les ischio-jambiers sont sollicités."},
{id:"curl-nordique",name:"Curl nordique",type:"Legs",difficulty:"Expert",equipment:["Poids du corps"],muscles:["Ischio-jambiers","Fessiers"],primary:"Ischio-jambiers",description:"Exercice avancé pour les ischio-jambiers, très exigeant.",steps:["Agenouillé, pieds coincés sous un meuble fixe.","Corps gainé, descends en avant en contrôlant.","Attrape-toi avec les mains pour éviter la chute.","Pousse pour revenir en position agenouillé."],tips:"Commence avec une assistance (élastique ou partenaire) et progresse graduellement."},
{id:"good-morning",name:"Good morning au poids du corps",type:"Legs",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Ischio-jambiers","Fessiers","Gainage"],primary:"Ischio-jambiers",description:"Charnière de hanche au poids du corps pour l'arrière des cuisses.",steps:["Debout, mains derrière la tête ou croisées sur la poitrine.","Pousse les fesses vers l'arrière en gardant le dos neutre.","Descends jusqu'à sentir l'étirement des ischio.","Remonte en contractant les fessiers."],tips:"Le dos reste neutre : le mouvement vient des hanches, pas du dos arrondi."},
{id:"mollets-debout",name:"Extensions de mollets debout",type:"Legs",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Mollets"],primary:"Mollets",description:"Travail isolé des mollets debout sur pointes.",steps:["Debout, pieds à largeur des hanches.","Monte sur la pointe des pieds.","Contracte les mollets en haut.","Descends lentement en contrôle."],tips:"Utilise une amplitude maximale pour sentir l'étirement en bas."},
{id:"mollets-box",name:"Mollets sur box ou marche",type:"Legs",difficulty:"Intermédiaire",equipment:["Box / Step"],muscles:["Mollets"],primary:"Mollets",description:"Extensions de mollets avec la pointe des pieds en contre-bas pour plus d'amplitude.",steps:["Place l'avant des pieds sur une marche ou une box.","Laisse les talons descendre sous le niveau du support.","Monte sur les pointes puis redescends."],tips:"L'amplitude supplémentaire étire davantage les mollets."},
{id:"mollets-une-jambe",name:"Mollets une jambe",type:"Legs",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Mollets"],primary:"Mollets",description:"Extensions de mollets sur une jambe pour maximiser la charge.",steps:["Appuie-toi si besoin pour l'équilibre.","Monte sur la pointe d'une jambe.","Descends lentement en contrôle."],tips:"Garde le genou stable et contracte fort le mollet en haut."},
{id:"planche",name:"Planche (gainage frontal)",type:"Core",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Gainage","Abdos","Épaules","Fessiers"],primary:"Gainage",description:"Le fondement du gainage pour toute la sangle abdominale.",steps:["Position de pompes sur les avant-bras.","Corps gainé en ligne droite des tête aux talons.","Contracte les abdos et les fessiers.","Tiens la position en respirant."],tips:"Ne laisse pas le bassin descendre ; commence avec 20 à 30 secondes."},
{id:"planche-laterale",name:"Planche latérale",type:"Core",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Gainage","Abdos","Épaules"],primary:"Gainage",description:"Gainage sur le côté pour les obliques et la stabilité latérale.",steps:["Allongé sur le côté, appui sur l'avant-bras.","Lève le bassin pour former une ligne droite.","L'autre bras peut être tendu vers le ciel.","Tiens puis change de côté."],tips:"Si c'est trop dur, pose le genou inférieur au sol."},
{id:"planche-laterale-jambe",name:"Planche latérale jambe levée",type:"Core",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Gainage","Abdos","Fessiers"],primary:"Gainage",description:"Planche latérale avec la jambe supérieure levée pour plus de difficulté.",steps:["Pars en planche latérale classique.","Lève la jambe supérieure vers le ciel.","Tiens en gardant le bassin stable."],tips:"Garde le bassin de niveau pour ne pas basculer vers l'avant."},
{id:"crunch",name:"Crunch",type:"Core",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Abdos"],primary:"Abdos",description:"Exercice classique pour le grand droit abdominal.",steps:["Allongé sur le dos, genoux fléchis, pieds au sol.","Mains derrière la tête ou croisées sur la poitrine.","Contracte les abdos pour décoller les omoplates.","Redescends lentement."],tips:"Ne tire pas sur la nuque : le mouvement vient des abdos."},
{id:"reverse-crunch",name:"Reverse crunch",type:"Core",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Abdos","Hanches"],primary:"Abdos",description:"Crunch inversé qui cible les abdos bas.",steps:["Allongé sur le dos, jambes fléchies à 90 degrés.","Contracte les abdos pour rapprocher les genoux de la poitrine.","Redescends en contrôle."],tips:"Garde le bas du dos plaqué au sol pendant tout le mouvement."},
{id:"releve-jambes",name:"Relevé de jambes",type:"Core",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Abdos","Hanches","Gainage"],primary:"Abdos",description:"Relevé des jambes tendues pour les abdos bas.",steps:["Allongé sur le dos, jambes tendues ensemble.","Lève les jambes jusqu'à la verticale.","Redescends lentement sans toucher le sol."],tips:"Si le bas du dos se cambre, plie légèrement les genoux."},
{id:"dead-bug",name:"Dead bug",type:"Core",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Abdos","Gainage"],primary:"Abdos",description:"Exercice de gainage contrôlé pour les abdos profonds.",steps:["Allongé sur le dos, bras vers le ciel, genoux à 90 degrés.","Tends le bras et la jambe opposés en même temps.","Reviens au centre puis alterne."],tips:"Garde le bas du dos plaqué au sol en permanence."},
{id:"hollow-hold",name:"Hollow body hold",type:"Core",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Gainage","Abdos","Hanches"],primary:"Gainage",description:"Gainage en banane, référence pour le centre du corps.",steps:["Allongé sur le dos, bras au-dessus de la tête.","Lève les omoplates et les jambes en même temps.","Corps en banane, seul le bas du dos touche le sol.","Tiens la position."],tips:"Plus tu écartes bras et jambes, plus c'est difficile."},
{id:"hollow-rock",name:"Hollow body rock",type:"Core",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Gainage","Abdos","Hanches"],primary:"Gainage",description:"Version dynamique du hollow body avec balancement contrôlé.",steps:["Pars en hollow body hold.","Balance légèrement le corps d'avant en arrière.","Garde la position en banane pendant le balancement."],tips:"Amplitude courte et gainage strict ; ne cambre pas le bas du dos."},
{id:"v-up",name:"V-up",type:"Core",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Abdos","Hanches","Gainage"],primary:"Abdos",description:"Relevé simultané des buste et jambes pour former un V.",steps:["Allongé sur le dos, bras au-dessus de la tête, jambes tendues.","Lève simultanément les bras et les jambes vers le centre.","Touche les pointes ou cheville puis redescsends."],tips:"Contracte les abdos pour initier le mouvement, sans à-coup."},
{id:"russian-twist",name:"Russian twist au poids du corps",type:"Core",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Abdos","Hanches","Gainage"],primary:"Abdos",description:"Rotation du tronc assis pour les obliques.",steps:["Assis, genoux fléchis, pieds au sol ou levés.","Penche légèrement le buste en arrière, gainé.","Tourne le buste d'un côté puis de l'autre."],tips:"Garde la poitrine ouverte et le mouvement lent et contrôlé."},
{id:"mountain-climbers",name:"Mountain climbers",type:"Core",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Gainage","Abdos","Épaules","Quadriceps"],primary:"Gainage",description:"Grimpeur dynamique pour le gainage et le cardio.",steps:["Position de planche haute, bras tendus.","Porte un genou vers la poitrine.","Alterne rapidement les jambes.","Garde le bassin stable."],tips:"Commence lentement pour contrôler puis accélère."},
{id:"mountain-croises",name:"Mountain climbers croisés",type:"Core",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Abdos","Gainage","Hanches"],primary:"Abdos",description:"Mountain climbers où le genou croise vers le côté opposé.",steps:["Pars en planche haute.","Porte un genou vers le coude opposé.","Alterne rapidement en gardant le bassin stable."],tips:"Travaille les obliques en plus du gainage frontal."},
{id:"planche-taping",name:"Planche avec taping des épaules",type:"Core",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Gainage","Épaules","Abdos"],primary:"Gainage",description:"Planche haute où l'on touche une épaule à tour de rôle.",steps:["Pars en planche haute bras tendus.","Touche une épaule avec la main opposée.","Repose la main puis alterne."],tips:"Garde le bassin immobile pour ne pas faire osciller le corps."},
{id:"planche-une-jambe",name:"Planche une jambe levée",type:"Core",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Gainage","Fessiers","Abdos"],primary:"Gainage",description:"Planche avec une jambe levée pour augmenter la difficulté.",steps:["Pars en planche sur avant-bras.","Lève une jambe tendue derrière toi.","Tiens en gardant le bassin de niveau."],tips:"Alterne les jambes et garde le gainage strict."},
{id:"planche-anneaux",name:"Planche aux anneaux",type:"Core",difficulty:"Avancé",equipment:["Anneaux"],muscles:["Gainage","Épaules","Abdos"],primary:"Gainage",description:"Planche sur anneaux instables pour le gainage et les épaules.",steps:["Place les mains dans des anneaux au sol ou suspendus bas.","Pars en planche haute.","Tiens en gardant les anneaux stables."],tips:"Travaille la stabilité des épaules en plus du gainage."},
{id:"planche-decline",name:"Planche déclinée (pieds sur banc)",type:"Core",difficulty:"Avancé",equipment:["Banc"],muscles:["Gainage","Épaules","Abdos"],primary:"Gainage",description:"Planche avec les pieds surélevés pour charger le haut du corps.",steps:["Place les pieds sur un banc stable, mains au sol.","Pars en planche haute ou sur avant-bras.","Tiens en gardant le corps gainé en ligne droite."],tips:"Plus le banc est haut, plus le travail des épaules et du gainage augmente."},
{id:"thread-needle",name:"Thread the needle (planche)",type:"Core",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Gainage","Abdos","Épaules"],primary:"Gainage",description:"Rotation thoracique depuis la planche pour mobilité et obliques.",steps:["Pars en planche latérale ou en position quadrupédie.","Glisse un bras sous le corps vers le côté opposé.","Ouvre la poitrine puis reviens au centre."],tips:"La rotation vient du thorax, sans forcer le bas du dos."},
{id:"flutter-kicks",name:"Flutter kicks",type:"Core",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Abdos","Hanches"],primary:"Abdos",description:"Battement de jambes-allongé sur le dos pour les abdos bas.",steps:["Allongé sur le dos, mains sous les fesses si besoin.","Lève légèrement les jambes tendues.","Bats des jambes alternées de petite amplitude."],tips:"Garde le bas du dos plaqué au sol et l'amplitude courte."},
{id:"hanging-leg-raise",name:"Hanging leg raise jambes tendues",type:"Core",difficulty:"Avancé",equipment:["Barre de tractions"],muscles:["Abdos","Hanches","Gainage"],primary:"Abdos",description:"Relevé des jambes tendues à la barre pour les abdos bas.",steps:["Pends à la barre bras tendus.","Releve les jambes tendues jusqu'à la verticale ou plus.","Redescends lentement en contrôle."],tips:"Initie avec les abdos et évite le balancement des hanches."},
{id:"squat-thrust",name:"Squat thrust (burpee sans saut)",type:"Full",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Pectoraux","Quadriceps","Gainage","Épaules"],primary:"Corps entier",description:"Burpee sans pompe ni saut pour un full body accessible.",steps:["Debout, descends en squat et pose les mains au sol.","Reverse les pieds en planche.","Reverse les pieds puis remonte en squat."],tips:"Garde un rythme régulier et adapts la hauteur à tes capacités."},
{id:"jumping-jack",name:"Jumping jack",type:"Full",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Mollets","Quadriceps","Épaules"],primary:"Corps entier",description:"Sauts étoilés simples pour le cardio et l'échauffement.",steps:["Debout, sauts en écartant les jambes et en levant les bras.","Reviens à la position de départ.","Enchaîne à un rythme régulier."],tips:"Réceptionne souplement sur l'avant des pieds."},
{id:"burpees",name:"Burpees",type:"Full",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Pectoraux","Épaules","Quadriceps","Gainage"],primary:"Corps entier",description:"Exercice full body dynamique combinant squat, planche et saut.",steps:["Debout, descends en squat et pose les mains au sol.","Reverse les pieds en planche.","Reverse les pieds puis remonte en squat.","Sauts en l'air bras levés (optionnel)."],tips:"Garde un rythme régulier et adapte la hauteur du saut."},
{id:"burpees-pompe",name:"Burpees avec pompe",type:"Full",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Pectoraux","Triceps","Gainage","Quadriceps"],primary:"Corps entier",description:"Burpee avec pompe dans la planche pour plus de difficulté.",steps:["Descends en squat puis reverse les pieds en planche.","Fais une pompe complète.","Reverse les pieds et remonte en saut ou en squat."],tips:"Garde le gainage pendant la pompe pour ne pas cambrer."},
{id:"burpees-sautes",name:"Burpees sautés",type:"Full",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Quadriceps","Mollets","Gainage","Pectoraux"],primary:"Corps entier",description:"Burpee avec saut vertical à chaque répétition pour le cardio.",steps:["Enchaîne les burpees classiques.","Ajoute un saut vertical à la remontée.","Réceptionne en squat amorti."],tips:"Privilégie la régularité du rythme plutôt que la hauteur."},
{id:"burpee-broad-jump",name:"Burpee broad jump",type:"Full",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Mollets","Gainage"],primary:"Corps entier",description:"Burpee suivi d'un saut en longueur pour la puissance full body.",steps:["Fais un burpee classique.","À la remontée, saute en longueur devant toi.","Réceptionne en squat puis repars."],tips:"Réceptionne en amortissant bien pour protéger les genoux."},
{id:"high-knees",name:"High knees (montées de genoux)",type:"Full",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Quadriceps","Mollets","Gainage"],primary:"Corps entier",description:"Course sur place avec genoux hauts pour le cardio.",steps:["Course sur place en montant les genoux haut.","Garde le buste gainé et les bras actifs.","Maintiens un rythme rapide."],tips:"Attaque avec l'avant des pieds pour limiter les chocs."},
{id:"talons-fesses",name:"Talons-fesses (course sur place)",type:"Full",difficulty:"Débutant",equipment:["Poids du corps"],muscles:["Ischio-jambiers","Mollets","Gainage"],primary:"Corps entier",description:"Course sur place en amenant les talons vers les fesses.",steps:["Course sur place en ramenant les talons vers les fesses.","Garde le buste gainé.","Maintiens un rythme régulier."],tips:"Bon exercice d'activation des ischio-jambiers avant l'effort."},
{id:"skips",name:"Skips (montées de genoux sautées)",type:"Full",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Mollets","Quadriceps","Fessiers"],primary:"Corps entier",description:"Montées de genoux avec saut pour le cardio et la puissance.",steps:["Monte un genou puis saute sur l'autre jambe.","Alterne les jambes en rythme.","Garde le buste gainé."],tips:"Travaille la coordination et la réceptivité des appuis."},
{id:"skaters",name:"Skaters (patineur)",type:"Full",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Mollets","Gainage"],primary:"Corps entier",description:"Sauts latéraux d'un pied à l'autre comme un patineur.",steps:["Saute sur le côté en t'appuyant sur une jambe.","Ramène l'autre jambe derrière en contrôle.","Alterne les côtés rapidement."],tips:"Réceptionne sur une jambe fléchie pour la stabilité."},
{id:"tuck-jump",name:"Tuck jump",type:"Full",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Quadriceps","Mollets","Gainage"],primary:"Corps entier",description:"Saut vertical avec genoux ramenés à la poitrine.",steps:["Debout, saute verticalement.","Ramène les genoux vers la poitrine en l'air.","Réceptionne en squat amorti."],tips:"Garde le gainage en l'air et réceptionne souplement."},
{id:"squat-jump-rotation",name:"Squat jump avec rotation",type:"Full",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Quadriceps","Fessiers","Gainage"],primary:"Corps entier",description:"Squat sauté avec demi-tour pour la puissance et la coordination.",steps:["Descends en squat.","Pousse pour sauter en tournant le buste de 90 ou 180 degrés.","Réceptionne en squat amorti."],tips:"Contrôle la rotation à la réception pour ne pas torsader les genoux."},
{id:"squat-pike-jump",name:"Squat to pike jump (thruster sans charge)",type:"Full",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Épaules","Quadriceps","Gainage","Mollets"],primary:"Corps entier",description:"Enchaînement squat puis saut en pike pour les épaules et les jambes.",steps:["Descends en squat puis remonte les bras au-dessus de la tête.","Saute en ramenant les jambes en pike (V inversé) en l'air.","Réceptionne en squat."],tips:"La coordination est demandée : maîtrise chaque partie séparément d'abord."},
{id:"plank-jacks",name:"Plank jacks",type:"Full",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Gainage","Épaules","Mollets"],primary:"Corps entier",description:"Sauts de pieds depuis la planche haute type jumping jack.",steps:["Pars en planche haute bras tendus.","Saute en écartant les pieds puis les ramenant ensemble.","Garde le bassin stable pendant les sauts."],tips:"Garde les épaules au-dessus des mains et le gainage actif."},
{id:"bear-crawl",name:"Bear crawl",type:"Full",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Gainage","Épaules","Quadriceps","Abdos"],primary:"Corps entier",description:"Marche de l'ours à quatre pattes pour le full body et la coordination.",steps:["Pars à quatre pattes, genoux juste au-dessus du sol.","Avance en coordonnant main opposée et pied opposé.","Garde le dos gainé et les genoux près du sol."],tips:"Petits pas contrôlés valent mieux que la vitesse au début."},
{id:"bear-crawl-arriere",name:"Bear crawl marche arrière",type:"Full",difficulty:"Avancé",equipment:["Poids du corps"],muscles:["Gainage","Épaules","Quadriceps"],primary:"Corps entier",description:"Marche de l'ours vers l'arrière pour la coordination et le gainage.",steps:["Pars en position bear crawl.","Recule en coordonnant les membres opposés.","Garde les genoux près du sol."],tips:"Exercice de coordination avancée, avance d'abord en bear crawl classique."},
{id:"crab-walk",name:"Crab walk",type:"Full",difficulty:"Intermédiaire",equipment:["Poids du corps"],muscles:["Fessiers","Triceps","Gainage","Mollets"],primary:"Corps entier",description:"Marche du crabe pour les fessiers, triceps et la chaîne postérieure.",steps:["Assis au sol, mains derrière toi, soulève le bassin.","Marche en coordonnant les membres en gardant le bassin levé."],tips:"Garde la poitrine ouverte et le bassin haut pendant toute la marche."},
{id:"bridge-kick-up",name:"Bridge kick-up",type:"Full",difficulty:"Expert",equipment:["Poids du corps"],muscles:["Gainage","Épaules","Abdos","Hanches"],primary:"Corps entier",description:"Passage au sol vers la planche en bridge, mouvement de calisthénie avancé.",steps:["Allongé sur le dos, mains près des oreilles, plante les mains au sol.","Pousse pour passer en pont puis bascule en planche.","Maintiens le gainage puis redescends en contrôle."],tips:"Mouvement technique et engageant : apprends-le avec un encadrement si possible."}
];

const EXERCISES = RAW.map(ex => ({
  ...ex,
  video: "https://www.youtube.com/results?search_query=" + encodeURIComponent(ex.name + " exercise guide form")
}));

/* ==========================================
   ÉTAT LOCAL
   ========================================== */

let exFilter = {
  muscle: "Tous",
  difficulty: "Tous",
  equipment: "Tous",
  type: "Tous",
  region: "Tous",
  search: "",
  favoritesOnly: false,
  sort: "nom"
};

let exView = "list";

function loadFavs() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (e) {
    return new Set();
  }
}

let favs = loadFavs();

function saveFavs() {
  try {
    localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
  } catch (e) { /* stockage indisponible */ }
}

/* ==========================================
   UTILITAIRES
   ========================================== */

function primaryOf(ex) {
  return MUSCLE_GROUPS[ex.primary] ? ex.primary : ex.muscles[0];
}

function getFilteredExercises() {
  const list = EXERCISES.filter(ex => {
    if (exFilter.muscle !== "Tous" && !ex.muscles.includes(exFilter.muscle)) return false;
    if (exFilter.difficulty !== "Tous" && ex.difficulty !== exFilter.difficulty) return false;
    if (exFilter.equipment !== "Tous" && !ex.equipment.includes(exFilter.equipment)) return false;
    if (exFilter.type !== "Tous" && ex.type !== exFilter.type) return false;
    if (exFilter.favoritesOnly && !favs.has(ex.id)) return false;
    if (exFilter.search) {
      const q = exFilter.search.toLowerCase();
      const haystack = (ex.name + " " + ex.description + " " + ex.muscles.join(" ")).toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const byName = (a, b) => a.name.localeCompare(b.name, "fr");
  if (exFilter.sort === "difficulty") {
    list.sort((a, b) => DIFFICULTY[a.difficulty].level - DIFFICULTY[b.difficulty].level || byName(a, b));
  } else if (exFilter.sort === "muscle") {
    list.sort((a, b) => primaryOf(a).localeCompare(primaryOf(b), "fr") || byName(a, b));
  } else if (exFilter.sort === "type") {
    list.sort((a, b) => a.type.localeCompare(b.type) || byName(a, b));
  } else {
    list.sort(byName);
  }
  return list;
}

function difficultyBadge(diff) {
  const d = DIFFICULTY[diff] || DIFFICULTY["Débutant"];
  return `<span class="ex-difficulty"><span class="dot" style="background:${d.color}"></span><span style="color:${d.color}">${diff}</span></span>`;
}

function equipmentTags(equipment) {
  return equipment.map(eq => {
    const e = EQUIPMENT[eq] || { icon: "●" };
    return `<span class="ex-equip-tag">${e.icon} ${eq}</span>`;
  }).join("");
}

function muscleTags(muscles, primary) {
  const shown = muscles.slice(0, 3);
  const extra = muscles.length - shown.length;
  return shown.map(m => {
    const mg = MUSCLE_GROUPS[m];
    const color = mg ? mg.color : "#97a9c0";
    const isPrimary = m === primary;
    return `<span class="ex-tag" style="color:${color};background:${color}18${isPrimary ? ";border:1px solid " + color : ""}">${isPrimary ? "◆ " : ""}${m}</span>`;
  }).join("") + (extra > 0 ? `<span class="ex-tag" style="color:var(--muted);background:#1a2b40">+${extra}</span>` : "");
}

function favButtonHtml(ex, extraClass) {
  const active = favs.has(ex.id);
  return `<button class="ex-fav ${extraClass || ""} ${active ? "active" : ""}" data-fav-id="${ex.id}"
    title="${active ? "Retirer des favoris" : "Ajouter aux favoris"}"
    onclick="event.stopPropagation();peakExToggleFav('${ex.id}')">${active ? "♥" : "♡"}</button>`;
}

function updateFavButtons() {
  document.querySelectorAll("[data-fav-id]").forEach(btn => {
    const active = favs.has(btn.getAttribute("data-fav-id"));
    btn.classList.toggle("active", active);
    btn.textContent = active ? "♥" : "♡";
    btn.title = active ? "Retirer des favoris" : "Ajouter aux favoris";
  });
}

/* ==========================================
   STYLES
   ========================================== */

const exStyle = document.createElement("style");
exStyle.textContent = `
.ex-header{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:8px;}
.ex-actions{display:flex;gap:8px;flex-wrap:wrap;}
.ex-actions button{padding:10px 16px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--muted);font-weight:600;font-size:14px;}
.ex-actions button.active{background:var(--mint);color:#09251f;border-color:var(--mint);}
.ex-actions button.fav-on{background:#3a2030;color:#ff9fb2;border-color:#5a3040;}
.ex-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;padding:18px;background:var(--panel);border:1px solid var(--line);border-radius:18px;margin:16px 0 20px;}
.ex-filters label{font-size:12px;}
.ex-filters select,.ex-filters input{padding:10px 12px;font-size:14px;min-height:40px;border-radius:10px;}
.ex-search{grid-column:1/-1;}
.ex-count{font-size:13px;color:var(--muted);margin-bottom:16px;}
.ex-count b{color:var(--mint);}
.ex-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;}
.ex-card{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:18px;cursor:pointer;transition:.18s;display:flex;flex-direction:column;gap:12px;}
.ex-card:hover{border-color:var(--mint);transform:translateY(-2px);}
.ex-card h3{font-size:16px;line-height:1.3;padding-right:34px;}
.ex-card .ex-desc{font-size:13px;color:var(--muted);line-height:1.5;flex:1;}
.ex-fav{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:#0a1424;color:var(--muted);font-size:17px;display:flex;align-items:center;justify-content:center;}
.ex-fav.active{color:#ff9fb2;border-color:#5a3040;background:#3a2030;}
.ex-fav-modal{position:static;width:auto;height:auto;padding:10px 16px;font-size:14px;gap:6px;}
.ex-tags{display:flex;flex-wrap:wrap;gap:6px;}
.ex-tag{font-size:11px;font-weight:600;padding:4px 9px;border-radius:8px;display:inline-flex;align-items:center;gap:4px;}
.ex-difficulty{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;}
.ex-difficulty .dot{width:8px;height:8px;border-radius:50%;}
.ex-equipment{display:flex;flex-wrap:wrap;gap:6px;}
.ex-equip-tag{font-size:11px;padding:3px 8px;border-radius:6px;background:#1a2b40;color:var(--muted);}
.ex-region-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;}
.ex-region-tabs button{padding:8px 14px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--muted);font-size:13px;font-weight:600;}
.ex-region-tabs button.active{background:var(--mint);color:#09251f;border-color:var(--mint);}
.ex-anatomy-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px;}
.ex-muscle-card{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:20px 14px;text-align:center;cursor:pointer;transition:.18s;display:flex;flex-direction:column;align-items:center;gap:8px;}
.ex-muscle-card:hover{border-color:var(--mint);transform:translateY(-2px);}
.ex-muscle-card.selected{border-color:var(--mint);background:#123934;}
.ex-muscle-icon{font-size:32px;line-height:1;}
.ex-muscle-name{font-size:13px;font-weight:600;color:var(--text);}
.ex-muscle-region{font-size:11px;color:var(--muted);}
.ex-muscle-count{font-size:11px;font-weight:700;padding:2px 8px;border-radius:6px;background:#1a2b40;color:var(--mint);}
.ex-modal-video{width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#0a1424;border:1px solid var(--line);margin-bottom:16px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:10px;}
.ex-modal-video .play-btn{width:60px;height:60px;border-radius:50%;background:var(--mint);display:flex;align-items:center;justify-content:center;font-size:24px;color:#09251f;cursor:pointer;transition:.18s;}
.ex-modal-video .play-btn:hover{transform:scale(1.1);}
.ex-modal-video p{font-size:13px;}
.ex-steps{counter-reset:step;list-style:none;padding:0;margin:12px 0;}
.ex-steps li{counter-increment:step;position:relative;padding-left:36px;margin-bottom:12px;font-size:14px;line-height:1.6;color:var(--text);}
.ex-steps li::before{content:counter(step);position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:var(--mint);color:#09251f;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;}
.ex-tips{background:#183139;border:1px solid #27514e;padding:14px 16px;border-radius:12px;font-size:13px;line-height:1.6;color:#acf1df;margin-top:12px;}
.ex-tips strong{color:var(--mint);}
.ex-empty{text-align:center;padding:50px 20px;color:var(--muted);}
.ex-empty .icon{font-size:48px;margin-bottom:16px;opacity:.5;}
@media(max-width:600px){
  .ex-filters{grid-template-columns:1fr 1fr;}
  .ex-grid{grid-template-columns:1fr;}
  .ex-anatomy-grid{grid-template-columns:repeat(2,1fr);}
}
`;
document.head.appendChild(exStyle);

/* ==========================================
   VUES
   ========================================== */

function exResultsHtml() {
  const filtered = getFilteredExercises();
  if (filtered.length === 0) {
    return `<div class="ex-empty"><div class="icon">⌕</div>
      <p>Aucun exercise ne correspond à tes filtres.</p>
      <button class="secondary" style="margin-top:16px" onclick="peakExResetFilters()">Réinitialiser les filtres</button></div>`;
  }
  return `<div class="ex-count"><b>${filtered.length}</b> exercise(s) sur ${EXERCISES.length}</div>
  <div class="ex-grid">${filtered.map(ex => `
    <div class="ex-card" onclick="peakExOpen('${ex.id}')">
      ${favButtonHtml(ex)}
      <div class="row" style="justify-content:space-between;align-items:flex-start;gap:8px">
        <h3>${ex.name}</h3>
      </div>
      ${difficultyBadge(ex.difficulty)}
      <p class="ex-desc">${ex.description}</p>
      <div class="ex-tags">${muscleTags(ex.muscles, primaryOf(ex))}</div>
      <div class="ex-equipment">${equipmentTags(ex.equipment)}</div>
    </div>`).join("")}</div>`;
}

function exercisesListView() {
  const muscles = ["Tous", ...Object.keys(MUSCLE_GROUPS)];
  const difficulties = ["Tous", ...Object.keys(DIFFICULTY)];
  const equipments = ["Tous", ...Object.keys(EQUIPMENT)];
  const favCount = favs.size;

  const filters = `
  <div class="ex-filters">
    <div class="ex-search"><label>Rechercher
      <input type="text" placeholder="Nom, muscle, description…" value="${exFilter.search}" oninput="peakExFilter('search', this.value)">
    </label></div>
    <label>Muscle
      <select onchange="peakExFilter('muscle', this.value)">${muscles.map(m => `<option ${exFilter.muscle === m ? "selected" : ""}>${m}</option>`).join("")}</select>
    </label>
    <label>Difficulté
      <select onchange="peakExFilter('difficulty', this.value)">${difficulties.map(d => `<option ${exFilter.difficulty === d ? "selected" : ""}>${d}</option>`).join("")}</select>
    </label>
    <label>Équipement
      <select onchange="peakExFilter('equipment', this.value)">${equipments.map(e => `<option ${exFilter.equipment === e ? "selected" : ""}>${e}</option>`).join("")}</select>
    </label>
    <label>Type
      <select onchange="peakExFilter('type', this.value)"><option ${exFilter.type === "Tous" ? "selected" : ""}>Tous</option>${TYPES.map(t => `<option value="${t}" ${exFilter.type === t ? "selected" : ""}>${TYPE_LABELS[t]}</option>`).join("")}</select>
    </label>
    <label>Trier par
      <select onchange="peakExFilter('sort', this.value)">${SORTS.map(([v, l]) => `<option value="${v}" ${exFilter.sort === v ? "selected" : ""}>${l}</option>`).join("")}</select>
    </label>
  </div>`;

  const anatomy = `
  <div class="ex-region-tabs">${REGIONS.map(r => `<button class="${exFilter.region === r ? "active" : ""}" onclick="peakExFilter('region', '${r}')">${r}</button>`).join("")}</div>
  <p style="margin-bottom:18px">Clique sur un groupe musculaire pour afficher les exercises correspondants.</p>
  <div class="ex-anatomy-grid">${Object.entries(MUSCLE_GROUPS)
    .filter(([, mg]) => exFilter.region === "Tous" || mg.region === exFilter.region)
    .map(([name, mg]) => {
      const count = EXERCISES.filter(ex => ex.muscles.includes(name)).length;
      const isSelected = exFilter.muscle === name;
      return `<div class="ex-muscle-card ${isSelected ? "selected" : ""}" onclick="peakExMuscleFromAnatomy('${name}')">
        <div class="ex-muscle-icon" style="color:${mg.color}">${mg.icon}</div>
        <div class="ex-muscle-name">${name}</div>
        <div class="ex-muscle-region">${mg.region}</div>
        <div class="ex-muscle-count">${count} exo(s)</div>
      </div>`;
    }).join("")}</div>`;

  return `
  <div class="ex-header">
    <div>
      <div class="eyebrow">Banque d'exercises · ${EXERCISES.length} exos</div>
      <h1 style="margin-top:6px">Exercises <span style="color:var(--mint)">poids du corps</span></h1>
      <p style="margin-top:8px">Filtres, tris, favoris et anatomie interactive. Banque d'exos uniquement, aucun programme.</p>
    </div>
    <div class="ex-actions">
      <button class="${exView === "list" ? "active" : ""}" onclick="peakExSetView('list')">▤ Liste</button>
      <button class="${exView === "anatomy" ? "active" : ""}" onclick="peakExSetView('anatomy')">◉ Anatomie</button>
      <button class="${exFilter.favoritesOnly ? "fav-on" : ""}" onclick="peakExToggleFavoritesOnly()">${exFilter.favoritesOnly ? "♥" : "♡"} Favoris (${favCount})</button>
      <button onclick="peakExRandom()">⚄ Au hasard</button>
    </div>
  </div>
  ${exView === "list" ? filters + `<div id="ex-results">${exResultsHtml()}</div>` : anatomy}
  `;
}

function exerciseDetailModal(ex) {
  const primary = primaryOf(ex);
  return `
  <div style="margin-bottom:20px">
    <div class="eyebrow">${TYPE_LABELS[ex.type] || ex.type}</div>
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
  <div class="ex-tags" style="margin-bottom:20px">${muscleTags(ex.muscles, primary)}</div>
  <h3 style="margin-bottom:8px">Exécution</h3>
  <ol class="ex-steps">${ex.steps.map(s => `<li>${s}</li>`).join("")}</ol>
  <div class="ex-tips"><strong>💡 Conseil :</strong> ${ex.tips}</div>
  <div style="margin-top:24px;display:flex;gap:12px;justify-content:flex-end;flex-wrap:wrap">
    ${favButtonHtml(ex, "ex-fav-modal")}
    <button class="secondary" onclick="$('modal').close()">Fermer</button>
    <button class="primary" onclick="window.open('${ex.video}', '_blank')">▶ Voir la vidéo</button>
  </div>`;
}

function refreshExResults() {
  const el = $("ex-results");
  if (el) el.innerHTML = exResultsHtml();
  updateFavButtons();
}

/* ==========================================
   FONCTIONS GLOBALES
   ========================================== */

window.peakExSetView = function(view) {
  exView = view;
  render();
};

window.peakExFilter = function(key, value) {
  exFilter[key] = value;
  if (key === "region") {
    render();
  } else {
    refreshExResults();
  }
};

window.peakExMuscleFromAnatomy = function(name) {
  exFilter.muscle = exFilter.muscle === name ? "Tous" : name;
  exView = "list";
  render();
};

window.peakExResetFilters = function() {
  exFilter = { muscle: "Tous", difficulty: "Tous", equipment: "Tous", type: "Tous", region: "Tous", search: "", favoritesOnly: false, sort: "nom" };
  render();
};

window.peakExToggleFavoritesOnly = function() {
  exFilter.favoritesOnly = !exFilter.favoritesOnly;
  if (exView !== "list") exView = "list";
  render();
};

window.peakExToggleFav = function(id) {
  if (favs.has(id)) favs.delete(id); else favs.add(id);
  saveFavs();
  render();
  updateFavButtons();
};

window.peakExOpen = function(id) {
  const ex = EXERCISES.find(e => e.id === id);
  if (!ex) return;
  const modal = $("modal");
  modal.innerHTML = exerciseDetailModal(ex);
  modal.showModal();
  updateFavButtons();
};

window.peakExRandom = function() {
  const pool = getFilteredExercises();
  const list = pool.length ? pool : EXERCISES;
  const ex = list[Math.floor(Math.random() * list.length)];
  window.peakExOpen(ex.id);
};

/* ==========================================
   EXPOSITION & INITIALISATION
   ========================================== */

window.exercisesListView = exercisesListView;

if (db.profile || document.querySelector("#app .welcomeBox")) {
  render();
}

})();
