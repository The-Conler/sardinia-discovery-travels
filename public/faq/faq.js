// Replace questions and answers here; each accordion item opens independently.
const items = [
  { question: 'How do I plan a trip with Sardinia Discovery Travels?', answer: 'Send your dates, group size and the kind of days you want. We reply with availability, a clear plan and the next step. A request is not a confirmed booking.' },
  { question: 'Can I book boat tours, stays and transfers together?', answer: 'Yes. You can add experiences to your trip selection and ask us to arrange boat tours, hotels, private transfers and day trips around the same dates.' },
  { question: 'Do I pay on the website?', answer: 'No payment is taken on this website. We confirm availability and the details with you before anything is booked.' },
  { question: 'How can I contact the team?', answer: 'Write to info@sardiniadiscoverytravels.com, call +39 375 847 4768, or send a WhatsApp message to the same number.' }
];
// Right-column timeline; edit the four steps here.
const steps = [
  { title: 'Request', description: 'Tell us your dates, group and the days you want.' },
  { title: 'Plan', description: 'We check availability and send a clear proposal.' },
  { title: 'Confirm', description: 'You confirm the details before anything is booked.' },
  { title: 'Travel', description: 'We stay available while you are on the island.' }
];
let faqInstance = 0;
class FaqSection extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    const prefix = `faq-${++faqInstance}`;
    root.innerHTML = `<link rel="stylesheet" href="${new URL('../accordion.css', import.meta.url)}"><link rel="stylesheet" href="${new URL('./faq.css', import.meta.url)}">
      <section aria-label="Frequently asked questions and how it works">
        <!-- Centered two-column container, separate from the footer. -->
        <div class="container">
          <!-- Left accordion: all items begin closed. -->
          <div class="accordion-column">
            <div class="list"></div>
          </div>
          <!-- Right timeline: semantic ordered steps. -->
          <div class="process" aria-labelledby="${prefix}-process">
            <h2 class="eyebrow" id="${prefix}-process">How it works</h2>
            <ol class="timeline"></ol>
          </div>
        </div>
      </section>`;
    const timeline = root.querySelector('.timeline');
    steps.forEach(({ title, description }, index) => {
      const step = document.createElement('li');
      step.innerHTML = '<span class="marker" aria-hidden="true"></span><div><h3></h3><p></p></div>';
      step.querySelector('.marker').textContent = String(index + 1);
      step.querySelector('h3').textContent = title;
      step.querySelector('p').textContent = description;
      timeline.append(step);
    });
    const list = root.querySelector('.list');
    items.forEach(({ question, answer }, index) => {
      // Item, full-width header button, and decorative plus icon.
      const item = document.createElement('div');
      item.className = 'item acc';
      item.innerHTML = `<button class="acc-q" id="${prefix}-button-${index}" type="button" aria-expanded="false" aria-controls="${prefix}-answer-${index}"><span class="question"></span><span class="icon acc-icon is-plus" aria-hidden="true"></span></button>
        <div class="answer acc-a" id="${prefix}-answer-${index}" role="region" aria-labelledby="${prefix}-button-${index}" aria-hidden="true" inert><div class="answer-inner acc-in"><p class="acc-body"></p></div></div>`;
      item.querySelector('.question').textContent = question;
      item.querySelector('p').textContent = answer;
      const button = item.querySelector('button');
      const region = item.querySelector('.answer');
      // Native button activation handles mouse, touch, Enter, and Space.
      button.addEventListener('click', () => {
        const open = button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        region.setAttribute('aria-hidden', String(!open));
        region.inert = !open;
        item.classList.toggle('is-open', open);
      });
      list.append(item);
    });
  }
}
if (!customElements.get('faq-section')) customElements.define('faq-section', FaqSection);
