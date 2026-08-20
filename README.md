# Digital Wellbeing for Browser

I'll be honest: I was wasting way too much time on YouTube, Instagram, and Reddit etc. 

At first, my solution was just to write a super basic script to block those websites completely. But then I was looking at the Digital Wellbeing app on my phone and had an idea. I thought it would be so much cooler if I could actually see exactly how much time I was spending across all my websites.

In future i am thinking to add more feature.


## Features

*  **Tracking:** track all website your visiting with timing.

![alt text](<Screenshot 2026-08-20 214040.png>)

*  Only counts time when you are actively looking at a tab (pauses in the background).

*  **Visual Dashboard:** UI inspired by digital wellbeing of mobile .
*  **Custom Limits:** Set specific daily time limits (in minutes) for individual websites.

![alt text](<Screenshot 2026-08-20 214359.png>)


*  **Blocks:** Replaces the page with a giant "TIME IS UP" screen when your limit is reached.

![alt text](<Screenshot 2026-08-20 214552.png>)

## How to install it

Since this is my personal project and i donot have licence, it isn't in the Chrome Web Store.

 Here is how to load it on your browser in 30 seconds:

1. Download the zip to your computer. and unzip the file.
![alt text](<Screenshot 2026-08-20 213631.png>)

2. Open Chrome and paste `chrome://extensions/` into your URL bar.

![alt text](<Screenshot 2026-08-20 215115-1.png>)

3. Turn on **Developer mode** (the toggle in the top-right corner).


4. Click **Load unpacked** in the top-left corner and select the folder you just unzip.


5. Pin the extension to your toolbar so you can check your stats anytime

##  How to use it

When you realize you're spending too much time somewhere, open the extension, scroll down to the input box, type in the domain (like `youtube.com`), enter how many minutes you want to allow yourself, and hit **Add**. If you change your mind later, just click the red **✕** next to the timer to delete it.


![alt text](<Screenshot 2026-08-20 215552.png>)

## Tech stack

Html,css,js.

It runs on Chrome's Manifest V3 and saves all your tracking data strictly to your browser's `local.storage`, meaning your browsing data stays 100% private .