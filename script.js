const screens = [...document.querySelectorAll('.screen')];
const overlay = document.getElementById('letterOverlay');
const typed = document.getElementById('typedLetter');
let typingTimer = null;
function showScreen(id) { screens.forEach(screen => screen.classList.toggle('active', screen.id === id)); }
document.getElementById('openScrapbook').addEventListener('click', () => showScreen('scrapbook'));
document.getElementById('backTop').addEventListener('click', () => showScreen('welcome'));
document.getElementById('toLetter').addEventListener('click', () => showScreen('letterScreen'));
document.getElementById('backGallery').addEventListener('click', () => showScreen('scrapbook'));

const photoSets = [
  [
    ['3349.jpg','Soft evenings 🌙','A quiet evening scene'],
    ['3352.jpg','Sweet little moments ☁️','A couple walking through a meadow'],
    ['3348.jpg','A little kindness 🤍','A gentle illustrated moment']
  ],
  [
    ['3344.jpg','Conversations under stars ✨','Two people talking at night'],
    ['3343.jpg','Keep room for wonder ♡','Two people walking under a bright sky'],
    ['3351.jpg','Dreamy skies 🦋','An illustrated scene beneath a blue sky']
  ],
  [
    ['3345.jpg','The little details 🌷','Flowers and a thoughtful little detail'],
    ['3350.jpg','A little sunshine 🌼','A warm golden-hour moment with flowers'],
    ['3347.jpg','Lovely surprises 💐','A romantic illustrated flower scene']
  ]
];
let photoSetIndex = 0;
const photoGrid = document.getElementById('photoGrid');
const photoPage = document.getElementById('photoPage');
const prevPhotos = document.getElementById('prevPhotos');
const nextPhotos = document.getElementById('nextPhotos');
function renderPhotoSet() {
  photoGrid.innerHTML = photoSets[photoSetIndex].map(([src, caption, alt]) => `
    <article class="photo-card"><div class="photo-wrap"><img src="${src}" alt="${alt}" loading="eager"></div><p>${caption}</p></article>`).join('');
  photoPage.textContent = `${photoSetIndex + 1} / ${photoSets.length}`;
  prevPhotos.disabled = photoSetIndex === 0;
  nextPhotos.disabled = photoSetIndex === photoSets.length - 1;
}
prevPhotos.addEventListener('click', () => { if (photoSetIndex > 0) { photoSetIndex--; renderPhotoSet(); } });
nextPhotos.addEventListener('click', () => { if (photoSetIndex < photoSets.length - 1) { photoSetIndex++; renderPhotoSet(); } });
renderPhotoSet();

const letter = `Dear Nooorrrooro, 🥹🤍

I just want you to know that I will always keep finding little ways to make you feel special. I don't think I could ever get bored of doing these little things for you. Honestly, it makes me so happy to create something for you, to think of an idea, and to turn it into a little surprise. I hope I get to keep doing this for a long, long time.

I keep looking forward to the day when we finally meet for the very first time. I truly hope that day comes. And when it does, I want to show you, through my actions, all those things I keep saying I will do for you. I want you to see that I really meant every word when I said I would make you feel special.

You are my diamond, Nooorrrooro. Please never forget how precious you are. And right now, while I'm writing this letter, I'm missing you so, so much. I wish you weren't this far away. Why are you innnnnaaaaaa so far away? 😭🤍

Until the day we make these memories together, I'll keep making little ones for you from here. ♡`;
function openLetter() {
  clearInterval(typingTimer);
  typed.textContent = '';
  overlay.classList.add('show');
  overlay.setAttribute('aria-hidden', 'false');
  let i = 0;
  typingTimer = setInterval(() => {
    typed.textContent += letter.charAt(i++);
    if (i >= letter.length) clearInterval(typingTimer);
  }, 18);
}
function closeLetter() {
  clearInterval(typingTimer);
  overlay.classList.remove('show');
  overlay.setAttribute('aria-hidden', 'true');
}
document.getElementById('openLetter').addEventListener('click', openLetter);
document.getElementById('closeLetter').addEventListener('click', closeLetter);
overlay.addEventListener('click', event => { if (event.target === overlay) closeLetter(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLetter(); });
