// --- Contact Form Confirmation Message ---
document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector(".contact-form");
  
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent default submission
  
      // Send form using Formspree
      fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      })
        .then(response => {
          if (response.ok) {
            alert("✅ Thank you! Your message has been sent successfully.");
            form.reset(); // Clear all inputs
          } else {
            alert("⚠️ Oops! Something went wrong. Please try again later.");
          }
        })
        .catch(() => {
          alert("⚠️ Network error. Please check your connection and try again.");
        });
    });
  });
  