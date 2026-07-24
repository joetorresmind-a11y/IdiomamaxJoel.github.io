/* =========================================================
   IDIOMAX - Lógica principal de la aplicación
   Incluye lecciones, conversaciones, pronunciación, progreso,
   estadísticas, perfil, tema y diccionario CRUD.
   ========================================================= */

(() => {
  "use strict";

  const user = IdiomaxStore.requireAuth();
  if (!user) return;

  const LANGUAGES = {
    en: {
      name: "Inglés",
      flag: "🇬🇧",
      locale: "en-US",
      levels: [
        {
          title: "Básico",
          words: [
            ["Hello", "Hola"], ["Dog", "Perro"], ["Cat", "Gato"], ["Book", "Libro"], ["Water", "Agua"],
            ["House", "Casa"], ["Sun", "Sol"], ["Car", "Auto"], ["Apple", "Manzana"], ["Food", "Comida"]
          ]
        },
        {
          title: "Familia y lugares",
          words: [
            ["Mother", "Madre"], ["Father", "Padre"], ["Brother", "Hermano"], ["Sister", "Hermana"], ["Teacher", "Profesor"],
            ["Student", "Estudiante"], ["School", "Escuela"], ["Garden", "Jardín"], ["Kitchen", "Cocina"], ["Market", "Mercado"]
          ]
        },
        {
          title: "Vocabulario avanzado",
          words: [
            ["Experience", "Experiencia"], ["Technology", "Tecnología"], ["Education", "Educación"], ["Communication", "Comunicación"], ["Opportunity", "Oportunidad"],
            ["Knowledge", "Conocimiento"], ["Environment", "Medio ambiente"], ["Development", "Desarrollo"], ["Achievement", "Logro"], ["Responsibility", "Responsabilidad"]
          ]
        },
        {
          title: "Frases fáciles",
          words: [
            ["Good morning", "Buenos días"], ["My name is John", "Mi nombre es John"], ["I like music", "Me gusta la música"], ["I have a dog", "Tengo un perro"], ["This is my house", "Esta es mi casa"],
            ["Thank you very much", "Muchas gracias"], ["See you tomorrow", "Nos vemos mañana"], ["I love my family", "Amo a mi familia"], ["I am a student", "Soy estudiante"], ["Have a nice day", "Que tengas un buen día"]
          ]
        },
        {
          title: "Oraciones intermedias",
          words: [
            ["I study English every day", "Estudio inglés todos los días"], ["She works in a company", "Ella trabaja en una empresa"], ["They learn new languages", "Ellos aprenden nuevos idiomas"], ["My brother reads books", "Mi hermano lee libros"], ["We travel on holidays", "Viajamos en vacaciones"],
            ["Technology helps people", "La tecnología ayuda a las personas"], ["Education creates opportunities", "La educación crea oportunidades"], ["I improve my English skills", "Mejoro mis habilidades de inglés"], ["Students practice conversations", "Los estudiantes practican conversaciones"], ["Learning languages opens doors", "Aprender idiomas abre puertas"]
          ]
        }
      ]
    },
    fr: {
      name: "Francés",
      flag: "🇫🇷",
      locale: "fr-FR",
      levels: [
        { title: "Básico", words: [["Bonjour","Hola"],["Chien","Perro"],["Chat","Gato"],["Livre","Libro"],["Eau","Agua"],["Maison","Casa"],["Soleil","Sol"],["Voiture","Auto"],["Pomme","Manzana"],["Nourriture","Comida"]] },
        { title: "Familia y lugares", words: [["Mère","Madre"],["Père","Padre"],["Frère","Hermano"],["Sœur","Hermana"],["Professeur","Profesor"],["Étudiant","Estudiante"],["École","Escuela"],["Jardin","Jardín"],["Cuisine","Cocina"],["Marché","Mercado"]] },
        { title: "Vocabulario avanzado", words: [["Expérience","Experiencia"],["Technologie","Tecnología"],["Éducation","Educación"],["Communication","Comunicación"],["Opportunité","Oportunidad"],["Connaissance","Conocimiento"],["Environnement","Medio ambiente"],["Développement","Desarrollo"],["Réussite","Logro"],["Responsabilité","Responsabilidad"]] },
        { title: "Frases fáciles", words: [["Bonjour, comment allez-vous ?","Buenos días, ¿cómo está?"],["Je m'appelle Marie","Me llamo Marie"],["J'aime la musique","Me gusta la música"],["J'ai un chien","Tengo un perro"],["C'est ma maison","Esta es mi casa"],["Merci beaucoup","Muchas gracias"],["À demain","Hasta mañana"],["J'aime ma famille","Amo a mi familia"],["Je suis étudiant","Soy estudiante"],["Bonne journée","Que tenga un buen día"]] },
        { title: "Oraciones intermedias", words: [["J'étudie le français chaque jour","Estudio francés cada día"],["Elle travaille dans une entreprise","Ella trabaja en una empresa"],["Ils apprennent de nouvelles langues","Ellos aprenden nuevos idiomas"],["Mon frère lit des livres","Mi hermano lee libros"],["Nous voyageons pendant les vacances","Viajamos durante las vacaciones"],["La technologie aide les gens","La tecnología ayuda a las personas"],["L'éducation crée des opportunités","La educación crea oportunidades"],["J'améliore mon français","Mejoro mi francés"],["Les étudiants pratiquent des conversations","Los estudiantes practican conversaciones"],["Apprendre des langues ouvre des portes","Aprender idiomas abre puertas"]] }
      ]
    },
    de: {
      name: "Alemán",
      flag: "🇩🇪",
      locale: "de-DE",
      levels: [
        { title: "Básico", words: [["Hallo","Hola"],["Hund","Perro"],["Katze","Gato"],["Buch","Libro"],["Wasser","Agua"],["Haus","Casa"],["Sonne","Sol"],["Auto","Auto"],["Apfel","Manzana"],["Essen","Comida"]] },
        { title: "Familia y lugares", words: [["Mutter","Madre"],["Vater","Padre"],["Bruder","Hermano"],["Schwester","Hermana"],["Lehrer","Profesor"],["Schüler","Estudiante"],["Schule","Escuela"],["Garten","Jardín"],["Küche","Cocina"],["Markt","Mercado"]] },
        { title: "Vocabulario avanzado", words: [["Erfahrung","Experiencia"],["Technologie","Tecnología"],["Bildung","Educación"],["Kommunikation","Comunicación"],["Gelegenheit","Oportunidad"],["Wissen","Conocimiento"],["Umwelt","Medio ambiente"],["Entwicklung","Desarrollo"],["Erfolg","Logro"],["Verantwortung","Responsabilidad"]] },
        { title: "Frases fáciles", words: [["Guten Morgen","Buenos días"],["Ich heiße Anna","Me llamo Anna"],["Ich mag Musik","Me gusta la música"],["Ich habe einen Hund","Tengo un perro"],["Das ist mein Haus","Esta es mi casa"],["Vielen Dank","Muchas gracias"],["Bis morgen","Hasta mañana"],["Ich liebe meine Familie","Amo a mi familia"],["Ich bin Schüler","Soy estudiante"],["Schönen Tag noch","Que tenga un buen día"]] },
        { title: "Oraciones intermedias", words: [["Ich lerne jeden Tag Deutsch","Estudio alemán todos los días"],["Sie arbeitet in einer Firma","Ella trabaja en una empresa"],["Sie lernen neue Sprachen","Ellos aprenden nuevos idiomas"],["Mein Bruder liest Bücher","Mi hermano lee libros"],["Wir reisen in den Ferien","Viajamos en vacaciones"],["Technologie hilft den Menschen","La tecnología ayuda a las personas"],["Bildung schafft Chancen","La educación crea oportunidades"],["Ich verbessere mein Deutsch","Mejoro mi alemán"],["Schüler üben Gespräche","Los estudiantes practican conversaciones"],["Sprachenlernen öffnet Türen","Aprender idiomas abre puertas"]] }
      ]
    }
  };

  const CONVERSATIONS = {
    cafe: {
      title: "En una cafetería",
      icon: "☕",
      steps: {
        en: [
          { bot: "Good morning! What would you like to order?", options: ["I'd like a coffee, please.", "My gate is number four.", "I work in marketing."], correct: 0, explanation: "“I'd like…” es una forma cortés de pedir algo." },
          { bot: "Would you like milk or sugar?", options: ["Yes, some milk, please.", "I have three suitcases.", "The meeting starts at nine."], correct: 0, explanation: "La respuesta menciona correctamente una preferencia para la bebida." },
          { bot: "Anything else?", options: ["No, that's all. Thank you.", "My passport is blue.", "I am applying for the job."], correct: 0, explanation: "“That's all” indica que el pedido está completo." }
        ],
        fr: [
          { bot: "Bonjour ! Qu'est-ce que vous désirez ?", options: ["Je voudrais un café, s'il vous plaît.", "Ma porte est la numéro quatre.", "Je travaille en marketing."], correct: 0, explanation: "“Je voudrais…” es una forma cortés de pedir." },
          { bot: "Avec du lait ou du sucre ?", options: ["Avec un peu de lait, s'il vous plaît.", "J'ai trois valises.", "La réunion commence à neuf heures."], correct: 0, explanation: "La opción responde directamente sobre la bebida." },
          { bot: "Et avec ceci ?", options: ["C'est tout, merci.", "Mon passeport est bleu.", "Je postule pour ce travail."], correct: 0, explanation: "“C'est tout” finaliza el pedido." }
        ],
        de: [
          { bot: "Guten Morgen! Was möchten Sie bestellen?", options: ["Ich möchte einen Kaffee, bitte.", "Mein Flugsteig ist Nummer vier.", "Ich arbeite im Marketing."], correct: 0, explanation: "“Ich möchte…” es una manera cortés de pedir." },
          { bot: "Möchten Sie Milch oder Zucker?", options: ["Etwas Milch, bitte.", "Ich habe drei Koffer.", "Das Meeting beginnt um neun."], correct: 0, explanation: "La opción responde correctamente a la preferencia." },
          { bot: "Sonst noch etwas?", options: ["Nein, das ist alles. Danke.", "Mein Pass ist blau.", "Ich bewerbe mich um die Stelle."], correct: 0, explanation: "“Das ist alles” completa el pedido." }
        ]
      }
    },
    airport: {
      title: "En el aeropuerto",
      icon: "✈️",
      steps: {
        en: [
          { bot: "May I see your passport and boarding pass?", options: ["Of course. Here they are.", "A coffee with milk, please.", "I lead a team of five."], correct: 0, explanation: "La respuesta entrega los documentos solicitados." },
          { bot: "Do you have any checked baggage?", options: ["Yes, one suitcase.", "The salary is negotiable.", "No sugar, thanks."], correct: 0, explanation: "“Checked baggage” se refiere al equipaje facturado." },
          { bot: "Your gate is B12. Boarding starts at 6:30.", options: ["Thank you. Where is gate B12?", "Could I see the menu?", "Let's review the agenda."], correct: 0, explanation: "La pregunta solicita la ubicación de la puerta indicada." }
        ],
        fr: [
          { bot: "Puis-je voir votre passeport et votre carte d'embarquement ?", options: ["Bien sûr. Les voici.", "Un café au lait, s'il vous plaît.", "Je dirige une équipe de cinq personnes."], correct: 0, explanation: "La respuesta entrega los documentos." },
          { bot: "Avez-vous des bagages en soute ?", options: ["Oui, une valise.", "Le salaire est négociable.", "Sans sucre, merci."], correct: 0, explanation: "La opción responde sobre equipaje facturado." },
          { bot: "Votre porte est la B12. L'embarquement commence à 6 h 30.", options: ["Merci. Où se trouve la porte B12 ?", "Puis-je voir le menu ?", "Voyons l'ordre du jour."], correct: 0, explanation: "La pregunta busca la puerta de embarque." }
        ],
        de: [
          { bot: "Darf ich Ihren Pass und Ihre Bordkarte sehen?", options: ["Natürlich. Hier sind sie.", "Einen Kaffee mit Milch, bitte.", "Ich leite ein Team von fünf Personen."], correct: 0, explanation: "La respuesta entrega los documentos solicitados." },
          { bot: "Haben Sie Aufgabegepäck?", options: ["Ja, einen Koffer.", "Das Gehalt ist verhandelbar.", "Ohne Zucker, danke."], correct: 0, explanation: "La opción responde sobre el equipaje facturado." },
          { bot: "Ihr Flugsteig ist B12. Das Boarding beginnt um 6:30 Uhr.", options: ["Danke. Wo ist Flugsteig B12?", "Kann ich die Speisekarte sehen?", "Sehen wir uns die Agenda an."], correct: 0, explanation: "La pregunta solicita la ubicación del vuelo." }
        ]
      }
    },
    interview: {
      title: "Entrevista laboral",
      icon: "💼",
      steps: {
        en: [
          { bot: "Tell me about yourself.", options: ["I am responsible, adaptable, and I enjoy learning.", "I would like a sandwich.", "My flight is delayed."], correct: 0, explanation: "La opción presenta cualidades profesionales relevantes." },
          { bot: "Why do you want to work with us?", options: ["Because I value your mission and want to contribute.", "Because gate B12 is nearby.", "Because the coffee is hot."], correct: 0, explanation: "La respuesta conecta motivación y aporte profesional." },
          { bot: "Do you have any questions for us?", options: ["Yes. What would success look like in this role?", "Where is my luggage?", "Can I have more sugar?"], correct: 0, explanation: "Es una pregunta pertinente y demuestra interés." }
        ],
        fr: [
          { bot: "Parlez-moi de vous.", options: ["Je suis responsable, adaptable et j'aime apprendre.", "Je voudrais un sandwich.", "Mon vol est retardé."], correct: 0, explanation: "La opción presenta cualidades profesionales." },
          { bot: "Pourquoi voulez-vous travailler avec nous ?", options: ["Parce que j'apprécie votre mission et je souhaite contribuer.", "Parce que la porte B12 est proche.", "Parce que le café est chaud."], correct: 0, explanation: "La respuesta expresa una motivación profesional." },
          { bot: "Avez-vous des questions ?", options: ["Oui. Comment définissez-vous la réussite dans ce poste ?", "Où sont mes bagages ?", "Puis-je avoir plus de sucre ?"], correct: 0, explanation: "La pregunta demuestra interés por el puesto." }
        ],
        de: [
          { bot: "Erzählen Sie mir etwas über sich.", options: ["Ich bin verantwortungsbewusst, anpassungsfähig und lerne gern.", "Ich möchte ein Sandwich.", "Mein Flug hat Verspätung."], correct: 0, explanation: "La opción presenta cualidades laborales." },
          { bot: "Warum möchten Sie bei uns arbeiten?", options: ["Weil ich Ihre Mission schätze und beitragen möchte.", "Weil Flugsteig B12 in der Nähe ist.", "Weil der Kaffee heiß ist."], correct: 0, explanation: "La respuesta presenta motivación y aporte." },
          { bot: "Haben Sie Fragen an uns?", options: ["Ja. Wie sieht Erfolg in dieser Rolle aus?", "Wo ist mein Gepäck?", "Kann ich mehr Zucker haben?"], correct: 0, explanation: "Es una pregunta profesional pertinente." }
        ]
      }
    },
    meeting: {
      title: "Reunión de trabajo",
      icon: "🤝",
      steps: {
        en: [
          { bot: "Let's begin. Could you share your progress?", options: ["We completed the first phase and are testing the prototype.", "My passport is in my bag.", "I'd like tea, please."], correct: 0, explanation: "La respuesta informa el avance del proyecto." },
          { bot: "What is the main blocker?", options: ["We need final approval from the client.", "The boarding gate is closed.", "The menu has desserts."], correct: 0, explanation: "“Blocker” significa impedimento o bloqueo del trabajo." },
          { bot: "What is the next step?", options: ["We will deliver the revised version on Friday.", "I will order another coffee.", "I need to check my luggage."], correct: 0, explanation: "La opción define claramente una acción y una fecha." }
        ],
        fr: [
          { bot: "Commençons. Pouvez-vous présenter vos progrès ?", options: ["Nous avons terminé la première phase et testons le prototype.", "Mon passeport est dans mon sac.", "Je voudrais du thé."], correct: 0, explanation: "La respuesta informa el progreso." },
          { bot: "Quel est le principal obstacle ?", options: ["Nous attendons l'approbation finale du client.", "La porte d'embarquement est fermée.", "Le menu propose des desserts."], correct: 0, explanation: "La opción identifica un bloqueo real del proyecto." },
          { bot: "Quelle est la prochaine étape ?", options: ["Nous livrerons la version révisée vendredi.", "Je vais commander un autre café.", "Je dois vérifier mes bagages."], correct: 0, explanation: "La respuesta define acción y plazo." }
        ],
        de: [
          { bot: "Beginnen wir. Können Sie über den Fortschritt berichten?", options: ["Wir haben die erste Phase abgeschlossen und testen den Prototyp.", "Mein Pass ist in meiner Tasche.", "Ich möchte Tee."], correct: 0, explanation: "La respuesta informa el avance." },
          { bot: "Was ist das größte Hindernis?", options: ["Wir brauchen die endgültige Freigabe des Kunden.", "Der Flugsteig ist geschlossen.", "Die Speisekarte hat Desserts."], correct: 0, explanation: "La opción identifica el bloqueo del proyecto." },
          { bot: "Was ist der nächste Schritt?", options: ["Wir liefern die überarbeitete Version am Freitag.", "Ich bestelle noch einen Kaffee.", "Ich muss mein Gepäck prüfen."], correct: 0, explanation: "La opción presenta acción y fecha." }
        ]
      }
    }
  };

  const ACHIEVEMENTS = [
    { id: "first_lesson", icon: "🌱", name: "Primer paso", text: "Completa tu primera lección." },
    { id: "xp_100", icon: "⚡", name: "Energía 100", text: "Acumula 100 XP." },
    { id: "streak_3", icon: "🔥", name: "Constancia", text: "Mantén una racha de 3 días." },
    { id: "polyglot", icon: "🌍", name: "Políglota", text: "Practica los tres idiomas." },
    { id: "speaker", icon: "🎙️", name: "Conversador", text: "Completa 4 conversaciones." },
    { id: "lexicographer", icon: "📚", name: "Lexicógrafo", text: "Guarda 5 palabras." }
  ];

  let state = IdiomaxStore.getUserData();
  let selectedLanguage = state.profile.preferredLanguage || "en";
  let selectedScenario = "cafe";
  let conversationIndex = 0;
  let conversationScore = 0;
  let editingDictionaryId = null;

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[character]));
  }

  function languageLabel(code) {
    const language = LANGUAGES[code];
    return `${language.flag} ${language.name}`;
  }

  function totalXP() {
    return Object.values(state.progress).reduce((sum, item) => sum + item.xp, 0);
  }

  function totalLessons() {
    return Object.values(state.progress).reduce((sum, item) => sum + item.completedLessons.length, 0);
  }

  function refreshState() {
    state = IdiomaxStore.getUserData();
  }

  function toast(message, type = "") {
    const region = $("#toastRegion");
    const element = document.createElement("div");
    element.className = `toast ${type}`;
    element.setAttribute("role", "status");
    element.textContent = message;
    region.append(element);
    setTimeout(() => element.remove(), 3200);
  }

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme || "light";
    $("#themeToggle").textContent = state.theme === "dark" ? "☀️" : "🌙";
    $("#themeToggle").setAttribute("aria-label", state.theme === "dark" ? "Activar modo claro" : "Activar modo oscuro");
  }

  function renderUser() {
    const profile = state.profile;
    $("#miniName").textContent = profile.name;
    $("#miniEmail").textContent = profile.email;
    $("#welcomeName").textContent = profile.name.split(" ")[0];
    $("#profileAvatar").textContent = profile.avatar || "🗣️";
  }

  function navigate(viewId) {
    $$(".view").forEach((view) => view.classList.toggle("active", view.id === viewId));
    $$(".nav-button[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === viewId));
    const activeButton = $(`.nav-button[data-view="${viewId}"]`);
    $("#pageTitle").textContent = activeButton?.dataset.title || "Idiomax";
    $("#sidebar").classList.remove("open");

    if (viewId === "dashboard") renderDashboard();
    if (viewId === "courses") renderCourses();
    if (viewId === "conversation") renderConversationSelector();
    if (viewId === "dictionary") renderDictionary();
    if (viewId === "profile") renderProfile();
  }

  function renderDashboard() {
    refreshState();
    renderUser();

    $("#totalXP").textContent = totalXP();
    $("#streakCount").textContent = state.streak.count;
    $("#lessonsCount").textContent = totalLessons();
    $("#wordsCount").textContent = state.dictionary.length;

    const today = IdiomaxStore.formatDay();
    const todayXP = state.activity[today] || 0;
    const goal = Number(state.profile.dailyGoal) || 30;
    $("#goalText").textContent = `${todayXP} / ${goal} XP`;
    $("#goalFill").style.width = `${Math.min(100, (todayXP / goal) * 100)}%`;

    renderActivityChart();
    renderAchievements();
  }

  function renderActivityChart() {
    const canvas = $("#activityChart");
    const context = canvas.getContext("2d");
    const ratio = window.devicePixelRatio || 1;
    const displayWidth = canvas.clientWidth || 600;
    const displayHeight = 230;

    canvas.width = displayWidth * ratio;
    canvas.height = displayHeight * ratio;
    context.scale(ratio, ratio);
    context.clearRect(0, 0, displayWidth, displayHeight);

    const styles = getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue("--primary").trim();
    const muted = styles.getPropertyValue("--muted").trim();
    const surface2 = styles.getPropertyValue("--surface-2").trim();

    const days = [];
    for (let offset = 6; offset >= 0; offset -= 1) {
      const date = new Date();
      date.setDate(date.getDate() - offset);
      days.push({
        key: IdiomaxStore.formatDay(date),
        label: date.toLocaleDateString("es-PE", { weekday: "short" }),
        xp: state.activity[IdiomaxStore.formatDay(date)] || 0
      });
    }

    const padding = { top: 20, right: 10, bottom: 34, left: 26 };
    const chartWidth = displayWidth - padding.left - padding.right;
    const chartHeight = displayHeight - padding.top - padding.bottom;
    const max = Math.max(30, ...days.map((day) => day.xp));
    const gap = 10;
    const barWidth = Math.max(15, (chartWidth - gap * 6) / 7);

    context.font = "12px system-ui";
    context.textAlign = "center";

    days.forEach((day, index) => {
      const x = padding.left + index * (barWidth + gap);
      const height = (day.xp / max) * chartHeight;
      const y = padding.top + chartHeight - height;

      context.fillStyle = surface2;
      context.fillRect(x, padding.top, barWidth, chartHeight);
      context.fillStyle = primary;
      context.fillRect(x, y, barWidth, height);

      context.fillStyle = muted;
      context.fillText(day.label, x + barWidth / 2, displayHeight - 10);
      if (day.xp > 0) context.fillText(`${day.xp}`, x + barWidth / 2, Math.max(12, y - 5));
    });
  }

  function renderAchievements() {
    $("#achievementList").innerHTML = ACHIEVEMENTS.map((achievement) => {
      const earned = state.achievements.includes(achievement.id);
      return `
        <article class="achievement ${earned ? "" : "locked"}">
          <div class="achievement-icon">${achievement.icon}</div>
          <div>
            <strong>${escapeHTML(achievement.name)} ${earned ? "✓" : "🔒"}</strong>
            <small>${escapeHTML(achievement.text)}</small>
          </div>
        </article>`;
    }).join("");
  }

  function renderLanguageTabs(containerId, activeLanguage, callbackName) {
    const container = $(containerId);
    container.innerHTML = Object.entries(LANGUAGES).map(([code, language]) => `
      <button class="tab-button ${code === activeLanguage ? "active" : ""}" type="button" data-language="${code}">
        ${language.flag} ${language.name}
      </button>
    `).join("");

    $$("[data-language]", container).forEach((button) => {
      button.addEventListener("click", () => {
        selectedLanguage = button.dataset.language;
        if (callbackName === "courses") renderCourses();
        if (callbackName === "conversation") {
          resetConversation();
          renderConversationSelector();
        }
      });
    });
  }

  function renderCourses() {
    refreshState();
    renderLanguageTabs("#courseLanguageTabs", selectedLanguage, "courses");
    const language = LANGUAGES[selectedLanguage];
    const completed = state.progress[selectedLanguage].completedLessons;

    $("#levelsGrid").innerHTML = language.levels.map((level, index) => {
      const lessonId = `${selectedLanguage}-${index + 1}`;
      const isCompleted = completed.includes(lessonId);
      return `
        <article class="level-card">
          <div class="level-number">${index + 1}</div>
          <div>
            <h3>${escapeHTML(level.title)} ${isCompleted ? "✅" : ""}</h3>
            <p>10 expresiones · práctica de traducción y pronunciación</p>
            <div class="word-preview">
              ${level.words.slice(0, 5).map(([word]) => `<span class="word-chip">${escapeHTML(word)}</span>`).join("")}
            </div>
          </div>
          <div class="level-actions">
            <button class="btn btn-primary btn-small" type="button" data-start-lesson="${index}">Practicar</button>
            <button class="btn btn-outline btn-small" type="button" data-listen-level="${index}">Escuchar</button>
          </div>
        </article>`;
    }).join("");

    $$("[data-start-lesson]").forEach((button) => {
      button.addEventListener("click", () => startLesson(Number(button.dataset.startLesson)));
    });
    $$("[data-listen-level]").forEach((button) => {
      button.addEventListener("click", () => {
        const level = language.levels[Number(button.dataset.listenLevel)];
        speak(level.words.slice(0, 3).map(([word]) => word).join(". "), selectedLanguage);
      });
    });
  }

  function shuffle(items) {
    const array = [...items];
    for (let index = array.length - 1; index > 0; index -= 1) {
      const random = Math.floor(Math.random() * (index + 1));
      [array[index], array[random]] = [array[random], array[index]];
    }
    return array;
  }

  function startLesson(levelIndex) {
    const level = LANGUAGES[selectedLanguage].levels[levelIndex];
    const questions = shuffle(level.words).slice(0, 5);
    let questionIndex = 0;
    let score = 0;

    const modal = $("#lessonModal");
    const body = $("#lessonBody");
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    const renderQuestion = () => {
      if (questionIndex >= questions.length) {
        const xp = score * 10;
        IdiomaxStore.awardXP({
          language: selectedLanguage,
          xp,
          type: "lesson",
          title: `${LANGUAGES[selectedLanguage].name}: ${level.title}`,
          score: Math.round((score / questions.length) * 100),
          lessonId: `${selectedLanguage}-${levelIndex + 1}`
        });
        refreshState();
        body.innerHTML = `
          <div class="empty-state">
            <div class="quiz-celebration">${score >= 4 ? "🏆" : "👏"}</div>
            <h2>Lección completada</h2>
            <p>Obtuviste <strong>${score}/${questions.length}</strong> respuestas correctas y ganaste <strong>${xp} XP</strong>.</p>
            <button class="btn btn-primary" type="button" data-finish-lesson>Continuar</button>
          </div>`;
        $("[data-finish-lesson]").addEventListener("click", closeLessonModal);
        renderDashboard();
        return;
      }

      const [word, answer] = questions[questionIndex];
      const distractors = shuffle(
        level.words.filter(([, translation]) => translation !== answer).map(([, translation]) => translation)
      ).slice(0, 3);
      const options = shuffle([answer, ...distractors]);

      body.innerHTML = `
        <p class="quiz-progress">Pregunta ${questionIndex + 1} de ${questions.length}</p>
        <div class="quiz-word">${escapeHTML(word)}</div>
        <div class="text-center">
          <button class="btn btn-outline btn-small" type="button" data-speak-question>🔊 Escuchar</button>
        </div>
        <p class="muted text-center">Selecciona la traducción correcta.</p>
        <div class="quiz-options">
          ${options.map((option) => `<button class="quiz-option" type="button" data-answer="${escapeHTML(option)}">${escapeHTML(option)}</button>`).join("")}
        </div>
        <div id="quizFeedback"></div>`;

      $("[data-speak-question]").addEventListener("click", () => speak(word, selectedLanguage));
      $$("[data-answer]").forEach((button) => {
        button.addEventListener("click", () => {
          const correct = button.dataset.answer === answer;
          if (correct) score += 1;
          $$("[data-answer]").forEach((item) => {
            item.disabled = true;
            item.classList.toggle("correct", item.dataset.answer === answer);
            if (item === button && !correct) item.classList.add("incorrect");
          });
          $("#quizFeedback").innerHTML = `
            <div class="feedback-box">
              <strong>${correct ? "¡Correcto!" : "Respuesta incorrecta"}</strong>
              <p>${escapeHTML(word)} significa <strong>${escapeHTML(answer)}</strong>.</p>
              <button class="btn btn-primary btn-small" type="button" data-next-question>Siguiente</button>
            </div>`;
          $("[data-next-question]").addEventListener("click", () => {
            questionIndex += 1;
            renderQuestion();
          });
        });
      });
    };

    renderQuestion();
  }

  function closeLessonModal() {
    $("#lessonModal").hidden = true;
    document.body.style.overflow = "";
    renderCourses();
  }

  function speak(text, languageCode = selectedLanguage) {
    if (!("speechSynthesis" in window)) {
      toast("Tu navegador no admite lectura por voz.", "error");
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = LANGUAGES[languageCode].locale;
    utterance.rate = 0.88;
    speechSynthesis.speak(utterance);
  }

  function resetConversation() {
    conversationIndex = 0;
    conversationScore = 0;
  }

  function renderConversationSelector() {
    refreshState();
    renderLanguageTabs("#conversationLanguageTabs", selectedLanguage, "conversation");

    $("#scenarioGrid").innerHTML = Object.entries(CONVERSATIONS).map(([id, scenario]) => `
      <button class="scenario-button ${id === selectedScenario ? "active" : ""}" type="button" data-scenario="${id}">
        ${scenario.icon} ${scenario.title}
      </button>
    `).join("");

    $$("[data-scenario]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedScenario = button.dataset.scenario;
        resetConversation();
        renderConversationSelector();
      });
    });

    const scenario = CONVERSATIONS[selectedScenario];
    $("#conversationTitle").textContent = `${scenario.icon} ${scenario.title}`;
    $("#conversationDescription").textContent = `Practica una situación real en ${LANGUAGES[selectedLanguage].name}.`;
    $("#speechPhrase").value = scenario.steps[selectedLanguage][0].bot;
    renderConversationStep();
  }

  function renderConversationStep() {
    const scenario = CONVERSATIONS[selectedScenario];
    const steps = scenario.steps[selectedLanguage];
    const log = $("#chatLog");
    const options = $("#conversationOptions");

    if (conversationIndex === 0) log.innerHTML = "";

    if (conversationIndex >= steps.length) {
      const percentage = Math.round((conversationScore / steps.length) * 100);
      const xp = conversationScore * 15 + 5;
      IdiomaxStore.awardXP({
        language: selectedLanguage,
        xp,
        type: "conversation",
        title: scenario.title,
        score: percentage
      });
      refreshState();
      log.insertAdjacentHTML("beforeend", `
        <div class="message system">
          Conversación finalizada: ${conversationScore}/${steps.length} respuestas correctas. Ganaste ${xp} XP.
        </div>`);
      options.innerHTML = `<button class="btn btn-primary btn-block" type="button" data-restart-conversation>Practicar de nuevo</button>`;
      $("[data-restart-conversation]").addEventListener("click", () => {
        resetConversation();
        renderConversationStep();
      });
      renderDashboard();
      return;
    }

    const step = steps[conversationIndex];
    log.insertAdjacentHTML("beforeend", `
      <div class="message bot">
        ${escapeHTML(step.bot)}
        <div class="message-audio">
          <button class="btn btn-outline btn-small" type="button" data-speak-bot>🔊 Escuchar</button>
        </div>
      </div>`);
    $("#speechPhrase").value = step.bot;
    log.scrollTop = log.scrollHeight;

    options.innerHTML = step.options.map((option, index) => `
      <button class="answer-option" type="button" data-conversation-answer="${index}">
        ${escapeHTML(option)}
      </button>
    `).join("");

    $("[data-speak-bot]", log.lastElementChild).addEventListener("click", () => speak(step.bot));
    $$("[data-conversation-answer]").forEach((button) => {
      button.addEventListener("click", () => selectConversationAnswer(Number(button.dataset.conversationAnswer)));
    });
  }

  function selectConversationAnswer(selectedIndex) {
    const step = CONVERSATIONS[selectedScenario].steps[selectedLanguage][conversationIndex];
    const correct = selectedIndex === step.correct;
    if (correct) conversationScore += 1;

    const buttons = $$("[data-conversation-answer]");
    buttons.forEach((button, index) => {
      button.disabled = true;
      button.classList.toggle("correct", index === step.correct);
      if (index === selectedIndex && !correct) button.classList.add("incorrect");
    });

    $("#chatLog").insertAdjacentHTML("beforeend", `
      <div class="message user">${escapeHTML(step.options[selectedIndex])}</div>
      <div class="message system"><strong>${correct ? "✅ Correcto" : "❌ Incorrecto"}.</strong> ${escapeHTML(step.explanation)}</div>
    `);
    $("#conversationOptions").insertAdjacentHTML("beforeend", `
      <button class="btn btn-primary btn-block" type="button" data-next-conversation>Continuar</button>
    `);
    $("[data-next-conversation]").addEventListener("click", () => {
      conversationIndex += 1;
      renderConversationStep();
    });
    $("#chatLog").scrollTop = $("#chatLog").scrollHeight;
  }

  function similarity(a, b) {
    const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}\s]/gu, "").trim();
    const first = normalize(a);
    const second = normalize(b);
    if (!first || !second) return 0;

    const matrix = Array.from({ length: first.length + 1 }, () => Array(second.length + 1).fill(0));
    for (let i = 0; i <= first.length; i += 1) matrix[i][0] = i;
    for (let j = 0; j <= second.length; j += 1) matrix[0][j] = j;

    for (let i = 1; i <= first.length; i += 1) {
      for (let j = 1; j <= second.length; j += 1) {
        const cost = first[i - 1] === second[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }
    return Math.round((1 - matrix[first.length][second.length] / Math.max(first.length, second.length)) * 100);
  }

  function startPronunciation() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const target = $("#speechPhrase").value.trim();
    if (!target) {
      toast("Primero escribe o selecciona una frase.", "error");
      return;
    }
    if (!Recognition) {
      $("#pronunciationResult").textContent = "El reconocimiento de voz no está disponible en este navegador. Usa Chrome o Edge y permite el micrófono.";
      return;
    }

    const recognition = new Recognition();
    recognition.lang = LANGUAGES[selectedLanguage].locale;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    $("#pronunciationResult").textContent = "Escuchando... habla ahora.";

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      const result = similarity(target, transcript);
      $("#pronunciationResult").innerHTML = `
        Dijiste: <strong>${escapeHTML(transcript)}</strong><br>
        Similitud aproximada: <strong>${result}%</strong>.
        ${result >= 80 ? "¡Muy buena pronunciación!" : "Escucha el modelo y vuelve a intentarlo."}`;
    };
    recognition.onerror = (event) => {
      $("#pronunciationResult").textContent = `No se pudo reconocer la voz: ${event.error}.`;
    };
    recognition.start();
  }

  function renderDictionary() {
    refreshState();
    const search = ($("#dictionarySearch").value || "").trim().toLowerCase();
    const language = $("#dictionaryFilter").value || "all";
    const entries = state.dictionary.filter((entry) => {
      const matchesText = !search || [entry.word, entry.translation, entry.example].some((value) => String(value).toLowerCase().includes(search));
      const matchesLanguage = language === "all" || entry.language === language;
      return matchesText && matchesLanguage;
    });

    $("#dictionaryList").innerHTML = entries.length ? entries.map((entry) => `
      <article class="dictionary-item">
        <div>
          <strong>${escapeHTML(entry.word)} ${LANGUAGES[entry.language]?.flag || ""}</strong>
          <span>${escapeHTML(entry.translation)}</span>
          <small>${entry.example ? escapeHTML(entry.example) : "Sin ejemplo"}</small>
        </div>
        <div class="item-actions">
          <button class="btn btn-outline btn-small" type="button" data-edit-word="${entry.id}" aria-label="Editar ${escapeHTML(entry.word)}">✏️</button>
          <button class="btn btn-danger btn-small" type="button" data-delete-word="${entry.id}" aria-label="Eliminar ${escapeHTML(entry.word)}">🗑️</button>
        </div>
      </article>
    `).join("") : `<div class="empty-state">No hay palabras que coincidan. Agrega tu primera palabra al diccionario.</div>`;

    $$("[data-edit-word]").forEach((button) => {
      button.addEventListener("click", () => editDictionaryEntry(button.dataset.editWord));
    });
    $$("[data-delete-word]").forEach((button) => {
      button.addEventListener("click", () => deleteDictionaryEntry(button.dataset.deleteWord));
    });
  }

  function editDictionaryEntry(id) {
    const entry = state.dictionary.find((item) => item.id === id);
    if (!entry) return;
    editingDictionaryId = id;
    $("#dictionaryLanguage").value = entry.language;
    $("#dictionaryWord").value = entry.word;
    $("#dictionaryTranslation").value = entry.translation;
    $("#dictionaryExample").value = entry.example;
    $("#dictionarySubmit").textContent = "Actualizar palabra";
    $("#dictionaryCancel").hidden = false;
    $("#dictionaryWord").focus();
  }

  function resetDictionaryForm() {
    editingDictionaryId = null;
    $("#dictionaryForm").reset();
    $("#dictionarySubmit").textContent = "Guardar palabra";
    $("#dictionaryCancel").hidden = true;
  }

  function deleteDictionaryEntry(id) {
    const entry = state.dictionary.find((item) => item.id === id);
    if (!entry) return;
    if (!confirm(`¿Eliminar “${entry.word}” del diccionario?`)) return;
    IdiomaxStore.deleteDictionaryEntry(id);
    refreshState();
    renderDictionary();
    renderDashboard();
    toast("Palabra eliminada.");
  }

  function renderProfile() {
    refreshState();
    $("#profileName").value = state.profile.name;
    $("#profileEmail").value = state.profile.email;
    $("#profileAvatarSelect").value = state.profile.avatar || "🗣️";
    $("#profileGoal").value = state.profile.dailyGoal;
    $("#profileLanguage").value = state.profile.preferredLanguage;
    $("#profileAvatar").textContent = state.profile.avatar || "🗣️";

    $("#historyList").innerHTML = state.history.length ? state.history.slice(0, 12).map((item) => `
      <article class="history-item">
        <div>
          <strong>${escapeHTML(item.title)}</strong>
          <small>${languageLabel(item.language)} · ${new Date(item.date).toLocaleString("es-PE")}</small>
        </div>
        <div><strong>+${item.xp} XP</strong><br><small>${item.score}%</small></div>
      </article>
    `).join("") : `<div class="empty-state">Todavía no tienes actividades registradas.</div>`;
  }

  function bindEvents() {
    $$(".nav-button[data-view]").forEach((button) => {
      button.addEventListener("click", () => navigate(button.dataset.view));
    });

    $("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
    $("#logoutButton").addEventListener("click", IdiomaxStore.logout);
    $("#themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      IdiomaxStore.setTheme(state.theme);
      applyTheme();
      renderActivityChart();
    });

    $("#closeLessonModal").addEventListener("click", closeLessonModal);
    $("#lessonModal").addEventListener("click", (event) => {
      if (event.target === $("#lessonModal")) closeLessonModal();
    });

    $("#listenPhrase").addEventListener("click", () => speak($("#speechPhrase").value));
    $("#recordPhrase").addEventListener("click", startPronunciation);

    $("#dictionaryForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.currentTarget));
      if (!String(values.word).trim() || !String(values.translation).trim()) {
        toast("Completa la palabra y su traducción.", "error");
        return;
      }

      if (editingDictionaryId) {
        IdiomaxStore.updateDictionaryEntry(editingDictionaryId, values);
        toast("Palabra actualizada.", "success");
      } else {
        IdiomaxStore.createDictionaryEntry(values);
        toast("Palabra guardada.", "success");
      }
      refreshState();
      resetDictionaryForm();
      renderDictionary();
      renderDashboard();
    });
    $("#dictionaryCancel").addEventListener("click", resetDictionaryForm);
    $("#dictionarySearch").addEventListener("input", renderDictionary);
    $("#dictionaryFilter").addEventListener("change", renderDictionary);

    $("#profileForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.currentTarget));
      if (String(values.name).trim().length < 2) {
        toast("Ingresa un nombre válido.", "error");
        return;
      }
      IdiomaxStore.updateProfile({
        name: String(values.name).trim(),
        avatar: values.avatar,
        dailyGoal: Math.max(10, Number(values.dailyGoal) || 30),
        preferredLanguage: values.preferredLanguage
      });
      refreshState();
      selectedLanguage = state.profile.preferredLanguage;
      renderUser();
      renderProfile();
      toast("Perfil actualizado.", "success");
    });

    window.addEventListener("resize", () => {
      if ($("#dashboard").classList.contains("active")) renderActivityChart();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !$("#lessonModal").hidden) closeLessonModal();
    });
  }

  function init() {
    applyTheme();
    renderUser();
    bindEvents();
    renderDashboard();
    renderCourses();
    renderConversationSelector();
    renderDictionary();
    renderProfile();
  }

  init();
})();
