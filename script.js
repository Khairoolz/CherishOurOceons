/*
  CherishOurOceans — SDG 14: LIFE BELOW WATER
  JavaScript Interactivity
  Created by Muhammad Khairul Hafiz (CDMU2413 Web Development)
*/

/* =========================================================
   FEATURE 0: DEEP OCEAN THEME TOGGLE (ALL PAGES)
   ========================================================= */

// Step 1: Select the theme toggle button and the root <html> element
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Step 2: Function to apply either 'light' or 'dark' (Deep Ocean) theme
function applyTheme(themeName) {
  if (themeName === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    if (themeToggle) {
      themeToggle.textContent = 'Light Mode';
      themeToggle.setAttribute('aria-pressed', 'true');
      themeToggle.setAttribute('aria-label', 'Switch to default Light theme');
    }
  } else {
    htmlElement.removeAttribute('data-theme');
    if (themeToggle) {
      themeToggle.textContent = 'Deep Ocean';
      themeToggle.setAttribute('aria-pressed', 'false');
      themeToggle.setAttribute('aria-label', 'Switch to Deep Ocean dark theme');
    }
  }
}

// Step 3: Load saved theme choice across all 5 pages
const savedTheme = localStorage.getItem('cherishOceanTheme');
if (savedTheme === 'dark') {
  applyTheme('dark');
} else {
  applyTheme('light');
}

// Step 4: Switch themes when the button is clicked and save the choice
if (themeToggle) {
  themeToggle.addEventListener('click', function () {
    const isCurrentlyDark = htmlElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isCurrentlyDark ? 'light' : 'dark';

    applyTheme(nextTheme);
    localStorage.setItem('cherishOceanTheme', nextTheme);
  });
}

/* =========================================================
   FEATURE 1: RESPONSIVE MOBILE NAVIGATION TOGGLE (ALL PAGES)
   ========================================================= */

// Step 1: Select the menu button and navigation container
const menuToggle = document.getElementById('menu-toggle');
const primaryNav = document.getElementById('primary-nav');

if (menuToggle && primaryNav) {
  menuToggle.addEventListener('click', function () {
    // Toggle the CSS class that shows or hides the menu on mobile
    const isOpen = primaryNav.classList.toggle('nav-open');

    // Update button label and aria-expanded for accessibility
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menuToggle.textContent = isOpen ? 'Close' : 'Menu';
  });
}

/* =========================================================
   FEATURE 2: SIMPLE IMAGE CAROUSEL (HOME PAGE)
   ========================================================= */

// Step 1: Select carousel elements if present on the current page
const carousel = document.getElementById('ocean-carousel');

if (carousel) {
  const slides = carousel.querySelectorAll('.carousel-slide');
  const dots = carousel.querySelectorAll('.carousel-dot');
  const prevButton = document.getElementById('carousel-prev');
  const nextButton = document.getElementById('carousel-next');
  const counterText = document.getElementById('carousel-counter');

  let currentSlide = 0;

  // Step 2: Function to display the selected slide and update indicators
  function showSlide(index) {
    // Wrap around when reaching the start or end of the slides
    if (index < 0) {
      currentSlide = slides.length - 1;
    } else if (index >= slides.length) {
      currentSlide = 0;
    } else {
      currentSlide = index;
    }

    // Hide all slides and deactivate all dots first
    slides.forEach(function (slide) {
      slide.classList.remove('active');
    });

    dots.forEach(function (dot) {
      dot.classList.remove('active');
      dot.setAttribute('aria-selected', 'false');
    });

    // Activate the current slide and matching dot
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) {
      dots[currentSlide].classList.add('active');
      dots[currentSlide].setAttribute('aria-selected', 'true');
    }

    // Update the live slide counter
    if (counterText) {
      counterText.textContent = 'Slide ' + (currentSlide + 1) + ' of ' + slides.length;
    }
  }

  // Step 3: Listen for Previous and Next button clicks
  if (prevButton) {
    prevButton.addEventListener('click', function () {
      showSlide(currentSlide - 1);
    });
  }

  if (nextButton) {
    nextButton.addEventListener('click', function () {
      showSlide(currentSlide + 1);
    });
  }

  // Step 4: Listen for indicator dot clicks
  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      const targetIndex = Number(dot.getAttribute('data-slide'));
      showSlide(targetIndex);
    });
  });

  // Display slide 1 on initial load
  showSlide(0);
}

/* =========================================================
   FEATURE 3: DYNAMIC CONTENT FILTER BUTTONS (ISSUES PAGE)
   ========================================================= */

// Step 1: Select filter buttons, issue cards, and live count text
const filterButtons = document.querySelectorAll('#issue-filters .filter-btn');
const issueCards = document.querySelectorAll('#issues-grid .issue-card');
const filterCount = document.getElementById('filter-count');

if (filterButtons.length > 0 && issueCards.length > 0) {
  // Step 2: Function to filter cards based on data-category
  function filterIssues(selectedCategory) {
    let visibleTotal = 0;

    issueCards.forEach(function (card) {
      const cardCategory = card.getAttribute('data-category');
      const shouldShow = selectedCategory === 'all' || cardCategory === selectedCategory;

      if (shouldShow) {
        card.classList.remove('hidden-card');
        visibleTotal = visibleTotal + 1;
      } else {
        card.classList.add('hidden-card');
      }
    });

    // Update visible item counter
    if (filterCount) {
      filterCount.textContent = 'Showing ' + visibleTotal + ' of ' + issueCards.length + ' items';
    }
  }

  // Step 3: Attach click events to each filter button
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const category = button.getAttribute('data-filter');

      // Update active button styling and aria-pressed state
      filterButtons.forEach(function (btn) {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      // Apply the selected filter
      filterIssues(category);
    });
  });
}

/* =========================================================
   FEATURE 4: INTERACTIVE ACTION CHECKLIST (TAKE ACTION PAGE)
   ========================================================= */

// Step 1: Select checklist checkboxes, progress text, bar, and reset button
const checklistInputs = document.querySelectorAll('#action-checklist input[type="checkbox"]');
const checklistProgress = document.getElementById('checklist-progress');
const checklistMessage = document.getElementById('checklist-message');
const checklistBar = document.getElementById('checklist-bar');
const checklistReset = document.getElementById('checklist-reset');

if (checklistInputs.length > 0 && checklistProgress) {
  // Step 2: Function to count checked tasks and update the webpage
  function updateChecklistProgress() {
    let completed = 0;

    checklistInputs.forEach(function (checkbox) {
      const listItem = checkbox.closest('li');

      if (checkbox.checked) {
        completed = completed + 1;
        if (listItem) {
          listItem.classList.add('is-checked');
        }
      } else {
        if (listItem) {
          listItem.classList.remove('is-checked');
        }
      }
    });

    const total = checklistInputs.length;
    const percentage = Math.round((completed / total) * 100);

    // Display the updated task count
    checklistProgress.textContent = completed + ' / ' + total + ' Actions Completed';

    // Update the progress bar width
    if (checklistBar) {
      checklistBar.style.width = percentage + '%';
      if (completed === total) {
        checklistBar.classList.add('complete');
      } else {
        checklistBar.classList.remove('complete');
      }
    }

    // Show encouraging feedback based on progress
    if (checklistMessage) {
      if (completed === 0) {
        checklistMessage.textContent = 'Start by checking off one ocean-friendly habit below.';
      } else if (completed < 3) {
        checklistMessage.textContent = 'Great start! Every plastic-free choice protects coastal wildlife.';
      } else if (completed < total) {
        checklistMessage.textContent = 'Strong teamwork! Just like cleaner wrasse on a reef, your habits keep waters healthy.';
      } else {
        checklistMessage.textContent = 'All 6 actions completed! You are an official Cleaning Station Crew member—share your pledge next.';
      }
    }
  }

  // Step 3: Run update function whenever a checkbox changes
  checklistInputs.forEach(function (checkbox) {
    checkbox.addEventListener('change', updateChecklistProgress);
  });

  // Step 4: Allow users to reset all checkboxes cleanly
  if (checklistReset) {
    checklistReset.addEventListener('click', function () {
      checklistInputs.forEach(function (checkbox) {
        checkbox.checked = false;
      });
      updateChecklistProgress();
    });
  }

  // Display initial 0 / 6 progress on page load
  updateChecklistProgress();
}

/* =========================================================
   FEATURE 5: CONTACT & PLEDGE FORM LIVE VALIDATION (CONTACT PAGE)
   ========================================================= */

// Step 1: Select form inputs, error message spans, and feedback banner
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');
  const topicInput = document.getElementById('topic');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const topicError = document.getElementById('topic-error');
  const messageError = document.getElementById('message-error');
  const formFeedback = document.getElementById('form-feedback');

  // Helper function to update input border state and inline error text
  function setFieldState(inputElement, errorElement, message) {
    if (message !== '') {
      inputElement.classList.add('input-error');
      inputElement.classList.remove('input-valid');
      inputElement.setAttribute('aria-invalid', 'true');
      errorElement.textContent = message;
      return false;
    } else {
      inputElement.classList.remove('input-error');
      inputElement.classList.add('input-valid');
      inputElement.setAttribute('aria-invalid', 'false');
      errorElement.textContent = '';
      return true;
    }
  }

  // Step 2: Individual field validation functions
  function validateName() {
    const value = nameInput.value.trim();
    if (value === '') {
      return setFieldState(nameInput, nameError, 'Please enter your full name.');
    }
    if (value.length < 2) {
      return setFieldState(nameInput, nameError, 'Name must be at least 2 characters long.');
    }
    return setFieldState(nameInput, nameError, '');
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    const atIndex = value.indexOf('@');
    const dotIndex = value.lastIndexOf('.');

    if (value === '') {
      return setFieldState(emailInput, emailError, 'Please enter your email address.');
    }
    if (atIndex < 1 || dotIndex < atIndex + 2 || dotIndex === value.length - 1 || value.includes(' ')) {
      return setFieldState(emailInput, emailError, 'Please enter a valid email address (for example: name@example.com).');
    }
    return setFieldState(emailInput, emailError, '');
  }

  function validateTopic() {
    if (topicInput.value === '') {
      return setFieldState(topicInput, topicError, 'Please choose a topic from the list.');
    }
    return setFieldState(topicInput, topicError, '');
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (value === '') {
      return setFieldState(messageInput, messageError, 'Please write a short message or ocean pledge.');
    }
    if (value.length < 10) {
      return setFieldState(messageInput, messageError, 'Please enter at least 10 characters.');
    }
    return setFieldState(messageInput, messageError, '');
  }

  // Step 3: Run live validation while the user interacts with each field
  nameInput.addEventListener('input', validateName);
  nameInput.addEventListener('blur', validateName);

  emailInput.addEventListener('input', validateEmail);
  emailInput.addEventListener('blur', validateEmail);

  topicInput.addEventListener('change', validateTopic);
  topicInput.addEventListener('blur', validateTopic);

  messageInput.addEventListener('input', validateMessage);
  messageInput.addEventListener('blur', validateMessage);

  // Step 4: Validate all fields on form submission
  contactForm.addEventListener('submit', function (event) {
    // Prevent page refresh
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isTopicValid = validateTopic();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isTopicValid || !isMessageValid) {
      formFeedback.textContent = 'Please fix the highlighted fields above before submitting.';
      formFeedback.className = 'form-feedback error';
      return;
    }

    // Show personalized confirmation message when all inputs are valid
    const submittedName = nameInput.value.trim();
    const submittedTopic = topicInput.value;

    formFeedback.textContent =
      'Thank you, ' + submittedName + '! Your "' + submittedTopic + '" submission has been validated and recorded for CherishOurOceans.';
    formFeedback.className = 'form-feedback success';

    // Reset form values and clean up validation classes
    contactForm.reset();
    [nameInput, emailInput, topicInput, messageInput].forEach(function (field) {
      field.classList.remove('input-valid', 'input-error');
      field.removeAttribute('aria-invalid');
    });
  });
}
