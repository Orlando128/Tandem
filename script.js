/* =========================
   CHAT ELEMENTS
========================= */

const chatWindow = document.getElementById('chat-window');
const chatLauncher = document.getElementById('chat-launcher');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

/* =========================
   OPEN AND CLOSE CHAT
========================= */

function openChatWindow() {
  chatWindow.classList.add('open');
  chatWindow.setAttribute('aria-hidden', 'false');

  // Amaguem el botó flotant
  chatLauncher.classList.add('hidden');

  setTimeout(() => {
    chatInput.focus();
  }, 250);
}

function closeChatWindow() {
  chatWindow.classList.remove('open');
  chatWindow.setAttribute('aria-hidden', 'true');

  // Tornem a mostrar el botó flotant
  chatLauncher.classList.remove('hidden');
}

/* =========================
   ADD USER MESSAGE
========================= */

function addUserMessage(message) {
  const messageElement = document.createElement('div');

  messageElement.className = 'user-message';
  messageElement.textContent = message;

  chatMessages.appendChild(messageElement);

  scrollChatToBottom();
}

/* =========================
   ADD BOT MESSAGE
========================= */

function addBotMessage(message) {
  const botMessage = document.createElement('div');
  botMessage.className = 'bot-message';

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = 'CJ';

  const content = document.createElement('div');
  content.className = 'message-content';

  const paragraph = document.createElement('p');
  paragraph.textContent = message;

  content.appendChild(paragraph);
  botMessage.appendChild(avatar);
  botMessage.appendChild(content);

  chatMessages.appendChild(botMessage);

  scrollChatToBottom();
}

/* =========================
   SCROLL CHAT
========================= */

function scrollChatToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

/* =========================
   TYPING INDICATOR
========================= */

function showTyping() {
  const typingMessage = document.createElement('div');
  typingMessage.className = 'bot-message';
  typingMessage.id = 'typing-message';

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = 'CJ';

  const content = document.createElement('div');
  content.className = 'message-content';

  const typing = document.createElement('div');
  typing.className = 'typing';

  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('span');
    typing.appendChild(dot);
  }

  content.appendChild(typing);
  typingMessage.appendChild(avatar);
  typingMessage.appendChild(content);

  chatMessages.appendChild(typingMessage);

  scrollChatToBottom();
}

function removeTyping() {
  const typingMessage = document.getElementById('typing-message');

  if (typingMessage) {
    typingMessage.remove();
  }
}

/* =========================
   DEMO ANSWERS
========================= */

function getBotResponse(message) {
  const text = message
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  // SALUDACIONS
  if (/(^|\s)(hola|bon dia|bona tarda|bona nit|bones)(\s|$)/.test(text)) {
    return "Hola! 👋 Benvingut/da a Carnet Jove Andorra! Què t'agradaria descobrir avui? Puc ajudar-te amb experiències, descomptes, estudis i oportunitats!";
  }

  // FEINA I TREBALL
  if (/feina|treball|ocupacio|oferta laboral|buscar feina/.test(text)) {
    return "Busques feina? 💼 Doncs ets al lloc adequat! A l'apartat Talent Jove pots explorar oportunitats i preparar el teu perfil. Tingues en compte que les ofertes d'aquesta web són exemples de demostració.";
  }

  // CURRICULUM
  if (/cv|curriculum/.test(text)) {
    return 'Vols preparar el teu primer CV? 📝 Cap problema! Pots començar afegint-hi els teus estudis, idiomes, habilitats, projectes i experiències. No cal haver treballat abans per tenir un bon currículum!';
  }

  // DESCOMPTES
  if (/descompte|avantatge|estalviar|promocio/.test(text)) {
    return "T'agrada estalviar? 😉 A la secció de descomptes pots descobrir diferents categories d'avantatges. El catàleg real encara no està disponible perquè aquesta web es troba en fase de prova.";
  }

  // EXPERIÈNCIES I ACTIVITATS
  if (/experiencia|activitat|plans|aventura|cultura|oci/.test(text)) {
    return "Tens ganes de fer alguna cosa diferent? 🌍 Descobreix propostes relacionades amb l'aventura, la cultura i l'oci! Fes una ullada a la secció Experiències.";
  }

  // EMPRESES I TALENT
  if (/empresa|publicar|busco talent|contractar/.test(text)) {
    return 'Tens una empresa i busques joves amb talent? 🚀 Ves a Talent Jove i selecciona «Busco talent». Hi trobaràs un formulari de demostració per preparar una oferta laboral.';
  }

  // ESTUDIS I FORMACIÓ
  if (/estudi|formacio|curs|universitat|beca|mobilitat/.test(text)) {
    return "Estàs pensant en el teu futur acadèmic? 🎓 A l'apartat Estudis pots explorar informació sobre formació, beques, mobilitat i altres recursos per a joves.";
  }

  // CONTACTE
  if (/contacte|contactar|ajuda|telefon|correu/.test(text)) {
    return "És clar! 😊 Si necessites ajuda personalitzada, pots posar-te en contacte amb l'equip de Carnet Jove Andorra a través dels seus canals oficials.";
  }

  // AGRAÏMENTS
  if (/gracies|merci|moltes gracies/.test(text)) {
    return "De res! 😄 Per això estic aquí. Si tens qualsevol altre dubte, pregunta'm!";
  }

  // ACOMIADAMENT
  if (/adeu|fins aviat|fins despres/.test(text)) {
    return "Fins aviat! 👋 Esperem que gaudeixis de tot el que t'ofereix Carnet Jove Andorra!";
  }

  // RESPOSTA PER A CONSULTES NO PREVISTES
  return "Ostres! 😅 Aquesta informació encara se m'escapa. Actualment, el nostre assistent virtual es troba en fase de prova i encara no té preparada aquesta resposta. Et recomano contactar amb l'equip de Carnet Jove Andorra a través dels seus canals oficials perquè et puguin ajudar. Gràcies per la comprensió!";
}

/* =========================
   SEND MESSAGE
========================= */

function sendMessage() {
  const message = chatInput.value.trim();

  if (message === '') {
    return;
  }

  addUserMessage(message);

  chatInput.value = '';
  chatInput.style.height = '43px';

  showTyping();

  // Resposta simulada de demostració
  setTimeout(() => {
    removeTyping();

    const response = getBotResponse(message);
    addBotMessage(response);
  }, 1000);
}

/* =========================
   SUGGESTION BUTTONS
========================= */

function sendSuggestion(message) {
  openChatWindow();

  chatInput.value = message;
  sendMessage();
}

/* =========================
   ENTER TO SEND
========================= */

chatInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
});

/* =========================
   AUTO-RESIZE TEXTAREA
========================= */

chatInput.addEventListener('input', function () {
  this.style.height = '43px';
  this.style.height = Math.min(this.scrollHeight, 100) + 'px';
});

/* =========================
   TALENT JOVE AREAS
========================= */

const youthArea = document.getElementById('youth-area');
const companyArea = document.getElementById('company-area');

function openYouthArea() {
  youthArea.classList.add('visible');

  // Si el formulari d'empresa està obert, el tanquem
  companyArea.classList.remove('visible');

  youthArea.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}

function openCompanyArea() {
  companyArea.classList.add('visible');

  // Si el formulari de joves està obert, el tanquem
  youthArea.classList.remove('visible');

  companyArea.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  });
}

/* =========================
   GENERAR DOCUMENTS PDF
========================= */

function generatePDF(title, fields) {
  const printWindow = window.open('', '_blank');

  if (!printWindow) {
    alert('Permet les finestres emergents per generar el document.');
    return;
  }

  const escapeHTML = value =>
    String(value).replace(
      /[&<>"']/g,
      char =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[char],
    );

  const rows = fields
    .map(
      ([label, value]) => `
    <div class="field">
      <strong>${escapeHTML(label)}</strong>
      <p>${escapeHTML(value || 'No indicat').replace(/\n/g, '<br>')}</p>
    </div>
  `,
    )
    .join('');

  printWindow.document.write(`
    <!doctype html>
    <html lang="ca">
    <head>
      <meta charset="UTF-8">
      <title>${escapeHTML(title)}</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 750px;
          margin: 45px auto;
          padding: 25px;
          color: #222;
          line-height: 1.6;
        }
        h1 {
          border-bottom: 4px solid #ffdf35;
          padding-bottom: 15px;
        }
        .field {
          margin: 22px 0;
          border-bottom: 1px solid #ddd;
          padding-bottom: 10px;
        }
        .field strong {
          color: #555;
        }
        .field p {
          white-space: normal;
          overflow-wrap: anywhere;
        }
        .note {
          margin-top: 35px;
          color: #777;
          font-size: 12px;
        }
        button {
          background: #ffdf35;
          border: 0;
          padding: 13px 22px;
          font-weight: bold;
          cursor: pointer;
          border-radius: 7px;
        }
        @media print {
          button { display: none; }
          body { margin: 15px auto; }
        }
      </style>
    </head>
    <body>
      <h1>${escapeHTML(title)}</h1>
      ${rows}
      <p class="note">
        Document generat localment. Les dades no s'han enviat ni desat en cap servidor.
      </p>
      <button onclick="window.print()">Descarregar / Imprimir PDF</button>
    </body>
    </html>
  `);

  printWindow.document.close();
}

/* =========================
   YOUTH FORM
========================= */

const youthForm = document.getElementById('youth-form');

if (youthForm) {
  youthForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('youth-name').value.trim();
    const email = document.getElementById('youth-email').value.trim();
    const interests = document.getElementById('youth-interests').value.trim();
    const availability = document.getElementById('youth-availability').value;
    const cvInput = document.getElementById('youth-cv');
    const cvFile = cvInput.files[0];

    if (!name || !email) {
      alert('Omple el nom i el correu per continuar.');
      return;
    }

    if (cvFile && !cvFile.name.toLowerCase().endsWith('.pdf')) {
      alert('El CV ha de ser un arxiu PDF.');
      return;
    }

    generatePDF('Perfil professional - Talent Jove', [
      ['Nom', name],
      ['Correu electrònic', email],
      ['Interessos', interests || 'No indicats'],
      ['Disponibilitat', availability || 'No indicada'],
      ['Currículum adjunt', cvFile ? cvFile.name : 'No adjuntat'],
    ]);

    alert(
      'El teu perfil està preparat! Ara pots desar-lo com a PDF des de la finestra que s’ha obert.',
    );
  });
}

/* =========================
   COMPANY FORM
========================= */

const companyForm = document.getElementById('company-form');

if (companyForm) {
  companyForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const companyName = document.getElementById('company-name').value.trim();
    const companyEmail = document.getElementById('company-email').value.trim();
    const jobTitle = document.getElementById('job-title').value.trim();
    const jobLocation = document.getElementById('job-location').value.trim();
    const jobType = document.getElementById('job-type').value;
    const jobAge = document.getElementById('job-age').value.trim();
    const jobDescription = document
      .getElementById('job-description')
      .value.trim();
    const jobDeadline = document.getElementById('job-deadline').value;

    if (
      !companyName ||
      !companyEmail ||
      !jobTitle ||
      !jobLocation ||
      !jobType ||
      !jobDescription
    ) {
      alert('Omple tots els camps obligatoris.');
      return;
    }

    generatePDF('Oferta laboral - Talent Jove', [
      ['Empresa', companyName],
      ['Correu de contacte', companyEmail],
      ['Títol de l’oferta', jobTitle],
      ['Ubicació', jobLocation],
      ['Tipus de feina', jobType],
      ['Edat mínima requerida', jobAge || 'No indicada'],
      ['Data límit de candidatura', jobDeadline || 'No indicada'],
      ['Descripció de la feina', jobDescription],
    ]);

    alert(
      'La teva oferta està preparada! Ara pots desar-la com a PDF des de la finestra que s’ha obert.',
    );
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const welcomeMessage =
    'Hola! 👋 Soc el teu assistent de Carnet Jove Andorra. Què necessites? Et puc ajudar a descobrir descomptes, experiències, activitats i oportunitats.';

  const suggestions = document.querySelector('#chat-messages .suggestions');

  if (suggestions) {
    const welcome = document.createElement('div');
    welcome.className = 'bot-message';

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'CJ';

    const content = document.createElement('div');
    content.className = 'message-content';

    const paragraph = document.createElement('p');
    paragraph.textContent = welcomeMessage;

    content.appendChild(paragraph);
    welcome.appendChild(avatar);
    welcome.appendChild(content);

    suggestions.before(welcome);
  }
});
