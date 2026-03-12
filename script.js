// =============================================
// Mobile Menu Toggle
// =============================================
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navMenu");

toggle.addEventListener("click", () => {
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
    nav.style.flexDirection = "column";
  }
});


// =============================================
// FAQ Accordion
// =============================================
const questions = document.querySelectorAll(".faq-question");

questions.forEach(q => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    const isOpen = answer.style.display === "block";

    // Close all open answers first
    document.querySelectorAll(".faq-answer").forEach(a => {
      a.style.display = "none";
    });
    document.querySelectorAll(".faq-question").forEach(btn => {
      btn.setAttribute("aria-expanded", "false");
    });

    // If it was closed, open the clicked one
    if (!isOpen) {
      answer.style.display = "block";
      q.setAttribute("aria-expanded", "true");
    }
  });
});


// =============================================
// Contact Form Submission
// =============================================
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message sent successfully!");
  this.reset();
});
