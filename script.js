/***************
 * QUESTIONS
 * type: "image" ou "text"
 * choices:
 *  - si image → src
 *  - si texte → label
 ***************/

const QUESTIONS = [
  {
    question: "Quel type de bouchon es-tu ?",
    type: "image",
    choices: [
      { src: "images/bouchon1.jpg" },
      { src: "images/bouchon2.jpg" },
      { src: "images/bouchon3.jpg" },
      { src: "images/bouchon4.jpg" },
      { src: "images/bouchon5.jpg" },
      { src: "images/bouchon6.jpg" }
    ]
  },
  {
    question: "Quelle est ta maladie préférée ?",
    type: "text",
    choices: [
      { label: "Dépression" },
      { label: "Anxiété" },
      { label: "Burn-out" },
      { label: "Eczéma" },
      { label: "SOPK" },
      { label: "Trouble de la personnalité limite" },
      { label: "Tuberculose" },
      { label: "Angine" }
      
    ]
  },
  {
    question: "Si tu étais une pomme, de quelle couleur serais-tu ?",
    type: "image",
    choices: [
       { src: "images/couleur1.jpg" },
       { src: "images/couleur2.jpg" },
       { src: "images/couleur3.jpg" },
       { src: "images/couleur4.jpg" },
       { src: "images/couleur5.jpg" },
       { src: "images/couleur6.jpg" },
       { src: "images/couleur7.jpg" },
       { src: "images/couleur8.jpg" }
        

    ]
  },

{
    question: "Quelles miettes de pain es-tu ?",
    type: "image",
    choices: [
      { src: "images/miette1.jpg" },
       { src: "images/miette2.jpg" },
       { src: "images/miette3.jpg" },
       { src: "images/miette4.jpg" },
       { src: "images/miette5.jpg" },
       { src: "images/miette6.jpg" },
       { src: "images/miette7.jpg" },
       { src: "images/miette8.jpg" }

      
    ]
  },

{
    question: "Quel est ton instrument de torture préférée ?",
    type: "image",
    choices: [
      { src: "images/torture1.jpg" },
       { src: "images/torture2.jpg" },
       { src: "images/torture3.jpg" },
       { src: "images/torture4.jpg" },
       { src: "images/torture5.jpg" },
       { src: "images/torture6.jpg" }

      
    ]
  },

{
    question: "Choisis une image",
    type: "image",
    choices: [
      { src: "images/decor1.jpg" },
       { src: "images/decor2.jpg" },
       { src: "images/decor3.jpg" },
       { src: "images/decor4.jpg" }

      
    ]
  },

{
  question: "Qui mérite moins que toi ?",
  type: "text-input",
  choices: [] // on peut laisser vide, le script ne l'utilisera pas
},


{
    question: "Lequel veux-tu adopter ?",
    type: "image",
    choices: [
      { src: "images/adopt1.jpg" },
       { src: "images/adopt2.jpg" },
       { src: "images/adopt3.jpg" },
       { src: "images/adopt4.jpg" },
       { src: "images/adopt5.jpg" },
       { src: "images/adopt6.jpg" },
       { src: "images/adopt7.jpg" },
       { src: "images/adopt8.jpg" }

      
    ]
  },

{
    question: "Quelle tâche de confiture sur une tranche de pain es-tu ?",
    type: "image",
    choices: [
      { src: "images/pain1.jpg" },
       { src: "images/pain2.jpg" },
       { src: "images/pain3.jpg" },
       { src: "images/pain4.jpg" },
       { src: "images/pain5.jpg" },
       { src: "images/pain6.jpg" },
       { src: "images/pain7.jpg" },
       { src: "images/pain8.jpg" }

      
    ]
  },

{
  question: "Choisis ta vidéo préférée",
  type: "video",
  choices: [
    { src: "videos/gp1.mp4" },
    { src: "videos/gp2.mp4" },
    { src: "videos/gp3.mp4" },
    { src: "videos/gp4.mp4" }
  ]
},



{
  question: "Tu préfères décevoir qui ?",
  type: "text-input",
  choices: [] // on peut laisser vide, le script ne l'utilisera pas
},

{
  question: "",
  type: "video",
  choices: [
    { src: "videos/arme1.mp4" },
    { src: "videos/arme2.mp4" }
  ]
},

{
    question: "Tu préfères être une chaussette oubliée dans :",
    type: "text",
    choices: [
      { label: "une machine à laver" },
      { label: "la montagne" },
      { label: "un WC" },
      { label: "une école de commerce" },
      { label: "l'appartement de ton ex" },
      { label: "un arbre" }
      
    ]
  },

{
    question: "Quelle pierre sur une table préfères-tu ?",
    type: "image",
    choices: [
      { src: "images/table1.jpg" },
       { src: "images/table2.jpg" },
       { src: "images/table3.jpg" },
       { src: "images/table4.jpg" },
       { src: "images/table5.jpg" },
       { src: "images/table6.jpg" }
      
    ]
  },

{
    question: "Tu sacrifies qui ?",
    type: "image",
    choices: [
       { src: "images/gens1.jpg" },
       { src: "images/gens2.jpg" },
       { src: "images/gens3.jpg" },
       { src: "images/gens4.jpg" },
       { src: "images/gens5.jpg" },
       { src: "images/gens6.jpg" }
     
    ]
  }
];

let current = 0;

/***************
 * RÉSULTATS
 * Totalement arbitraires
 ***************/
const RESULTS = [
  "Tu es normal.",
  "Tu fais partie du lot.",
  "Rien de spécial.",
  "On a vu mieux comme réponses.",
  "On a vu pire comme réponses.",
  "C’est suffisant comme réponses.",
  "Tu existes.",
  "Merci d’avoir participé.",
  "Pas mal les réponses.",
  "C'est très bien tes choix.",
  "C'est correct tes choix.",
  "Ça ira comme réponses.",
  "Tu es là.",
  "C’est convenable tes réponses.",
  "Rien à signaler dans tes choix.",
  "Comme les autres.",
  "Tu es unique.",
  "Ça passe ce que tu as choisis.",
  "On note tes choix.",
  "Tu t’en sors.",
  "C’est OK comme choix.",
  "Tu es toi.",
  "Pas de problème à signaler.",
  "C’est dans la moyenne tes réponses.",
  "Tu fais ton truc.",
  "C’est tolérable ce que tu as répondu.",
  "On valide tes choix.",
  "C’est léger comme choix.",
  "Tu es présent.",
  "Ça semble correct ce que tu dis.",
  "On accepte ce que tu dis.",
  "C’est standard comme choix.",
  "Ça fonctionne bien tes réponses.",
  "Tu es en vie.",
  "C’est logique comme choix.",
  "Pas de surprise dans tes réponses.",
  "J'ai enregistré tes choix.",
  "On se souviendra de tes réponses.",
  "C’est passable comme choix.",
  "Tu es compté.",
  "C’est classique.",
  "Tu fais partie de la liste.",
  "C’est raisonnable.",
  "Rien de flamboyant.",
  "Tu es noté.",
  "On observe.",
  "Tu es présent, mais discret.",
  "C’est… normal.",
  "On l’a vu.",
  "Pas grand-chose à dire.",
  "Tu fais ce qu’il faut.",
  "C’est basique.",
  "Rien d’inhabituel.",
  "Tu es là… ça compte.",
  "Ça fera l’affaire.",
  "On t’a remarqué.",
  "C’est acceptable.",
  "Tu es moyen.",
  "On valide.",
  "C’est simple.",
  "Tu es dans le lot.",
  "On t’enregistre.",
  "C’est courant.",
  "Tu es visible.",
  "C’est fonctionnel.",
  "Rien à redire.",
  "Tu es enregistré correctement.",
  "Ça se tient.",
  "Tu es là, c’est suffisant.",
  "C’est transparent.",
  "Tu es dans la moyenne attendue.",
  "On remarque ta présence.",
  "C’est dans la norme.",
  "Tu es accepté.",
  "C’est banal mais correct.",
  "Tu es enregistré, tranquille.",
  "C’est standardisé.",
  "On note ton passage.",
  "Ça suffit.",
  "Tu es visible mais neutre.",
  "C’est modéré.",
  "Tu es présent, c’est déjà ça.",
  "On remarque ton existence.",
  "C’est régulier.",
  "Tu es enregistré, rien de plus.",
  "On accepte ta participation.",
  "C’est normalisé.",
  "Tu es là, comme prévu.",
  "On note la présence.",
  "C’est neutre.",
  "Tu es conforme.",
  "Ça se maintient.",
  "Tu es enregistré, voilà.",
  "C’est stable.",
  "On t’a vu passer.",
  "Tu es là, c’est correct.",
  "C’est fonctionnel mais rien d’exceptionnel.",
  "On note ta présence dans le système.",
  "C’est standard, rien de plus.",
  "Tu es dans la liste.",
  "On reconnaît ton existence.",
  "C’est suffisant mais pas remarquable.",
  "Tu es présent, ça compte pour quelque chose.",
  "C’est adéquat.",
  "On a validé.",
  "Tu es là… tranquille.",
  "C’est conventionnel.",
  "Tu es enregistré, ça suffit.",
  "C’est acceptable, point final.",
  "Tu es présent et noté.",
  "On t’a enregistré correctement.",
  "C’est neutre mais suffisant.",
  "Tu es dans le système.",
  "C’est simple mais fonctionnel.",
  "On note ton passage ici.",
  "Tu es là… voilà tout.",
  "C’est standardisé mais correct.",
  "Tu es enregistré correctement.",
  "On a vu ta participation.",
  "C’est suffisant pour nos besoins.",
  "Tu es là, enregistré, normal.",
  "C’est régulier mais suffisant.",
  "On reconnaît ton existence ici.",
  "Tu es accepté dans le système.",
  "C’est fonctionnel mais banal.",
  "Tu es là… sans surprise.",
  "On note ta présence, c’est tout.",
  "C’est dans la moyenne attendue.",
  "Tu es enregistré tranquillement.",
  "On observe ton passage.",
  "C’est simple mais suffisant.",
  "Tu es là… discret mais présent.",
  "C’est correct et suffisant.",
  "On valide ta présence.",
  "Tu es enregistré, tranquille.",
  "C’est acceptable, rien d’exceptionnel.",
  "Tu es présent mais neutre.",
  "On note ta présence… c’est tout.",
  "C’est standard mais suffisant.",
  "Tu es là… c’est normal.",
  "On observe ton passage tranquillement.",
  "C’est suffisant pour nos besoins.",
  "Tu es enregistré correctement, rien de plus.",
  "On reconnaît ta participation.",
  "C’est simple et neutre.",
  "Tu es là.",
  "C’est dans la norme attendue.",
  "On note que tu es passé.",
  "Tu es présent et suffisant.",
  "C’est correct mais banal.",
  "On valide ton passage.",
  "Tu es là, c’est suffisant pour nous.",
  "C’est normal, pas plus.",
  "On reconnaît que tu es passé.",
  "Tu es enregistré, et voilà.",
  "C’est standard, mais correct.",
  "On observe ta présence.",
  "Tu es là, c’est acceptable.",
  "C’est suffisant et neutre.",
  "On note ta présence tranquillement.",
  "Tu es dans la liste, rien d’exceptionnel.",
  "C’est neutre mais correct.",
  "On reconnaît ton passage.",
  "Tu es là, tranquille mais présent.",
  "C’est banal mais suffisant.",
  "C'est cool d'avoir fait le test.",
  "Je prends en compte ta participation",
  "Tes réponses seront prises en compte",
  "Bon choix.",
  "Je suis étonné des tes réponses.",
   "J'aurais pas pensé que tu dirais ça.",
   "Tu m'as choqué",
   "Merci d'avoir pris le temps de faire ce test."
];


const title = document.getElementById('question-title');
const choicesDiv = document.getElementById('choices');
const step = document.getElementById('step');
const nextBtn = document.getElementById('next');



  

function renderQuestion() {
  const q = QUESTIONS[current];
  step.innerText = `Question ${current + 1} / ${QUESTIONS.length}`;
  title.innerText = q.question;
  choicesDiv.innerHTML = '';
  nextBtn.disabled = true;

  q.choices.forEach(choice => {
    const div = document.createElement('div');
    div.className = 'choice';

    if (q.type === "image") {
      const img = document.createElement('img');
      img.src = choice.src;
      div.appendChild(img);
    } else {
      div.innerText = choice.label;
    }


    div.onclick = () => {
      document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));
      div.classList.add('selected');
      nextBtn.disabled = false;
    };

    choicesDiv.appendChild(div);
  });
}

if (title) {
  renderQuestion();

  nextBtn.onclick = () => {
    current++;
    if (current >= QUESTIONS.length) {
      finishTest();
    } else {
      renderQuestion();
    }
  };
}


function finishTest() {
  const nickname = localStorage.getItem('nickname') || "Anonyme";
  const final = RESULTS[Math.floor(Math.random() * RESULTS.length)];

  localStorage.setItem('finalResult', final);

  const wall = JSON.parse(localStorage.getItem('wall')) || [];
  wall.push({ name: nickname, result: final });
  localStorage.setItem('wall', JSON.stringify(wall));

  window.location.href = "resultat.html";
}

function renderQuestion() {
  const q = QUESTIONS[current];
  step.innerText = `Question ${current + 1} / ${QUESTIONS.length}`;
  title.innerText = q.question;
  choicesDiv.innerHTML = '';
  nextBtn.disabled = true;

  if (q.type === "image") {
    q.choices.forEach(choice => {
      const div = document.createElement('div');
      div.className = 'choice';
      const img = document.createElement('img');
      img.src = choice.src;
      div.appendChild(img);

      div.onclick = () => {
        document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));
        div.classList.add('selected');
        nextBtn.disabled = false;
      };

      choicesDiv.appendChild(div);
    });
  } else if (q.type === "text") {
    q.choices.forEach(choice => {
      const div = document.createElement('div');
      div.className = 'choice';
      div.innerText = choice.label;

      div.onclick = () => {
        document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));
        div.classList.add('selected');
        nextBtn.disabled = false;
      };

      choicesDiv.appendChild(div);
    });
  } else if (q.type === "text-input") {
    const input = document.createElement('input');
    input.type = "text";
    input.placeholder = "Écris quelque chose pour continuer...";
    input.oninput = () => {
      nextBtn.disabled = input.value.trim() === "";
    };
    choicesDiv.appendChild(input);
  } else if (q.type === "video") {
    q.choices.forEach(choice => {
      const div = document.createElement('div');
      div.className = 'choice';

      const vid = document.createElement('video');
      vid.src = choice.src;
      vid.width = 200;
      vid.height = 120;
      vid.controls = false;
      vid.loop = true;
      vid.muted = true;
      vid.autoplay = true;

      div.appendChild(vid);

      div.onclick = () => {
        document.querySelectorAll('.choice').forEach(c => c.classList.remove('selected'));
        div.classList.add('selected');
        nextBtn.disabled = false;
      };

      choicesDiv.appendChild(div);
    });
  }
}



/***************
 * MUR
 ***************/
const wallDiv = document.getElementById('wall');
if (wallDiv) {
  const wall = JSON.parse(localStorage.getItem('wall')) || [];
  wall.forEach(p => {
    const div = document.createElement('div');
    div.className = 'wall-card';
    div.innerHTML = `<strong>${p.name}</strong><p>${p.result}</p>`;
    wallDiv.appendChild(div);
  });
}
