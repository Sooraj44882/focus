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

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours} h ${mins} m` : `${mins} m`;
}

const colors = ['#00c7a5', '#3882ff', '#7857ff', '#ff9f0a', '#ff453a'];

chrome.storage.local.get(null, (data) => {
  const limitMinutes = data.customTimeLimit || 1;
  const limitSeconds = limitMinutes * 60;
  let totalSeconds = 0;
  let sites = [];

  for (const [site, seconds] of Object.entries(data)) {
    if (site !== 'customTimeLimit' && typeof seconds === 'number') {
      totalSeconds += seconds;
      sites.push({ domain: site, time: seconds });
    }
  }

  sites.sort((a, b) => b.time - a.time);
  document.getElementById('totalTime').textContent = formatTime(totalSeconds);

  const bar = document.getElementById('bar');
  const statsList = document.getElementById('statsList');

const timersList = document.getElementById('timersList');
  if (sites.length === 0) {
    statsList.innerHTML = '<div class="stat-row" style="color: #8e8e93;">No data yet</div>';
    timersList.innerHTML = '<div class="stat-row" style="color: #8e8e93;">No active timers</div>';
    return;
  }

function getFaviconUrl(domain) {
  const url = new URL(chrome.runtime.getURL("/_favicon/"));
  url.searchParams.set("pageUrl", `https://${domain}`);
  url.searchParams.set("size", "32");
  return url.toString();
}

sites.forEach((site, i) => {
  const color = colors[i % colors.length];
  const widthPercent = (site.time / totalSeconds) * 100;

  const segment = document.createElement('div');
  segment.style.width = `${widthPercent}%`;
  segment.style.backgroundColor = color;
  bar.appendChild(segment);

  const timeLeft = Math.max(0, limitSeconds - site.time);
    timersList.innerHTML += `
      <div class="stat-row timer-item">
        <div class="timer-content">
          <div class="timer-icon" style="background:${color}33;">
            <img src="${getFaviconUrl(site.domain)}" style="width: 16px; height: 16px; border-radius: 4px;">
          </div>
          <div>
            <div class="timer-domain">${site.domain}</div>
            <div class="timer-time-left">${formatTime(timeLeft)} left / ${limitMinutes} m</div>
          </div>
        </div>
      </div>
    `;
});
});