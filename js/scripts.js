// Name Modal Functions
function openNameModal() {
  const modal = document.getElementById("nameModal");
  modal.classList.remove("hidden");
  setTimeout(() => document.getElementById("modalName")?.focus(), 100);
  document.body.style.overflow = "hidden";
}

function closeNameModal() {
  const modal = document.getElementById("nameModal");
  modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function applyWelcome(name) {
  const welcomeText = document.getElementById("welcomeText");
  if (name && name.trim() !== "") {
    welcomeText.textContent = `Hi ${name}, Welcome to BrightFuture Tech Solutions!`;
  } else {
    welcomeText.textContent =
      "Hi Guest, Welcome to BrightFuture Tech Solutions!";
  }
}

function skipNameModal() {
  applyWelcome("");
  closeNameModal();
}

// Mobile Navigation
function initMobileNavigation() {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuIcon = document.getElementById("menuIcon");
  const closeIcon = document.getElementById("closeIcon");

  let isMenuOpen = false;

  mobileMenuBtn.addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
      mobileMenu.classList.remove("hidden");
      menuIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
    } else {
      mobileMenu.classList.add("hidden");
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
  });

  // Close mobile menu when clicking on links
  const mobileLinks = mobileMenu.querySelectorAll("a");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      isMenuOpen = false;
      mobileMenu.classList.add("hidden");
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      isMenuOpen &&
      !mobileMenuBtn.contains(e.target) &&
      !mobileMenu.contains(e.target)
    ) {
      isMenuOpen = false;
      mobileMenu.classList.add("hidden");
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
    }
  });
}

// Smooth Scrolling
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const targetId = link.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerOffset = 0;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// Current Time Display
function updateCurrentTime() {
  const timeElement = document.getElementById("currentTime");
  if (timeElement) {
    const now = new Date();
    timeElement.textContent = now.toLocaleString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  }
}

// Date Formatting
function formatDateUS(isoStr) {
  if (!isoStr) return "—";
  const d = new Date(isoStr + "T00:00:00");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${mm}/${dd}/${yyyy}`;
}

// Form Validation
function validateForm() {
  const name = document.getElementById("msgName").value.trim();
  const birth = document.getElementById("msgBirth").value;
  const message = document.getElementById("msgMessage").value.trim();

  let isValid = true;

  // Reset error states
  document.getElementById("nameError").classList.add("hidden");
  document.getElementById("birthError").classList.add("hidden");
  document.getElementById("messageError").classList.add("hidden");

  document.getElementById("msgName").classList.remove("border-red-500");
  document.getElementById("msgBirth").classList.remove("border-red-500");
  document.getElementById("msgMessage").classList.remove("border-red-500");

  // Validate name
  if (!name) {
    document.getElementById("nameError").classList.remove("hidden");
    document.getElementById("msgName").classList.add("border-red-500");
    isValid = false;
  }

  // Validate birth date
  if (!birth) {
    document.getElementById("birthError").classList.remove("hidden");
    document.getElementById("msgBirth").classList.add("border-red-500");
    isValid = false;
  }

  // Validate message
  if (!message) {
    document.getElementById("messageError").classList.remove("hidden");
    document.getElementById("msgMessage").classList.add("border-red-500");
    isValid = false;
  }

  return isValid;
}

// Show Success Message
function showSuccessMessage() {
  // Create success notification
  const notification = document.createElement("div");
  notification.className =
    "fixed top-4 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300";
  notification.innerHTML = `
    <div class="flex items-center gap-3">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span>Pesan berhasil dikirim!</span>
    </div>
  `;

  document.body.appendChild(notification);

  // Show notification
  setTimeout(() => {
    notification.classList.remove("translate-x-full");
  }, 100);

  // Hide notification after 3 seconds
  setTimeout(() => {
    notification.classList.add("translate-x-full");
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Initialize Contact Form
function initContactForm() {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const submitText = document.getElementById("submitText");
  const submitLoading = document.getElementById("submitLoading");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Show loading state
    submitBtn.disabled = true;
    submitText.classList.add("hidden");
    submitLoading.classList.remove("hidden");

    // Simulate form submission delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const name = document.getElementById("msgName").value.trim();
    const birth = document.getElementById("msgBirth").value;
    const gender =
      document.querySelector('input[name="gender"]:checked')?.value || "";
    const message = document.getElementById("msgMessage").value.trim();

    // Update output
    document.getElementById("outName").textContent = name;
    document.getElementById("outBirth").textContent = formatDateUS(birth);
    document.getElementById("outGender").textContent = gender;
    document.getElementById("outMessage").textContent = message;

    // Reset loading state
    submitBtn.disabled = false;
    submitText.classList.remove("hidden");
    submitLoading.classList.add("hidden");

    // Show success message
    showSuccessMessage();
  });

  // Real-time validation
  const inputs = [
    document.getElementById("msgName"),
    document.getElementById("msgBirth"),
    document.getElementById("msgMessage"),
  ];

  inputs.forEach((input) => {
    input.addEventListener("input", () => {
      if (input.value.trim()) {
        input.classList.remove("border-red-500");
        const errorId = input.id.replace("msg", "").toLowerCase() + "Error";
        const errorElement = document.getElementById(errorId);
        if (errorElement) {
          errorElement.classList.add("hidden");
        }
      }
    });
  });
}

// Scroll Animations
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in");
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  // Observe all sections and cards
  const elementsToAnimate = document.querySelectorAll("section, .bg-white");
  elementsToAnimate.forEach((el) => observer.observe(el));
}

// Initialize all functionality
document.addEventListener("DOMContentLoaded", () => {
  // Open name modal on page load
  openNameModal();

  // Initialize mobile navigation
  initMobileNavigation();

  // Initialize smooth scrolling
  initSmoothScrolling();

  // Initialize contact form
  initContactForm();

  // Initialize scroll animations
  initScrollAnimations();

  // Handle name form modal
  const nameForm = document.getElementById("nameForm");
  nameForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("modalName").value.trim();
    applyWelcome(name);
    closeNameModal();
  });

  // Handle ESC key to close modal
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      const modal = document.getElementById("nameModal");
      if (!modal.classList.contains("hidden")) {
        skipNameModal();
      }
    }
  });

  // Start time updates
  updateCurrentTime();
  setInterval(updateCurrentTime, 1000);

  // Header scroll effect
  let lastScrollTop = 0;
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      header.style.transform = "translateY(-100%)";
    } else {
      // Scrolling up
      header.style.transform = "translateY(0)";
    }

    lastScrollTop = scrollTop;
  });
});

// Add some utility functions for enhanced UX
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Enhanced form interactions
function addFormEnhancements() {
  const inputs = document.querySelectorAll("input, textarea");

  inputs.forEach((input) => {
    // Add focus/blur effects
    input.addEventListener("focus", () => {
      input.parentElement.classList.add("focused");
    });

    input.addEventListener("blur", () => {
      input.parentElement.classList.remove("focused");
    });
  });
}

// Call form enhancements after DOM load
document.addEventListener("DOMContentLoaded", addFormEnhancements);
