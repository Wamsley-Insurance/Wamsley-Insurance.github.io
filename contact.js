const contactForm = document.querySelector('#contact-form');
const contactError = document.querySelector('#contact-error');
const submitButton = document.querySelector('#hold-submit');
const HOLD_MS = 1500;
const MIN_FILL_MS = 3000;
const pageLoadedAt = Date.now();
const phonePattern = /^[+()\d][\d\s().+-]{6,19}$/;
let holdTimer = null;

function startHold() {
  if (holdTimer || submitButton.disabled) return;
  submitButton.classList.add('holding');
  holdTimer = setTimeout(() => {
    holdTimer = null;
    submitButton.classList.remove('holding');
    contactForm.requestSubmit();
  }, HOLD_MS);
}

function cancelHold() {
  clearTimeout(holdTimer);
  holdTimer = null;
  submitButton.classList.remove('holding');
}

submitButton.addEventListener('pointerdown', (event) => {
  if (event.button === 0) startHold();
});
['pointerup', 'pointerleave', 'pointercancel'].forEach((type) => submitButton.addEventListener(type, cancelHold));
submitButton.addEventListener('keydown', (event) => {
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    if (!event.repeat) startHold();
  }
});
submitButton.addEventListener('keyup', cancelHold);
submitButton.addEventListener('blur', cancelHold);
submitButton.addEventListener('contextmenu', (event) => event.preventDefault());


contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  contactError.hidden = true;

  const looksAutomated =
    contactForm.querySelector('[name="_gotcha"]').value !== '' ||
    Date.now() - pageLoadedAt < MIN_FILL_MS ||
    !phonePattern.test(contactForm.phone.value.trim());
  if (looksAutomated) {
    contactError.textContent = 'Please check your phone number and try again in a moment.';
    contactError.hidden = false;
    return;
  }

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
