document.addEventListener('DOMContentLoaded', () => {

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  return hours > 0 ? `${hours} h ${mins} m` : `${mins} m`;
}

function getFaviconUrl(domain) {
  const url = new URL(chrome.runtime.getURL("/_favicon/"));
  url.searchParams.set("pageUrl", `https://${domain}`);
  url.searchParams.set("size", "32");
  return url.toString();
}

const colors = ['#00c7a5', '#3882ff', '#7857ff', '#ff9f0a', '#ff453a'];

chrome.storage.local.get(null, (data) => {
  const siteLimits = data.siteLimits || {};

  let totalSeconds = 0;
  let trackedSites = [];

  for (const [key, value] of Object.entries(data)) {
    if (key !== 'customTimeLimit' && key !== 'blockedSites' && key !== 'siteLimits' && typeof value === 'number') {
      totalSeconds += value;
      trackedSites.push({ domain: key, time: value });
    }
  }

  trackedSites.sort((a, b) => b.time - a.time);
  document.getElementById('totalTime').textContent = formatTime(totalSeconds);

  const bar = document.getElementById('bar');
  const statsList = document.getElementById('statsList');


    if (trackedSites.length === 0) {
      statsList.innerHTML = '<div class="stat-row" style="color: #8e8e93;">No browsing data yet</div>';
    } else {
      trackedSites.forEach((site, i) => {
        const color = colors[i % colors.length];
        const widthPercent = (site.time / totalSeconds) * 100;

        const segment = document.createElement('div');
        segment.style.width = `${widthPercent}%`;
        segment.style.backgroundColor = color;
        bar.appendChild(segment);

        statsList.innerHTML += `
          <div class="stat-row">
            <div><span class="dot" style="background:${color}"></span>${site.domain}</div>
            <div class="stat-time">${formatTime(site.time)}</div>
          </div>
        `;
      });
    }

const timersList = document.getElementById('timersList');
const restrictedDomains = Object.keys(siteLimits);

if (restrictedDomains.length === 0) {
  timersList.innerHTML = '<div class="stat-row" style="color: #8e8e93;">No timers added yet.</div>';
} else {
restrictedDomains.forEach((domain, i) => {
  const color = colors[i % colors.length];
  
  const limitMinutes = siteLimits[domain];
  const limitSeconds = limitMinutes * 60;
  
  const timeSpent = data[domain] || 0;
  const timeLeft = Math.max(0, limitSeconds - timeSpent);

    timersList.innerHTML += `
      <div class="stat-row timer-item">
        <div class="timer-content">
          <div class="timer-icon" style="background:${color}33;">
            <img src="${getFaviconUrl(domain)}" style="width: 16px; height: 16px; border-radius: 4px;">
          </div>
          <div>
            <div class="timer-domain">${domain}</div>
            <div class="timer-time-left">${limitMinutes} m limit</div>
          </div>
        </div>
        <button class="delete-btn" data-domain="${domain}">✕</button>
      </div>
    `;
      });
    }

    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const domainToRemove = e.target.getAttribute('data-domain');
        
        delete siteLimits[domainToRemove];
        
        chrome.storage.local.set({ siteLimits: siteLimits }, () => {
          location.reload(); 
        });
      });
    });

    const addSiteBtn = document.getElementById('addSiteBtn');
    const newSiteInput = document.getElementById('newSiteInput');
    const newLimitInput = document.getElementById('newLimitInput');

    addSiteBtn.addEventListener('click', () => {
      let newDomain = newSiteInput.value.trim().toLowerCase();
      newDomain = newDomain.replace(/^(https?:\/\/)?(www\.)?/, '').split('/')[0];
      
      const limit = parseInt(newLimitInput.value, 10);

      if (newDomain && limit > 0) {
        siteLimits[newDomain] = limit;
        
        chrome.storage.local.set({ siteLimits: siteLimits }, () => {
          location.reload(); 
        });
      }
    });
  });
});