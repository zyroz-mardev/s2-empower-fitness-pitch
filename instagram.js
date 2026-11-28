const posts = {
  floor: {
    format: 'Reel · Gym walkthrough', artwork: 'INSIDE\nS2.', title: 'Inside S2',
    treatment: 'Open with the gym door. Cut to the racks, the free-weight area and one quiet reset between sets. End on the first-visit invitation.',
    caption: 'Get a feel for the floor before you step through the door. DM “VISIT” to ask about a time to look around.'
  },
  focus: {
    format: 'Reel · Training mood', artwork: 'TRAIN\nWITH INTENT.', title: 'Train with intent',
    treatment: 'Use the sound of a dumbbell rack, a steady breath and one controlled rep. Keep the edit quiet and tactile.',
    caption: 'Pick one lift you want to improve this month. Give it the focus it deserves.'
  },
  first: {
    format: 'Carousel · First-visit guide', artwork: 'FIRST\nSESSION.', title: 'Your first session',
    treatment: 'Five slides cover asking for a time, what to bring, introducing yourself, looking around and asking about membership options.',
    caption: 'Thinking about dropping by? Save this for your first visit. DM “VISIT” and tell us what you want to work on.'
  },
  essentials: {
    format: 'Carousel · Saveable tips', artwork: 'LIFTING\nESSENTIALS.', title: 'Lifting essentials',
    treatment: 'Use equipment details to illustrate a quick checklist for a first strength session. Ask the gym’s coach to review it before posting.',
    caption: 'Bring water, choose a weight you can control and give yourself time to warm up. Save this before your next session.'
  },
  room: {
    format: 'Brand post · Positioning', artwork: 'ROOM TO\nTRAIN.', title: 'Room to train',
    treatment: 'A bold typographic break in the feed. Pin this alongside the walkthrough and the first-session guide.',
    caption: 'Room to train. Focus to get stronger. That’s the experience we want you to have at S2.'
  },
  coach: {
    format: 'Reel · Coach introduction', artwork: 'MEET THE\nCOACH.', title: 'Meet the coach',
    treatment: 'Film a real S2 coach with permission. Ask what they would tell a new lifter and show one practical adjustment on the floor.',
    caption: 'What did you wish someone had told you when you started lifting? Drop a question for the next coach Q&A.'
  },
  deadlift: {
    format: 'Reel · Technique', artwork: 'SET UP.\nLIFT.', title: 'Set up. Lift.',
    treatment: 'Film a short deadlift setup demonstration from the side. Have an S2 coach narrate one cue and review the cut.',
    caption: 'Give your setup a few seconds before you pull. Save this cue for your next strength session.'
  },
  routine: {
    format: 'Photo · Training habit', artwork: 'BUILD YOUR\nROUTINE.', title: 'Build your routine',
    treatment: 'A hands-on training portrait. Use the caption to ask followers to schedule a session they can realistically repeat.',
    caption: 'Pick a day, pick a time and keep it simple enough to repeat. What does your next training week look like?'
  },
  visit: {
    format: 'Carousel · Visit invitation', artwork: 'COME\nTRAIN.', title: 'Come train',
    treatment: 'Three slides lead from a clear invitation to what to ask the team and how to start the conversation in DMs.',
    caption: 'Curious about S2? Send “VISIT” and your preferred time of day. Ask us about availability and membership options.'
  }
};

const highlights = {
  start: { post: 'first', title: 'Start here', slides: 'Welcome to S2 · What to bring · How to ask for a first visit' },
  gym: { post: 'floor', title: 'The gym', slides: 'Entrance · Training floor · Equipment details' },
  coaches: { post: 'coach', title: 'Coaches', slides: 'Coach introductions · A first-session question · A short technique tip' },
  tips: { post: 'deadlift', title: 'Lift tips', slides: 'Warm-up cue · Lift setup · Saveable coaching reminders' },
  visit: { post: 'visit', title: 'Visit', slides: 'How to enquire · Ask about current hours · Send “VISIT”' }
};

const dialog = document.querySelector('#post-dialog');
const art = dialog.querySelector('.post-art');
const cards = [...document.querySelectorAll('[data-post]')];
const filters = [...document.querySelectorAll('[data-filter]')];

function showPost(key, highlight) {
  const post = posts[key];
  const sourceCard = cards.find((card) => card.dataset.post === key);
  const cover = [...sourceCard.classList].find((name) => name.startsWith('cover-'));
  art.className = 'post-art feed-card ' + cover;
  dialog.querySelector('#post-art-format').textContent = highlight ? 'HIGHLIGHT' : post.format.split(' · ')[0].toUpperCase();
  dialog.querySelector('#post-art-wording').textContent = post.artwork;
  dialog.querySelector('#post-format').textContent = highlight ? 'Instagram Highlight concept' : post.format;
  dialog.querySelector('#post-title').textContent = highlight ? highlight.title : post.title;
  dialog.querySelector('#post-treatment').textContent = highlight ? 'Proposed Story sequence' : post.treatment;
  dialog.querySelector('.sample-caption b').textContent = highlight ? 'Story frames' : 'Sample caption';
  dialog.querySelector('#post-caption').textContent = highlight ? highlight.slides : post.caption;
  dialog.showModal();
}

for (const card of cards) {
  card.addEventListener('click', () => showPost(card.dataset.post));
}
for (const button of document.querySelectorAll('[data-highlight]')) {
  button.addEventListener('click', () => {
    const highlight = highlights[button.dataset.highlight];
    showPost(highlight.post, highlight);
  });
}
for (const button of filters) {
  button.addEventListener('click', () => {
    const type = button.dataset.filter;
    for (const option of filters) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    for (const card of cards) {
      card.hidden = type !== 'all' && card.dataset.type !== type;
    }
    const status = type === 'all'
      ? 'Select a cover to see the concept and sample caption.'
      : 'Showing ' + cards.filter((card) => !card.hidden).length + ' ' + button.textContent.trim() + ' concepts.';
    document.querySelector('#feed-status').textContent = status;
  });
}
