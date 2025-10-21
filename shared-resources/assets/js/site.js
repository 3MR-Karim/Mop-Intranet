
  $(function () {
    var rtlVal = $("html").attr("dir") === "rtl";

    var baseOptions = {
      mouseDrag: false,
      touchDrag: false,
      nav: true,
      dots: true,
      autoplay: true,
      autoplayTimeout: 5000,
      autoplayHoverPause: true,
      rtl: rtlVal,
      navText: [
        '<i class="fa-regular fa-arrow-left"></i>',
        '<i class="fa-regular fa-arrow-right"></i>',
      ],
      responsiveClass: true,
      responsive: {
        0: {
          mouseDrag: true,
          touchDrag: true,
          nav: false,
          dots: true,
        },
      },
    };

    function initOwl(selectors, options) {
      selectors.forEach(function (sel) {
        var $el = $(sel);
        if ($el.length) {
          $el.owlCarousel(
            $.extend(true, {}, baseOptions, options, {
              onInitialized: function (event) {
                toggleNavVisibility(event);
                fixAccessibility(); // ✅ نضيف الفنكشن بعد ما الكاروسيل يبدأ
              },
              onResized: function (event) {
                toggleNavVisibility(event);
              },
            })
          );
        }
      });
    }

    function toggleNavVisibility(event) {
      var $el = $(event.target);
      var totalItems = event.item.count;
      var visibleItems = event.page.size;

      if (totalItems <= visibleItems) {
        $el.find(".owl-nav").hide();
      } else {
        $el.find(".owl-nav").show();
      }
    }

    // 🟢 نبدأ الكاروسيل
    initOwl([".owl-carousel-1"], {
      items: 1,
      responsive: {
        1000: {
          animateOut: "fadeOut",
          dotsContainer: "#customDots",
          dots: true,
        },
      },
    });

    initOwl([".owl-one-dots-item"], {
      items: 1,
      dots: true,
    });

    $(".dl-loading").delay(1000).fadeOut("slow");

    $("[data-counter='counterup']").counterUp({ delay: 10, time: 1000 });

    // ✅ الفنكشن المسؤولة عن تصحيح الـ Accessibility
    function fixAccessibility() {
      // ---- Buttons (Next / Prev) ----
      const prevBtn = document.querySelector(".owl-prev");
      const nextBtn = document.querySelector(".owl-next");

      if (prevBtn) {
        prevBtn.removeAttribute("role");
        prevBtn.setAttribute("role", "button");
        prevBtn.setAttribute("aria-label", "Previous slide");
      }
      if (nextBtn) {
        nextBtn.removeAttribute("role");
        nextBtn.setAttribute("role", "button");
        nextBtn.setAttribute("aria-label", "Next slide");
      }

      // ---- Dots (Pagination) ----
      const customDots = document.querySelector("#customDots");

      if (customDots) {
        customDots.setAttribute("role", "tablist");
        customDots.setAttribute("aria-label", "Carousel Dots");

        const dots = customDots.querySelectorAll(".owl-dot");
        dots.forEach((dot, index) => {
          dot.setAttribute("role", "tab");
          dot.setAttribute("aria-label", `Go to slide ${index + 1}`);

          // تحديث حالة التحديد
          if (dot.classList.contains("active")) {
            dot.setAttribute("aria-selected", "true");
          } else {
            dot.setAttribute("aria-selected", "false");
          }

          dot.addEventListener("click", () => {
            dots.forEach((d) => d.setAttribute("aria-selected", "false"));
            dot.setAttribute("aria-selected", "true");
          });
        });
      }
    }

    setInterval(fixAccessibility, 500);
  });


document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const btnBackground = document.querySelector(".btn__background");
  const savedTheme = localStorage.getItem("theme") || "light";
  body.setAttribute("data-theme", savedTheme);

  // حالة البداية (لو الثيم داكن)
  if (savedTheme === "dark") {
    document.querySelector(".btn__background").classList.add("color");
    document.querySelector(".sun-box").classList.add("move");
    document.querySelector(".moon-box").classList.add("move");
    document.querySelector(".btn__face").classList.add("move");
    document.querySelectorAll(".btn__eye-left, .btn__eye-right").forEach(e => {
      e.classList.remove("open");
      e.classList.add("close");
    });
    document.querySelector(".btn__mouth").classList.add("close");
  }

  // عند الضغط
  btnBackground.addEventListener("click", () => {
    const currentTheme = body.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";
    body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);

    // تشغيل الأنيميشن
    document.querySelector(".btn__background").classList.toggle("color");
    document.querySelector(".sun-box").classList.toggle("move");
    document.querySelector(".moon-box").classList.toggle("move");
    document.querySelector(".btn__face").classList.toggle("move");

    document.querySelectorAll(".btn__eye-left, .btn__eye-right").forEach(el => {
      el.classList.toggle("open");
      el.classList.toggle("close");
    });

    document.querySelector(".btn__mouth").classList.toggle("close");
    const anim = document.querySelector(".btn__animation");
    anim.classList.toggle("move");
    anim.classList.toggle("move-reverse");
  });
});




document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector('.sidebar');

  if (sidebar) {
    const sidebarItems = sidebar.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    sidebarItems.forEach(item => {
      item.addEventListener('click', () => {
        // إزالة الـ active من الكل
        sidebarItems.forEach(el => el.classList.remove('active'));
        pages.forEach(page => page.classList.remove('active'));

        // إضافة الـ active على العنصر اللي ضغطنا عليه
        item.classList.add('active');

        // نجيب اسم الصفحة من data-target
        const targetId = item.dataset.target;
        const targetPage = document.getElementById(targetId);

        if (targetPage) {
          targetPage.classList.add('active');
        }
      });
    });
  }
});




document.addEventListener("DOMContentLoaded", () => {

  // Sample events data structure
const eventsData = {
  '2024-01-22': [
    {
      title: 'Hands-all meeting',
      time: '09:30 AM - 10:30 AM',
      image: '../images/card/event-bg.png',
      attendees: [
        '../images/persons/person-1.svg',
        '../images/persons/person-2.svg',
        '../images/persons/person-3.svg',
        '../images/persons/person-4.svg'
      ]
    },
    {
      title: 'Sharing session with Mike',
      time: '09:30 AM - 10:30 AM',
      image: '../images/card/event-bg-2.png',
      attendees: [
        '../images/persons/person-5.svg'
      ]
    }
  ],
  '2024-01-23': [
    {
      title: 'Team Standup',
      time: '10:00 AM - 10:30 AM',
      image: '../images/card/event-bg.png',
      attendees: [
        '../images/persons/person-1.svg',
        '../images/persons/person-2.svg'
      ]
    }
  ]
};

// Calendar state
let currentDate = new Date();
let selectedDate = new Date();

// Initialize calendar
function initCalendar() {
  renderDays();
  renderEvents();
  setupNavigation();
}

// Generate days for the week view
function renderDays() {
  const daysContainer = document.getElementById('days');
  daysContainer.innerHTML = '';
  
  // Get the start of the week (assuming week starts on current date - 1)
  const startDate = new Date(currentDate);
  startDate.setDate(startDate.getDate() - 1);
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Show 4 days
  for (let i = 0; i < 4; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    
    const dayItem = document.createElement('div');
    dayItem.className = 'day-item';
    
    // Check if this is the selected date
    if (isSameDay(date, selectedDate)) {
      dayItem.classList.add('active');
    }
    
    dayItem.innerHTML = `
      <span class="day-name">${dayNames[date.getDay()]}</span>
      <span class="day-number">${date.getDate()}</span>
    `;
    
    // Add click handler
    dayItem.addEventListener('click', () => {
      selectedDate = new Date(date);
      renderDays();
      renderEvents();
    });
    
    daysContainer.appendChild(dayItem);
  }
}

// Render events for selected date
function renderEvents() {
  const eventsContainer = document.getElementById('events');
  eventsContainer.innerHTML = '';
  
  const dateKey = formatDate(selectedDate);
  const events = eventsData[dateKey];
  
  if (!events || events.length === 0) {
    eventsContainer.innerHTML = `
      <div class="empty-state">
        <p>No events scheduled for this day</p>
      </div>
    `;
    return;
  }
  
  events.forEach(event => {
    const card = createEventCard(event);
    eventsContainer.appendChild(card);
  });
}

// Create event card element
function createEventCard(event) {
  const card = document.createElement('div');
  card.className = 'card';
  
  card.innerHTML = `
    <div class="card-header">
      <img src="${event.image}" alt="${event.title} background" class="card-img" 
           onerror="this.src='../images/card/event-bg.png'" />
    </div>
    <div class="card-body">
      <h4 class="card-title">${event.title}</h4>
      <p class="card-time">${event.time}</p>
      <div class="avatars" role="group" aria-label="Attendees">
        ${event.attendees.map((avatar, index) => 
          `<img loading="lazy" class="card-img" 
                src="${avatar}" 
                alt="Attendee ${index + 1}"
                onerror="this.src='../images/persons/person-1.svg'" />`
        ).join('')}
      </div>
    </div>
  `;
  
  return card;
}

// Setup navigation arrows
function setupNavigation() {
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentDate.setDate(currentDate.getDate() - 4);
      renderDays();
    });
    
    // Keyboard accessibility
    prevBtn.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        currentDate.setDate(currentDate.getDate() - 4);
        renderDays();
      }
    });
  }
  
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentDate.setDate(currentDate.getDate() + 4);
      renderDays();
    });
    
    // Keyboard accessibility
    nextBtn.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        currentDate.setDate(currentDate.getDate() + 4);
        renderDays();
      }
    });
  }
}

// Helper functions
function isSameDay(date1, date2) {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCalendar);
} else {
  initCalendar();
}

// Export for external use if needed
window.EventCalendar = {
  init: initCalendar,
  setEvents: (newEvents) => {
    Object.assign(eventsData, newEvents);
    renderEvents();
  },
  setDate: (date) => {
    currentDate = new Date(date);
    selectedDate = new Date(date);
    renderDays();
    renderEvents();
  }
};
});
