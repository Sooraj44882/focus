const distractingSites = [
  "youtube.com",
  "instagram.com",
  "reddit.com",
  "tiktok.com",
];
const currentHostname = window.location.hostname;

const isDistracting = distractingSites.some((site) =>
  currentHostname.includes(site),
);

if (isDistracting) {
  const maxTime = 10;

  const storageKey = currentHostname;

  setInterval(() => {
    chrome.storage.local.get([storageKey], (result) => {
      let timeSpent = result[storageKey] || 0;
      timeSpent += 1;

      chrome.storage.local.set({ [storageKey]: timeSpent });

      if (timeSpent >= maxTime) {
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
    });
  }, 1000);
}
