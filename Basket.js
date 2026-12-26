const buttons = document.querySelectorAll('.js-glow');

buttons.forEach((btn) => {
  btn.addEventListener('mousemove', (e) => {
    // Get the button's exact position on the screen
    const rect = btn.getBoundingClientRect();
    
    // Calculate cursor coordinates relative to the button's top-left corner
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Pass coordinates directly to CSS variables
    btn.style.setProperty('--x', `${x}px`);
    btn.style.setProperty('--y', `${y}px`);
  });
});

const resetButtons = document.querySelectorAll('.js-reset');

resetButtons.forEach((glow) => {
  glow.addEventListener('mousemove', (g) => {
    const hover = glow.getBoundingClientRect();

    const x = g.clientX - hover.left;
    const y = g.clientY - hover.top;

    glow.style.setProperty('--x', `${x}px`);
    glow.style.setProperty('--y', `${y}px`);
  });
});


let scores = document.querySelector('.js-score-a');
let count  = 0;

function add1() {
  scores.textContent = count += 1;
};

function add2() {
  scores.textContent = count += 2;
};

function add3() {
  scores.textContent = count += 3;
};

let score = document.querySelector('.js-score-b');
let counts = 0
function adds1() {
  score.textContent = counts += 1;
};

function adds2() {
  score.textContent = counts += 2;
};

function adds3() {
  score.textContent = counts += 3;
};

function reset() {
  count  = 0;
  counts = 0;
  score.textContent = count;
  scores.textContent = count;
}