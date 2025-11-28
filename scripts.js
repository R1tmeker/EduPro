// scripts.js — EduPro Online Courses

document.addEventListener("DOMContentLoaded", () => {
  
  /* ===== Мобильная навигация ===== */
  const burger = document.querySelector("[data-burger]");
  const nav = document.getElementById("nav");
  
  if (burger && nav) {
    burger.addEventListener("click", () => {
      nav.classList.toggle("nav--open");
      burger.classList.toggle("burger--active");
    });
    
    // Закрытие меню при клике на ссылку
    nav.querySelectorAll(".nav__link").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("nav--open");
        burger.classList.remove("burger--active");
      });
    });
  }

  /* ===== Плавная прокрутка ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* ===== Данные курсов ===== */
  const coursesData = {
    web: {
      name: "Веб-разработка с нуля",
      icon: "💻",
      badge: "Программирование",
      totalLessons: 12,
      lessons: {
        1: {
          title: "Введение в HTML",
          content: `
            <h2>Добро пожаловать в мир веб-разработки! 🎉</h2>
            <p>HTML (HyperText Markup Language) — это язык разметки, с помощью которого создаётся структура веб-страниц. Каждый сайт, который вы видите в интернете, построен на основе HTML.</p>
            
            <h3>Что вы узнаете</h3>
            <ul>
              <li>Что такое HTML и как он работает</li>
              <li>Базовая структура HTML-документа</li>
              <li>Основные теги и их назначение</li>
              <li>Как создать свою первую веб-страницу</li>
            </ul>
            
            <h3>Структура HTML-документа</h3>
            <p>Каждый HTML-документ начинается с объявления типа документа и содержит обязательные элементы:</p>
            
            <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="ru"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Моя первая страница&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Привет, мир!&lt;/h1&gt;
  &lt;p&gt;Это моя первая веб-страница.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
            
            <h3>Основные теги</h3>
            <ul>
              <li><code>&lt;h1&gt;</code> - <code>&lt;h6&gt;</code> — заголовки разных уровней</li>
              <li><code>&lt;p&gt;</code> — параграф текста</li>
              <li><code>&lt;a&gt;</code> — ссылка</li>
              <li><code>&lt;img&gt;</code> — изображение</li>
              <li><code>&lt;div&gt;</code> — блочный контейнер</li>
              <li><code>&lt;span&gt;</code> — строчный контейнер</li>
            </ul>
          `,
          quiz: {
            question: "Какой тег используется для создания заголовка первого уровня?",
            options: ["<header>", "<h1>", "<title>", "<heading>"],
            correct: 1
          }
        },
        2: {
          title: "Семантическая вёрстка",
          content: `
            <h2>Семантическая вёрстка HTML5</h2>
            <p>Семантические теги придают смысл содержимому страницы, что важно для доступности и SEO.</p>
            
            <h3>Семантические теги</h3>
            <ul>
              <li><code>&lt;header&gt;</code> — шапка страницы или секции</li>
              <li><code>&lt;nav&gt;</code> — навигация</li>
              <li><code>&lt;main&gt;</code> — основное содержимое</li>
              <li><code>&lt;article&gt;</code> — самостоятельная статья</li>
              <li><code>&lt;section&gt;</code> — тематический раздел</li>
              <li><code>&lt;aside&gt;</code> — боковая панель</li>
              <li><code>&lt;footer&gt;</code> — подвал страницы</li>
            </ul>
          `,
          quiz: {
            question: "Какой тег используется для основного содержимого страницы?",
            options: ["<content>", "<body>", "<main>", "<section>"],
            correct: 2
          }
        }
      }
    },
    design: {
      name: "UI/UX Дизайн",
      icon: "🎨",
      badge: "Дизайн",
      totalLessons: 15,
      lessons: {
        1: {
          title: "Введение в UI/UX",
          content: `
            <h2>Добро пожаловать в мир дизайна! 🎨</h2>
            <p>UI (User Interface) и UX (User Experience) — два взаимосвязанных, но различных аспекта дизайна продуктов.</p>
            
            <h3>Что такое UX?</h3>
            <p>UX (User Experience) — это общее впечатление пользователя от взаимодействия с продуктом. Хороший UX делает продукт удобным, понятным и приятным в использовании.</p>
            
            <h3>Что такое UI?</h3>
            <p>UI (User Interface) — это визуальная часть продукта: кнопки, иконки, цвета, шрифты, анимации. UI отвечает за то, как продукт выглядит.</p>
            
            <h3>Инструменты дизайнера</h3>
            <ul>
              <li><strong>Figma</strong> — основной инструмент для дизайна интерфейсов</li>
              <li><strong>Sketch</strong> — популярен на macOS</li>
              <li><strong>Adobe XD</strong> — от Adobe</li>
              <li><strong>Miro</strong> — для командной работы и исследований</li>
            </ul>
          `,
          quiz: {
            question: "Что означает аббревиатура UX?",
            options: ["User XML", "User Experience", "Universal Exchange", "User Extension"],
            correct: 1
          }
        }
      }
    },
    python: {
      name: "Python для начинающих",
      icon: "🐍",
      badge: "Программирование",
      totalLessons: 18,
      lessons: {
        1: {
          title: "Введение в Python",
          content: `
            <h2>Добро пожаловать в мир Python! 🐍</h2>
            <p>Python — это высокоуровневый язык программирования с простым и понятным синтаксисом. Он отлично подходит для начинающих программистов.</p>
            
            <h3>Почему Python?</h3>
            <ul>
              <li>Простой и читаемый синтаксис</li>
              <li>Огромное сообщество и множество библиотек</li>
              <li>Универсальность: веб, данные, автоматизация, ML</li>
              <li>Востребованность на рынке труда</li>
            </ul>
            
            <h3>Ваша первая программа</h3>
            <pre><code>print("Привет, мир!")</code></pre>
            
            <h3>Переменные</h3>
            <pre><code>name = "Анна"
age = 25
is_student = True

print(f"Меня зовут {name}, мне {age} лет")</code></pre>
          `,
          quiz: {
            question: "Какая функция выводит текст на экран в Python?",
            options: ["echo()", "console.log()", "print()", "write()"],
            correct: 2
          }
        }
      }
    },
    marketing: {
      name: "Digital-маркетинг",
      icon: "📈",
      badge: "Маркетинг",
      totalLessons: 10,
      lessons: {
        1: {
          title: "Основы digital-маркетинга",
          content: `
            <h2>Введение в digital-маркетинг 📈</h2>
            <p>Digital-маркетинг — это продвижение товаров и услуг с использованием цифровых каналов: поисковых систем, социальных сетей, email и других.</p>
            
            <h3>Основные каналы</h3>
            <ul>
              <li><strong>SEO</strong> — поисковая оптимизация</li>
              <li><strong>PPC</strong> — контекстная реклама</li>
              <li><strong>SMM</strong> — маркетинг в соцсетях</li>
              <li><strong>Email-маркетинг</strong> — рассылки</li>
              <li><strong>Контент-маркетинг</strong> — создание полезного контента</li>
            </ul>
          `,
          quiz: {
            question: "Что означает SEO?",
            options: ["Social Email Optimization", "Search Engine Optimization", "Site Enhancement Option", "Server Environment Operation"],
            correct: 1
          }
        }
      }
    },
    datascience: {
      name: "Data Science",
      icon: "📊",
      badge: "Data Science",
      totalLessons: 20,
      lessons: {
        1: {
          title: "Введение в Data Science",
          content: `
            <h2>Добро пожаловать в мир данных! 📊</h2>
            <p>Data Science — это междисциплинарная область, объединяющая статистику, программирование и бизнес-анализ для извлечения инсайтов из данных.</p>
            
            <h3>Что делает Data Scientist?</h3>
            <ul>
              <li>Сбор и очистка данных</li>
              <li>Exploratory Data Analysis (EDA)</li>
              <li>Построение предиктивных моделей</li>
              <li>Визуализация и презентация результатов</li>
            </ul>
            
            <h3>Инструменты</h3>
            <ul>
              <li><strong>Python</strong> — основной язык</li>
              <li><strong>pandas</strong> — работа с данными</li>
              <li><strong>numpy</strong> — численные вычисления</li>
              <li><strong>matplotlib, seaborn</strong> — визуализация</li>
              <li><strong>scikit-learn</strong> — машинное обучение</li>
            </ul>
          `,
          quiz: {
            question: "Какая библиотека используется для работы с таблицами данных в Python?",
            options: ["numpy", "pandas", "matplotlib", "sklearn"],
            correct: 1
          }
        }
      }
    },
    english: {
      name: "Английский для IT",
      icon: "🌍",
      badge: "Языки",
      totalLessons: 25,
      lessons: {
        1: {
          title: "IT Vocabulary Basics",
          content: `
            <h2>IT Vocabulary Basics 🌍</h2>
            <p>Welcome to English for IT professionals! In this course, you'll learn essential vocabulary and communication skills.</p>
            
            <h3>Hardware Terms</h3>
            <ul>
              <li><strong>CPU</strong> — Central Processing Unit (процессор)</li>
              <li><strong>RAM</strong> — Random Access Memory (оперативная память)</li>
              <li><strong>HDD/SSD</strong> — Hard Disk Drive / Solid State Drive</li>
              <li><strong>GPU</strong> — Graphics Processing Unit (видеокарта)</li>
            </ul>
            
            <h3>Software Terms</h3>
            <ul>
              <li><strong>OS</strong> — Operating System</li>
              <li><strong>API</strong> — Application Programming Interface</li>
              <li><strong>GUI</strong> — Graphical User Interface</li>
              <li><strong>IDE</strong> — Integrated Development Environment</li>
            </ul>
          `,
          quiz: {
            question: "What does API stand for?",
            options: ["Application Program Integration", "Application Programming Interface", "Automated Program Interface", "Application Process Interface"],
            correct: 1
          }
        }
      }
    }
  };

  /* ===== Прогресс курсов (localStorage) ===== */
  const getProgress = (courseId) => {
    const progress = JSON.parse(localStorage.getItem("eduproProgress") || "{}");
    return progress[courseId] || { completed: [] };
  };

  const saveProgress = (courseId, lessonNum) => {
    const progress = JSON.parse(localStorage.getItem("eduproProgress") || "{}");
    if (!progress[courseId]) {
      progress[courseId] = { completed: [] };
    }
    if (!progress[courseId].completed.includes(lessonNum)) {
      progress[courseId].completed.push(lessonNum);
    }
    localStorage.setItem("eduproProgress", JSON.stringify(progress));
  };

  const updateProgressUI = (courseId, totalLessons) => {
    const progress = getProgress(courseId);
    const completedCount = progress.completed.length;
    const percent = Math.round((completedCount / totalLessons) * 100);
    
    const progressFill = document.querySelector(".progress-bar__fill");
    const progressPercent = document.getElementById("progress-percent");
    const progressText = document.querySelector(".progress-text");
    
    if (progressFill) {
      progressFill.style.width = percent + "%";
    }
    if (progressPercent) {
      progressPercent.textContent = percent;
    }
    if (progressText) {
      progressText.innerHTML = `Прогресс: <span id="progress-percent">${percent}</span>% (${completedCount} из ${totalLessons} уроков)`;
    }
    
    // Обновляем sidebar progress
    const sidebarFill = document.getElementById("sidebar-progress");
    const sidebarText = document.getElementById("sidebar-progress-text");
    if (sidebarFill) {
      sidebarFill.style.width = percent + "%";
    }
    if (sidebarText) {
      sidebarText.textContent = percent + "% завершено";
    }
  };

  /* ===== Страница урока ===== */
  const isLessonPage = window.location.pathname.includes("lesson.html");
  
  if (isLessonPage) {
    const params = new URLSearchParams(window.location.search);
    const courseId = params.get("course");
    const lessonNum = parseInt(params.get("lesson"));
    
    const course = coursesData[courseId];
    
    if (course) {
      const lesson = course.lessons[lessonNum] || {
        title: `Урок ${lessonNum}`,
        content: `<h2>Урок ${lessonNum}</h2><p>Содержимое этого урока скоро будет добавлено. Пожалуйста, следите за обновлениями!</p><p>А пока вы можете изучить другие доступные уроки курса.</p>`,
        quiz: null
      };
      
      // Заполняем контент
      document.getElementById("lesson-title").textContent = lesson.title;
      document.getElementById("lesson-body").innerHTML = lesson.content;
      document.getElementById("lesson-badge").textContent = `${course.icon} ${course.badge}`;
      document.getElementById("lesson-counter").textContent = `Урок ${lessonNum} из ${course.totalLessons}`;
      document.getElementById("back-to-course").href = `course-${courseId}.html`;
      document.title = `${lesson.title} — ${course.name} — EduPro`;
      
      // Обновляем прогресс
      updateProgressUI(courseId, course.totalLessons);
      
      // Навигация между уроками
      const prevBtn = document.getElementById("prev-lesson");
      const nextBtn = document.getElementById("next-lesson");
      const completeBtn = document.getElementById("complete-lesson");
      
      if (lessonNum <= 1) {
        prevBtn.disabled = true;
      } else {
        prevBtn.addEventListener("click", () => {
          window.location.href = `lesson.html?course=${courseId}&lesson=${lessonNum - 1}`;
        });
      }
      
      if (lessonNum >= course.totalLessons) {
        nextBtn.textContent = "Завершить курс 🎉";
        nextBtn.addEventListener("click", () => {
          window.location.href = `course-${courseId}.html`;
        });
      } else {
        nextBtn.addEventListener("click", () => {
          window.location.href = `lesson.html?course=${courseId}&lesson=${lessonNum + 1}`;
        });
      }
      
      // Отметить урок как пройденный
      completeBtn.addEventListener("click", () => {
        saveProgress(courseId, lessonNum);
        updateProgressUI(courseId, course.totalLessons);
        completeBtn.textContent = "✓ Урок пройден!";
        completeBtn.disabled = true;
        completeBtn.style.opacity = "0.6";
      });
      
      // Проверяем, пройден ли урок
      const progress = getProgress(courseId);
      if (progress.completed.includes(lessonNum)) {
        completeBtn.textContent = "✓ Урок пройден!";
        completeBtn.disabled = true;
        completeBtn.style.opacity = "0.6";
      }
      
      // Quiz
      if (lesson.quiz) {
        const quizContainer = document.getElementById("lesson-quiz");
        const questionEl = document.getElementById("quiz-question");
        const optionsEl = document.getElementById("quiz-options");
        const resultEl = document.getElementById("quiz-result");
        
        questionEl.textContent = lesson.quiz.question;
        
        lesson.quiz.options.forEach((option, index) => {
          const btn = document.createElement("button");
          btn.className = "quiz-option";
          btn.textContent = option;
          btn.addEventListener("click", () => {
            document.querySelectorAll(".quiz-option").forEach(b => {
              b.classList.remove("correct", "incorrect");
              b.disabled = true;
            });
            
            if (index === lesson.quiz.correct) {
              btn.classList.add("correct");
              resultEl.className = "quiz-result success";
              resultEl.textContent = "🎉 Правильно! Отличная работа!";
            } else {
              btn.classList.add("incorrect");
              document.querySelectorAll(".quiz-option")[lesson.quiz.correct].classList.add("correct");
              resultEl.className = "quiz-result error";
              resultEl.textContent = "❌ Неправильно. Посмотрите правильный ответ выше.";
            }
          });
          optionsEl.appendChild(btn);
        });
      } else {
        document.getElementById("lesson-quiz").style.display = "none";
      }
      
      // TOC
      const tocList = document.getElementById("lesson-toc");
      const headings = document.querySelectorAll(".lesson-content__body h2, .lesson-content__body h3");
      headings.forEach((heading, index) => {
        heading.id = `heading-${index}`;
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#heading-${index}`;
        a.textContent = heading.textContent;
        li.appendChild(a);
        tocList.appendChild(li);
      });
    }
  }

  /* ===== Страницы курсов — обновление прогресса ===== */
  const coursePages = ["course-web", "course-design", "course-python", "course-marketing", "course-datascience", "course-english"];
  const currentPage = window.location.pathname;
  
  coursePages.forEach(page => {
    if (currentPage.includes(page)) {
      const courseId = page.replace("course-", "");
      const course = coursesData[courseId];
      if (course) {
        updateProgressUI(courseId, course.totalLessons);
        
        // Отмечаем пройденные уроки
        const progress = getProgress(courseId);
        document.querySelectorAll(".lesson-card").forEach(card => {
          const lessonNum = parseInt(card.dataset.lesson);
          if (progress.completed.includes(lessonNum)) {
            card.style.borderColor = "var(--success)";
            const btn = card.querySelector(".button");
            if (btn) {
              btn.textContent = "Пройден ✓";
              btn.classList.remove("button--primary");
              btn.classList.add("button--success");
            }
          }
        });
      }
    }
  });
});

