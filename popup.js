document.addEventListener('DOMContentLoaded', () => {
const timeInput = document.getElementById('timeLimit');
const saveBtn = document.getElementById('saveBtn');

chrome.storage.local.get(['customTimeLimit'], (data) => {
  timeInput.value = data.customTimeLimit || 1;
});

saveBtn.addEventListener('click', () => {
  const minutes = parseInt(timeInput.value, 10);
  if (minutes > 0) {
    chrome.storage.local.set({ customTimeLimit: minutes }, () => {
      saveBtn.textContent = '✓';
      saveBtn.style.background = '#3882ff';
      saveBtn.style.color = '#fff';
      setTimeout(() => location.reload(), 750);
    });
  }
});
});