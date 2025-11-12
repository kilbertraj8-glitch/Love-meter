const calcBtn = document.getElementById('calcBtn');
const resetBtn = document.getElementById('resetBtn');
const resultDiv = document.getElementById('result');
const loveScoreEl = document.getElementById('loveScore');
const messageEl = document.getElementById('message');

calcBtn.addEventListener('click', () => {
  const name1 = document.getElementById('name1').value.trim();
  const name2 = document.getElementById('name2').value.trim();

  if (name1 === '' || name2 === '') {
    alert('Please enter both names!');
    return;
  }

  const randomScore = Math.floor(Math.random() * 51) + 50; // 50–100%
  let message = '';

  if (randomScore > 90) message = 'You’re made for each other! 💞';
  else if (randomScore > 75) message = 'A strong bond of love! ❤️';
  else if (randomScore > 60) message = 'Good chemistry! Keep it going 💕';
  else message = 'Not bad! Maybe love needs time 💘';

  loveScoreEl.textContent = `Love Score: ${randomScore}%`;
  messageEl.textContent = message;

  resultDiv.classList.remove('hidden');
});

resetBtn.addEventListener('click', () => {
  document.getElementById('name1').value = '';
  document.getElementById('name2').value = '';
  resultDiv.classList.add('hidden');
});
