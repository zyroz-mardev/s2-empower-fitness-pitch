const form = document.querySelector('#visit-form');
const dialog = document.querySelector('#visit-dialog');
const focus = document.querySelector('#visit-focus');
const time = document.querySelector('#visit-time');
const visitDate = document.querySelector('#visit-date');
const question = document.querySelector('#visit-question');
const message = document.querySelector('#visit-message');
const status = document.querySelector('#copy-status');
const formatDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const draft = ['VISIT — Hi S2! I’d like to ' + focus.value + '.'];
  if (visitDate.valueAsDate) draft.push('My preferred date is ' + formatDate.format(visitDate.valueAsDate) + '.');
  if (time.value) draft.push('A time in the ' + time.value + ' would work best.');
  draft.push(question.value.trim() || 'Could you let me know when I can visit and share your current membership options?');
  message.value = draft.join(' ');
  status.textContent = '';
  dialog.showModal();
});

document.querySelector('#copy-visit').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(message.value);
    status.textContent = 'Copied. Paste the message into an Instagram DM when you’re ready.';
  } catch {
    message.focus();
    message.select();
    status.textContent = 'Your message is selected. Use your device’s Copy command.';
  }
});

const slides = [...document.querySelectorAll('[data-slide]')];
const galleryCount = document.querySelector('#gallery-count');
let active = 0;

for (const control of document.querySelectorAll('[data-slide-step]')) {
  control.addEventListener('click', () => {
    active = (active + Number(control.dataset.slideStep) + slides.length) % slides.length;
    for (const [index, slide] of slides.entries()) {
      const distance = (index - active + slides.length) % slides.length;
      slide.dataset.position = ['active', 'after', 'before'][distance];
    }
    galleryCount.textContent = (active + 1) + ' / ' + slides.length;
  });
}
