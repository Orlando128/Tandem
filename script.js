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
  const text = message.toLowerCase();

  if (
    text.includes('feina') ||
    text.includes('treball') ||
    text.includes('oferta') ||
    text.includes('ocupació')
  ) {
    return "A Talent Jove pots descobrir oportunitats laborals, consultar exemples d'ofertes i preparar el teu perfil. També pots anar a la secció Talent Jove de la web per explorar les opcions. Aquesta és una demostració i les ofertes mostrades no són reals.";
  }

  if (
    text.includes('cv') ||
    text.includes('currículum') ||
    text.includes('curriculum')
  ) {
    return 'Et puc ajudar a preparar el teu primer CV! Pots incloure els teus estudis, idiomes, habilitats, projectes, activitats, voluntariat i experiències. No cal haver treballat abans per començar a preparar un currículum.';
  }

  if (
    text.includes('descompte') ||
    text.includes('descomptes') ||
    text.includes('avantatge')
  ) {
    return "El Carnet Jove ofereix avantatges i descomptes en diferents àmbits. En aquesta demo encara no tenim connectat el catàleg real, però podríem incorporar una secció amb categories, filtres i targetes d'avantatges.";
  }

  if (
    text.includes('experiència') ||
    text.includes('experiencies') ||
    text.includes('activitat') ||
    text.includes('plan')
  ) {
    return "Podem crear una secció amb experiències d'esport, cultura, natura, música, viatges i oci. Les activitats reals es podrien mostrar amb imatges, informació, dates i enllaços.";
  }

  if (text.includes('empresa') || text.includes('publicar')) {
    return 'Si ets una empresa, pots anar a Talent Jove i seleccionar «Busco talent». Allà trobaràs un formulari de demostració per preparar una oferta laboral.';
  }

  if (
    text.includes('estudi') ||
    text.includes('formació') ||
    text.includes('curs')
  ) {
    return 'Podem incorporar una secció amb formacions, cursos, recursos per estudiar i oportunitats per desenvolupar noves habilitats. Aquesta funcionalitat encara és una proposta de la demo.';
  }

  if (
    text.includes('hola') ||
    text.includes('bon dia') ||
    text.includes('bones')
  ) {
    return 'Hola! 👋 Benvingut/da a Carnet Jove Andorra. Puc ajudar-te a descobrir experiències, descomptes, recursos i oportunitats laborals. Què estàs buscant?';
  }

  return 'Gràcies per la pregunta! 😊 Aquest assistent és una demo amb respostes de prova. En la versió final es podria connectar amb informació real del Carnet Jove Andorra perquè et donés respostes personalitzades.';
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
