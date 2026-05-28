const form = document.getElementById('animalForm');
const overlay = document.getElementById('overlay');
const resultText = document.getElementById('resultText');
const animalImage = document.getElementById('animalImage');
const closeButton = document.getElementById('closeButton');
const closeModalButton = document.getElementById('closeModalButton');

const answerMap = {
  solo_trabajo: ['lobo', 'zorro', 'gato', 'buho'],
  equipo: ['leon', 'panda', 'aguila', 'delfin'],
  explorar_lugares: ['lobo', 'aguila', 'delfin'],
  dormir: ['panda', 'gato'],
  liderar: ['leon', 'aguila'],
  crear: ['zorro', 'buho'],
  calma: ['buho', 'panda'],
  rapido: ['lobo', 'aguila'],
  pienso: ['zorro', 'gato'],
  ayuda: ['delfin', 'leon'],
  bosque: ['lobo', 'zorro', 'buho'],
  montana: ['aguila', 'leon'],
  playa: ['delfin', 'panda'],
  ciudad: ['gato'],
  valentia: ['leon', 'aguila'],
  inteligencia: ['buho', 'zorro'],
  creatividad: ['delfin', 'gato'],
  paciencia: ['panda', 'lobo'],
  amanecer: ['aguila', 'lobo'],
  tarde: ['leon', 'gato'],
  noche: ['buho', 'zorro'],
  madrugada: ['panda', 'delfin'],
  divertido: ['delfin', 'leon'],
  protector: ['lobo', 'panda'],
  misterioso: ['buho', 'zorro'],
  tranquilo: ['gato', 'aguila'],
  guiar: ['leon', 'aguila'],
  observar: ['buho', 'zorro'],
  explorar_aventura: ['lobo', 'delfin'],
  ayudar: ['panda', 'delfin'],
  negro: ['gato', 'aguila'],
  azul: ['delfin', 'leon'],
  verde: ['lobo', 'panda'],
  rojo: ['zorro', 'buho'],
  relajante: ['panda', 'buho'],
  rock: ['leon', 'lobo'],
  pop: ['delfin', 'gato'],
  electronica: ['zorro', 'aguila'],
  personas: ['leon', 'delfin'],
  solo_estar: ['lobo', 'buho'],
  aprender: ['aguila', 'zorro'],
  competir: ['gato', 'leon'],
  velocidad: ['lobo', 'aguila'],
  fuerza: ['leon', 'panda'],
  invisibilidad: ['gato', 'delfin']
};

const animalMap = {
  lobo: {
    label: 'Lobo',
    description: 'Eres independiente, leal y valiente. Tu naturaleza te impulsa a explorar y liderar desde la calma.',
    image: 'https://i.pinimg.com/736x/83/13/d8/8313d8670dd56ef0eec00882d5d2d516.jpg'
  },
  zorro: {
    label: 'Zorro',
    description: 'Eres ingenioso, astuto y creativo. Siempre encuentras una salida inteligente cuando la situación lo pide.',
    image: 'https://i.pinimg.com/736x/69/ac/18/69ac18521ec447a1fa4bfdd472e9abc6.jpg'
  },
  leon: {
    label: 'León',
    description: 'Eres fuerte, seguro y protector. Te gusta asumir el papel de líder y cuidar de tu manada.',
    image: 'https://i.pinimg.com/736x/cb/fa/e2/cbfae2aed286f1ab6c0a2251fc0fcf09.jpg'
  },
  panda: {
    label: 'Panda',
    description: 'Eres tranquilo, cariñoso y paciente. Disfrutas de la comodidad y haces que los demás se sientan a gusto contigo.',
    image: 'https://i.pinimg.com/1200x/d9/4f/c0/d94fc0894d2f9c119cf9db905d742702.jpg'
  },
  aguila: {
    label: 'Águila',
    description: 'Eres observador, audaz y libre. Te gusta ver el panorama completo antes de actuar y vuelas alto con tus ideas.',
    image: 'https://i.pinimg.com/1200x/55/0f/7c/550f7cf60ba1bc634e2bb434a0bb3413.jpg'
  },
  gato: {
    label: 'Gato',
    description: 'Eres independiente, misterioso y elegante. Disfrutas tus momentos de tranquilidad y siempre sigues tu instinto.',
    image: 'https://i.pinimg.com/736x/6d/d0/dd/6dd0dd5c6aaf98897cf34ad868e6e4c8.jpg'
  },
  delfin: {
    label: 'Delfín',
    description: 'Eres alegre, sociable y curioso. Te encanta ayudar a los demás y tu energía positiva siempre contagia.',
    image: 'https://i.pinimg.com/1200x/2f/26/7f/2f267ff4791eb154bfc50ba360f49e59.jpg'
  },
  buho: {
    label: 'Búho',
    description: 'Eres sabio, reflexivo y atento. Prefieres observar antes de actuar y tu intuición es una gran guía.',
    image: 'https://i.pinimg.com/736x/97/a6/45/97a64589b3a8a8fcb6f11a9ecdadef6b.jpg'
  }
};

function openModal() {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeModal() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  resultText.textContent = '';
  animalImage.src = '';
  animalImage.alt = 'Foto del animal';
}

function getSelectedValues(formElement) {
  const values = [];
  for (let i = 1; i <= 12; i += 1) {
    const input = formElement.querySelector(`input[name="question${i}"]:checked`);
    if (!input) {
      return null;
    }
    values.push(input.value);
  }
  return values;
}

function getAnimalResult(answers) {
  const score = {
    lobo: 0,
    zorro: 0,
    leon: 0,
    panda: 0,
    aguila: 0,
    gato: 0,
    delfin: 0,
    buho: 0
  };

  answers.forEach(answer => {
    const animals = answerMap[answer] || [];
    animals.forEach(animal => {
      score[animal] += 1;
    });
  });

  const sorted = Object.entries(score).sort((a, b) => b[1] - a[1]);
  return sorted[0][0];
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const answers = getSelectedValues(form);
  if (!answers) {
    alert('Por favor responde todas las preguntas antes de enviar.');
    return;
  }

  const animalKey = getAnimalResult(answers);
  const animal = animalMap[animalKey];
  const animalName = animal.label;

  resultText.textContent = `Has descubierto que tu animal interior es ${animalName}. ${animal.description}`;
  animalImage.src = animal.image;
  animalImage.alt = animalName;

  openModal();
  form.reset();
});

closeButton.addEventListener('click', closeModal);
closeModalButton.addEventListener('click', closeModal);

overlay.addEventListener('click', function (event) {
  if (event.target === overlay) {
    closeModal();
  }
});
