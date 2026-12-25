const contactForm = document.querySelector('#contact-form');
const contactError = document.querySelector('#contact-error');
const submitButton = contactForm.querySelector('button[type="submit"]');

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  contactError.hidden = true;
  submitButton.disabled = true;

  let response;
  try {
    response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });
  } catch (error) {
    contactError.textContent = 'We could not confirm whether your message was sent. Please check before trying again.';
    contactError.hidden = false;
    submitButton.disabled = false;
    return;
  }

  if (!response.ok) {
    contactError.textContent = 'Your message could not be sent. Please try again later.';
    contactError.hidden = false;
    submitButton.disabled = false;
    return;
  }

  window.location.assign('thank-you.html');
});
