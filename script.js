const card = document.querySelector('.project');
const dialog = document.querySelector('dialog');
card.querySelector('a').addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  document.querySelector('#study-title').textContent = card.querySelector('h3').textContent;
  document.querySelector('#study-content').replaceChildren(
    card.querySelector('template').content.cloneNode(true),
    card.querySelector('img').cloneNode()
  );
  dialog.showModal();
  dialog.scrollTop = 0;
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

// Each row contains the 53 weekly activity levels for one weekday in the design.
const rows = [
  '00000000000000000000000121110012211111111010111022121',
  '00000010000000000010001121110012111110110000010112111',
  '00000000001000000010111121110113111111100011010314342',
  '00000000000110000100111111110012211111100010011113342',
  '00000000000110110110001111110011111110000010011211142',
  '00000000000000000001001111100011111110110001001221131',
  '00000000000000000101011111100021211111100011111211210',
];
const heatmap = document.querySelector('.heatmap');
for (const level of rows.join('')) {
  const cell = document.createElement('i');
  cell.dataset.level = level;
  heatmap.append(cell);
}

const clock = document.querySelector('#clock');
const jakarta = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Jakarta', hour: 'numeric', minute: '2-digit', hour12: true,
});
function updateClock() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = jakarta.format(now).replace(/\s/g, '').toLowerCase();
}
updateClock();
setInterval(updateClock, 10000);
