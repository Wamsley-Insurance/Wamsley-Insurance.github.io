// Add the business email address here when it is ready.
const contactEmail = "";

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (contactEmail) {
  formNote.textContent = "This opens a draft in your email app for you to review and send.";
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const subject = "A message from " + formData.get("name");
  const body = "Name: " + formData.get("name") +
    "\nEmail: " + formData.get("email") +
    "\n\n" + formData.get("message");

  window.location.href = "mailto:" + encodeURIComponent(contactEmail) +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
});
