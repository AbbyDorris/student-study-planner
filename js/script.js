/* ============================================================
   Student Study Planner - script.js
   1. Highlights the active navigation link for the current page.
   2. Validates the contact form and shows clear messages.
   ============================================================ */

/* ---------- 1. Active navigation highlighting ---------- */
/* Each nav link already has an "active" class set in the HTML,
   but this code also checks the current file name as a backup,
   so the correct link is always highlighted. */
document.addEventListener("DOMContentLoaded", function () {
  // Get the current page file name, defaulting to index.html
  var path = window.location.pathname;
  var currentPage = path.substring(path.lastIndexOf("/") + 1);
  if (currentPage === "") {
    currentPage = "index.html";
  }

  // Loop through every nav link and mark the matching one as active
  var navLinks = document.querySelectorAll(".site-header .nav-link");
  navLinks.forEach(function (link) {
    var linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Set up the contact form if it exists on this page
  setUpContactForm();
});

/* ---------- 2. Contact form validation ---------- */
function setUpContactForm() {
  var form = document.getElementById("contact-form");

  // Only run on the contact page
  if (!form) {
    return;
  }

  var nameField = document.getElementById("name");
  var emailField = document.getElementById("email");
  var messageField = document.getElementById("message");
  var errorBox = document.getElementById("form-error");
  var successBox = document.getElementById("form-success");

  form.addEventListener("submit", function (event) {
    // Stop the browser from sending the form anywhere.
    // This is a static website, so no data is stored or sent.
    event.preventDefault();

    // Reset previous messages and error styling
    hideMessage(errorBox);
    hideMessage(successBox);
    clearErrorStyles([nameField, emailField, messageField]);

    var problems = [];

    // Check required name field
    if (nameField.value.trim() === "") {
      problems.push("Enter your name.");
      nameField.classList.add("input-error");
    }

    // Check required email field is filled in
    if (emailField.value.trim() === "") {
      problems.push("Enter your email address.");
      emailField.classList.add("input-error");
    } else if (!emailField.checkValidity()) {
      // Use built-in browser validation for the email format
      problems.push("Enter a valid email address, for example name@college.ac.uk.");
      emailField.classList.add("input-error");
    }

    // Check required message field
    if (messageField.value.trim() === "") {
      problems.push("Enter a message.");
      messageField.classList.add("input-error");
    }

    if (problems.length > 0) {
      // Show all problems in one error message
      errorBox.textContent = "Please fix the following: " + problems.join(" ");
      showMessage(errorBox);
      errorBox.focus();
    } else {
      // Everything is valid: show success and reset the form
      successBox.textContent =
        "Thank you, " + nameField.value.trim() +
        ". Your message has been received. This is a demonstration form on a static website, so no data has been stored or sent.";
      showMessage(successBox);
      successBox.focus();
      form.reset();
    }
  });
}

/* ---------- 3. Small helper functions ---------- */
function showMessage(element) {
  element.classList.add("visible");
}

function hideMessage(element) {
  element.classList.remove("visible");
}

function clearErrorStyles(fields) {
  fields.forEach(function (field) {
    field.classList.remove("input-error");
  });
}
