const timeInput = document.getElementById('timeLimit');
const saveBtn = document.getElementById('saveBtn');
const statusDiv = document.getElementById('status');

chrome.storage.local.get(['customTimeLimit'], (result) => {
  if (result.customTimeLimit) {
    timeInput.value = result.customTimeLimit;
  }
});

saveBtn.addEventListener('click', () => {
  const limitInMinutes = parseInt(timeInput.value, 10);

  if (limitInMinutes > 0) {
    chrome.storage.local.set({ customTimeLimit: limitInMinutes }, () => {
      statusDiv.textContent = 'Saved successfully!';
      setTimeout(() => {
        statusDiv.textContent = '';
      }, 2000);
    });
  }
});