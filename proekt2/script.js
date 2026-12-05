// 1. Данные персонажей для интерактивного переключателя
const CHARACTERS = {
  michael: {
    name: 'Майкл Де Санта',
    monogram: 'M',
    role: 'БЫВШИЙ ГРАБИТЕЛЬ БАНКОВ',
    color: '#38bdf8',
    gradient: 'linear-gradient(145deg, rgba(56, 189, 248, 0.3), rgba(15, 23, 42, 0.92))',
    quote: '«Ты забываешь тысячу вещей каждый день. Пускай эта будет одной из них.»',
    bio: 'Профессиональный грабитель в отставке, живущий в роскошном особняке в Рокфорд-Хиллз по программе защиты свидетелей. Скука и семейные кризисы толкают его обратно в криминал.',
    skills: [
      { label: 'Стрельба (Замедление времени)', value: 92 },
      { label: 'Вождение', value: 74 },
      { label: 'Скрытность', value: 80 },
      { label: 'Выносливость', value: 65 }
    ]
  },
  franklin: {
    name: 'Франклин Клинтон',
    monogram: 'F',
    role: 'УЛИЧНЫЙ ГОНЩИК И РЕШАЛА',
    color: '#2ecc71',
    gradient: 'linear-gradient(145deg, rgba(46, 204, 113, 0.3), rgba(15, 23, 42, 0.92))',
    quote: '«Если хочешь подняться наверх — придётся играть по-крупному.»',
    bio: 'Амбициозный парень из Южного Лос-Сантоса, который вырос из мелкого автоугонщика в ключевого участника самых дерзких ограблений в истории города.',
    skills: [
      { label: 'Вождение (Фокус за рулём)', value: 98 },
      { label: 'Стрельба', value: 78 },
      { label: 'Выносливость', value: 88 },
      { label: 'Скрытность', value: 72 }
    ]
  },
  trevor: {
    name: 'Тревор Филипс',
    monogram: 'T',
    role: 'БЫВШИЙ ПИЛОТ И АНАРХИСТ',
    color: '#fb923c',
    gradient: 'linear-gradient(145deg, rgba(251, 146, 60, 0.32), rgba(15, 23, 42, 0.92))',
    quote: '«Я не сумасшедший, я просто не принимаю правила этого города!»',
    bio: 'Непредсказуемый бывший военный лётчик и старый напарник Майкла, основавший собственную криминальную компанию в пустыне округа Блэйн.',
    skills: [
      { label: 'Пилотирование', value: 96 },
      { label: 'Стрельба и ярость', value: 90 },
      { label: 'Выносливость', value: 85 },
      { label: 'Скрытность', value: 55 }
    ]
  }
};

function renderCharacter(key) {
  const hero = CHARACTERS[key];
  if (!hero) return;

  document.documentElement.style.setProperty('--accent', hero.color);
  document.getElementById('charName').textContent = hero.name;
  document.getElementById('charMonogram').textContent = hero.monogram;
  document.getElementById('charRole').textContent = hero.role;
  document.getElementById('charQuote').textContent = hero.quote;
  document.getElementById('charBio').textContent = hero.bio;
  document.getElementById('charVisual').style.background = hero.gradient;

  const skillsContainer = document.getElementById('charSkills');
  skillsContainer.innerHTML = hero.skills
    .map(
      (s) => `
      <div class="skill-row">
        <div class="skill-top">
          <span>${s.label}</span>
          <span>${s.value}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-fill" style="width: ${s.value}%"></div>
        </div>
      </div>`
    )
    .join('');
}

document.querySelectorAll('.char-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.char-tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderCharacter(btn.dataset.char);
  });
});

renderCharacter('michael');

// 2. Анимация счётчиков в Hero-блоке
document.querySelectorAll('.stat-num').forEach((counter) => {
  const target = Number(counter.dataset.target);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 45));

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      counter.textContent = target;
      clearInterval(timer);
    } else {
      counter.textContent = current;
    }
  }, 30);
});

// 3. Плавное появление блоков при скролле
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// 4. Модальное окно пасхалок
const SECRETS = {
  chiliad: {
    title: 'Загадка горы Чилиад и НЛО',
    text: 'На станции канатной дороги на вершине горы Чилиад нарисована схема с глазом, летающей тарелкой и трещинами. Если пройти игру на 100% и подняться на вершину в 3:00 ночи во время грозы, над смотровой площадкой появится зависший НЛО.'
  },
  ghost: {
    title: 'Призрак Джолин Крэнли-Эванс',
    text: 'На восточном склоне горы Гордо ровно с 23:00 до 00:00 появляется полупрозрачный призрак женщины, а на скале под ней кровью написано имя «Jock». При приближении силуэт исчезает.'
  },
  hatch: {
    title: 'Подводный люк у восточного побережья',
    text: 'Глубоко под водой у восточного берега Сан-Андреаса лежит заваренный металлический люк с освещённым иллюминатором — отсылка к сериалу «Остаться в живых» (Lost). Если подплыть ближе, слышен стук изнутри, расшифровывающийся азбукой Морзе.'
  }
};

const secretModal = document.getElementById('secretModal');
document.querySelectorAll('.secret-card').forEach((card) => {
  card.addEventListener('click', () => {
    const item = SECRETS[card.dataset.secret];
    document.getElementById('secretTitle').textContent = item.title;
    document.getElementById('secretText').textContent = item.text;
    secretModal.classList.add('open');
  });
});

document.getElementById('closeSecretModal').addEventListener('click', () => {
  secretModal.classList.remove('open');
});

// 5. Система Регистрации и Входа (Social Club с сохранением в localStorage)
const authModal = document.getElementById('authModal');
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const switchBtns = document.querySelectorAll('.switch-btn');

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

function setAuthMode(mode) {
  switchBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
  registerForm.classList.toggle('hidden', mode !== 'register');
  loginForm.classList.toggle('hidden', mode !== 'login');
}

function openAuth(mode) {
  setAuthMode(mode);
  authModal.classList.add('open');
}

switchBtns.forEach((btn) => {
  btn.addEventListener('click', () => setAuthMode(btn.dataset.mode));
});

document.getElementById('closeAuthModal').addEventListener('click', () => {
  authModal.classList.remove('open');
});

window.addEventListener('click', (e) => {
  if (e.target === authModal) authModal.classList.remove('open');
  if (e.target === secretModal) secretModal.classList.remove('open');
});

function renderNavbarUser() {
  const authArea = document.getElementById('authArea');
  const currentUser = JSON.parse(localStorage.getItem('gta_current_user'));

  if (currentUser) {
    authArea.innerHTML = `
      <div class="user-badge">
        <span>★ ${currentUser.nickname}</span>
      </div>
      <button class="btn btn-outline" id="logoutBtn">Выйти</button>
    `;
    document.getElementById('logoutBtn').addEventListener('click', () => {
      localStorage.removeItem('gta_current_user');
      renderNavbarUser();
      showToast('Вы вышли из Social Club');
    });
  } else {
    authArea.innerHTML = `
      <button class="btn btn-outline" id="openLoginBtn">Вход</button>
      <button class="btn btn-primary" id="openRegisterBtn">Регистрация</button>
    `;
    document.getElementById('openLoginBtn').addEventListener('click', () => openAuth('login'));
    document.getElementById('openRegisterBtn').addEventListener('click', () => openAuth('register'));
  }
}

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const user = {
    nickname: document.getElementById('regNick').value.trim(),
    email: document.getElementById('regEmail').value.trim().toLowerCase(),
    password: document.getElementById('regPass').value,
    favorite: document.getElementById('regFav').value
  };

  localStorage.setItem('gta_registered_user', JSON.stringify(user));
  localStorage.setItem('gta_current_user', JSON.stringify(user));

  authModal.classList.remove('open');
  registerForm.reset();
  renderNavbarUser();
  showToast(`Добро пожаловать в Лос-Сантос, ${user.nickname}!`);
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPass').value;
  const savedUser = JSON.parse(localStorage.getItem('gta_registered_user'));

  if (savedUser && savedUser.email === email && savedUser.password === password) {
    localStorage.setItem('gta_current_user', JSON.stringify(savedUser));
    authModal.classList.remove('open');
    loginForm.reset();
    renderNavbarUser();
    showToast(`С возвращением, ${savedUser.nickname}!`);
  } else {
    showToast('Неверная почта или пароль — сначала зарегистрируйся!');
  }
});

renderNavbarUser();
// Лёгкая подсветка активной карточки при клике
const cards = document.querySelectorAll('.card');

cards.forEach((card) => {
  card.addEventListener('click', () => {
    cards.forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

document.querySelectorAll('.wide-card img').forEach((img) => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightbox.classList.add('open');
  });
});

lightbox.addEventListener('click', () => {
  lightbox.classList.remove('open');
});

const openRegisterBtn = document.getElementById("open-register-btn");
const closeRegisterBtn = document.getElementById("close-register-btn");
const registerModal = document.getElementById("register-modal");
const registerForm = document.getElementById("register-form");

if (openRegisterBtn && registerModal) {
  openRegisterBtn.addEventListener("click", () => {
    registerModal.classList.add("active");
  });
}

if (closeRegisterBtn && registerModal) {
  closeRegisterBtn.addEventListener("click", () => {
    registerModal.classList.remove("active");
  });
}

if (registerModal) {
  registerModal.addEventListener("click", (event) => {
    if (event.target === registerModal) {
      registerModal.classList.remove("active");
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = document.getElementById("reg-username").value.trim();

    alert(`Аккаунт "${username}" успешно зарегистрирован!`);
    if (openRegisterBtn) {
      openRegisterBtn.textContent = username;
    }

    registerForm.reset();
    registerModal.classList.remove("active");
  });
}


if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = document.getElementById("reg-username").value.trim();

    alert(`Добро пожаловать в Лос-Сантос, ${username}!`);
    if (openRegisterBtn) {
      openRegisterBtn.textContent = username;
    }

    registerForm.reset();
    registerModal.style.display = "none";
  });
}