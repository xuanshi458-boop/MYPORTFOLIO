// ===== MOBILE MENU =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("show");
});

// 點擊導覽連結後，自動收起選單
const navItems = document.querySelectorAll(".nav-links a");
navItems.forEach(function (item) {
  item.addEventListener("click", function () {
    navLinks.classList.remove("show");
  });
});

// ===== PORTFOLIO FILTER =====
const filterButtons = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // 移除其他按鈕的選取狀態
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    // 設定目前選取的按鈕
    button.classList.add("active");

    // 取得作品分類
    const selectedCategory = button.dataset.filter;

    // 顯示符合條件的作品
    workCards.forEach(function (card) {
      const cardCategory = card.dataset.category;
      if (selectedCategory === "all" || selectedCategory === cardCategory) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

// ===== SCROLL REVEAL ANIMATION =====
const revealElements = document.querySelectorAll(
  ".section-heading, .about-grid, .skill-card, .work-card, .timeline-item"
);

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(function (element) {
  element.classList.add("reveal");
  observer.observe(element);
});