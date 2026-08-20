const currentHostname = window.location.hostname;

setInterval(() => {
  if (document.visibilityState !== 'visible') {
    return;
  }

  chrome.storage.local.get([currentHostname, "siteLimits"], (result) => {
    
    let timeSpent = result[currentHostname] || 0;
    timeSpent += 1;
    chrome.storage.local.set({ [currentHostname]: timeSpent });

    const siteLimits = result.siteLimits || {}; 
    const restrictedDomain = Object.keys(siteLimits).find(domain => currentHostname.includes(domain));

    if (restrictedDomain) {
      const limitMinutes = siteLimits[restrictedDomain];
      const timeLimitSeconds = limitMinutes * 60;

      if (timeSpent >= timeLimitSeconds) {
        document.body.innerHTML = `
          <div 
          style="display: flex;
          justify-content: center;
           align-items: center;
            height: 100vh;
             background: #111;
            color: #ff3333;
             font-family: sans-serif;">
            <h1 style="font-size: 5rem;">TIME IS UP</h1>
          </div>
        `;
        document.body.style.overflow = "hidden";
      }
    }
  });
}, 1000);