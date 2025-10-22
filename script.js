// document.getElementById('contactForm').addEventListener('submit', function(e) {
//   e.preventDefault();

//   const name = document.getElementById('name');
//   const email = document.getElementById('email');
//   const subject = document.getElementById('subject');
//   const message = document.getElementById('message');
//   const successMessage = document.getElementById('successMessage');

//   let valid = true;

//   // Email validation regex
//   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   if (!emailPattern.test(email.value)) {
//     valid = false;
//     alert("Please enter a valid email address.");
//   }

//   if (message.value.length < 10) {
//     valid = false;
//     alert("Message must be at least 10 characters.");
//   }

//   if (valid) {
//     successMessage.style.display = 'block';
//     this.reset();
//   }
// });



// === Show Current Time (from Stage 0) ===
const timeEl = document.getElementById("time");
if (timeEl) {
  function updateTime() {
    timeEl.textContent = new Date().toLocaleTimeString();
  }
  updateTime();
  setInterval(updateTime, 1000);
}

// === Contact Form Validation ===
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");
    const success = document.getElementById("successMessage");

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    let valid = true;

    // Reset errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    if (!name.value.trim()) {
      document.getElementById("test-contact-error-name").textContent = "Full name is required.";
      valid = false;
    }
    if (!emailPattern.test(email.value)) {
      document.getElementById("test-contact-error-email").textContent = "Please enter a valid email.";
      valid = false;
    }
    if (!subject.value.trim()) {
      document.getElementById("test-contact-error-subject").textContent = "Subject is required.";
      valid = false;
    }
    if (message.value.trim().length < 10) {
      document.getElementById("test-contact-error-message").textContent = "Message must be at least 10 characters.";
      valid = false;
    }

    if (valid) {
      success.style.display = "block";
      form.reset();
    } else {
      success.style.display = "none";
    }
  });
}
