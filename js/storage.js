/* =========================================================
   IDIOMAX - Persistencia y autenticación local
   Los usuarios se almacenan de forma separada y cada perfil
   tiene su propio progreso. Las contraseñas se guardan como
   hash SHA-256; no se almacena la contraseña en texto plano.
   ========================================================= */

(() => {
  "use strict";

  const KEYS = {
    users: "idiomax_users_v1",
    session: "idiomax_session_v1",
    dataPrefix: "idiomax_user_data_v1_"
  };

  const defaultData = (user) => ({
    profile: {
      name: user.name,
      email: user.email,
      avatar: "🗣️",
      dailyGoal: 30,
      preferredLanguage: "en"
    },
    progress: {
      en: { xp: 0, completedLessons: [], currentLevel: 1 },
      fr: { xp: 0, completedLessons: [], currentLevel: 1 },
      de: { xp: 0, completedLessons: [], currentLevel: 1 }
    },
    streak: { count: 0, lastStudyDate: null },
    activity: {},
    achievements: [],
    dictionary: [],
    history: [],
    theme: "light"
  });

  const parse = (value, fallback) => {
    try {
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn("Idiomax: dato local inválido, se usará valor seguro.", error);
      return fallback;
    }
  };

  const uid = () =>
    (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`);

  const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

  async function hashText(text) {
    const data = new TextEncoder().encode(String(text));
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  function getUsers() {
    return parse(localStorage.getItem(KEYS.users), []);
  }

  function saveUsers(users) {
    localStorage.setItem(KEYS.users, JSON.stringify(users));
  }

  async function register({ name, email, password }) {
    const cleanName = String(name || "").trim();
    const cleanEmail = normalizeEmail(email);

    if (cleanName.length < 2) throw new Error("Ingresa un nombre válido.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) throw new Error("Ingresa un correo válido.");
    if (String(password).length < 6) throw new Error("La contraseña debe tener al menos 6 caracteres.");

    const users = getUsers();
    if (users.some((user) => user.email === cleanEmail)) {
      throw new Error("Este correo ya está registrado.");
    }

    const user = {
      id: uid(),
      name: cleanName,
      email: cleanEmail,
      passwordHash: await hashText(password),
      createdAt: new Date().toISOString()
    };

    users.push(user);
    saveUsers(users);
    localStorage.setItem(KEYS.dataPrefix + user.id, JSON.stringify(defaultData(user)));
    localStorage.setItem(KEYS.session, user.id);
    return { id: user.id, name: user.name, email: user.email };
  }

  async function login({ email, password }) {
    const cleanEmail = normalizeEmail(email);
    const passwordHash = await hashText(password);
    const user = getUsers().find(
      (item) => item.email === cleanEmail && item.passwordHash === passwordHash
    );

    if (!user) throw new Error("Correo o contraseña incorrectos.");

    localStorage.setItem(KEYS.session, user.id);
    return { id: user.id, name: user.name, email: user.email };
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
    window.location.href = "login.html";
  }

  function currentUser() {
    const userId = localStorage.getItem(KEYS.session);
    if (!userId) return null;
    const user = getUsers().find((item) => item.id === userId);
    return user ? { id: user.id, name: user.name, email: user.email } : null;
  }

  function requireAuth() {
    const user = currentUser();
    if (!user) {
      window.location.replace("login.html");
      return null;
    }
    return user;
  }

  function getUserData() {
    const user = currentUser();
    if (!user) return null;

    const stored = parse(localStorage.getItem(KEYS.dataPrefix + user.id), null);
    const base = defaultData(user);
    if (!stored) {
      saveUserData(base);
      return base;
    }

    // Mezcla defensiva para conservar compatibilidad si se añaden campos nuevos.
    return {
      ...base,
      ...stored,
      profile: { ...base.profile, ...(stored.profile || {}) },
      progress: {
        en: { ...base.progress.en, ...(stored.progress?.en || {}) },
        fr: { ...base.progress.fr, ...(stored.progress?.fr || {}) },
        de: { ...base.progress.de, ...(stored.progress?.de || {}) }
      },
      streak: { ...base.streak, ...(stored.streak || {}) },
      activity: stored.activity || {},
      achievements: stored.achievements || [],
      dictionary: stored.dictionary || [],
      history: stored.history || []
    };
  }

  function saveUserData(data) {
    const user = currentUser();
    if (!user) throw new Error("No existe una sesión activa.");
    localStorage.setItem(KEYS.dataPrefix + user.id, JSON.stringify(data));
  }

  function formatDay(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function dayDifference(a, b) {
    const one = new Date(`${a}T00:00:00`);
    const two = new Date(`${b}T00:00:00`);
    return Math.round((two - one) / 86400000);
  }

  function calculateAchievements(data) {
    const totalXP = Object.values(data.progress).reduce((sum, item) => sum + item.xp, 0);
    const totalLessons = Object.values(data.progress)
      .reduce((sum, item) => sum + item.completedLessons.length, 0);
    const completedConversations = data.history.filter((item) => item.type === "conversation").length;

    const checks = {
      first_lesson: totalLessons >= 1,
      xp_100: totalXP >= 100,
      streak_3: data.streak.count >= 3,
      polyglot: Object.values(data.progress).filter((item) => item.xp > 0).length >= 3,
      speaker: completedConversations >= 4,
      lexicographer: data.dictionary.length >= 5
    };

    data.achievements = Object.entries(checks)
      .filter(([, earned]) => earned)
      .map(([id]) => id);
  }

  function awardXP({ language = "en", xp = 0, type = "lesson", title = "Actividad", score = 0, lessonId = null }) {
    const data = getUserData();
    if (!data || !data.progress[language]) return null;

    const numericXP = Math.max(0, Number(xp) || 0);
    data.progress[language].xp += numericXP;

    if (lessonId && !data.progress[language].completedLessons.includes(lessonId)) {
      data.progress[language].completedLessons.push(lessonId);
      const inferredLevel = Number(String(lessonId).split("-").pop()) || 1;
      data.progress[language].currentLevel = Math.min(5, Math.max(data.progress[language].currentLevel, inferredLevel));
    }

    const today = formatDay();
    data.activity[today] = (data.activity[today] || 0) + numericXP;

    if (!data.streak.lastStudyDate) {
      data.streak.count = 1;
    } else {
      const difference = dayDifference(data.streak.lastStudyDate, today);
      if (difference === 1) data.streak.count += 1;
      if (difference > 1) data.streak.count = 1;
    }
    data.streak.lastStudyDate = today;

    data.history.unshift({
      id: uid(),
      type,
      language,
      title,
      score,
      xp: numericXP,
      date: new Date().toISOString()
    });
    data.history = data.history.slice(0, 60);

    calculateAchievements(data);
    saveUserData(data);
    return data;
  }

  function updateProfile(changes) {
    const data = getUserData();
    const user = currentUser();
    if (!data || !user) return;

    data.profile = { ...data.profile, ...changes };
    const users = getUsers();
    const index = users.findIndex((item) => item.id === user.id);
    if (index >= 0) {
      users[index].name = data.profile.name;
      saveUsers(users);
    }
    saveUserData(data);
  }

  function createDictionaryEntry(entry) {
    const data = getUserData();
    const newEntry = {
      id: uid(),
      language: entry.language,
      word: String(entry.word).trim(),
      translation: String(entry.translation).trim(),
      example: String(entry.example || "").trim(),
      createdAt: new Date().toISOString()
    };
    data.dictionary.unshift(newEntry);
    calculateAchievements(data);
    saveUserData(data);
    return newEntry;
  }

  function updateDictionaryEntry(id, changes) {
    const data = getUserData();
    const index = data.dictionary.findIndex((item) => item.id === id);
    if (index < 0) throw new Error("No se encontró la palabra.");
    data.dictionary[index] = {
      ...data.dictionary[index],
      ...changes,
      word: String(changes.word).trim(),
      translation: String(changes.translation).trim(),
      example: String(changes.example || "").trim()
    };
    saveUserData(data);
  }

  function deleteDictionaryEntry(id) {
    const data = getUserData();
    data.dictionary = data.dictionary.filter((item) => item.id !== id);
    saveUserData(data);
  }

  function setTheme(theme) {
    const data = getUserData();
    if (!data) return;
    data.theme = theme === "dark" ? "dark" : "light";
    saveUserData(data);
  }

  window.IdiomaxStore = {
    register,
    login,
    logout,
    currentUser,
    requireAuth,
    getUserData,
    saveUserData,
    awardXP,
    updateProfile,
    createDictionaryEntry,
    updateDictionaryEntry,
    deleteDictionaryEntry,
    setTheme,
    formatDay
  };
})();
