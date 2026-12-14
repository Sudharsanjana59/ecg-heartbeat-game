# ECG Heart Lab

## Run the website
Open `index.html` in a modern browser, or host this folder on a static web host.

## Admin access
On the player-name field, enter `adminisnarmi` to open the admin page. The same password is required on the admin sign-in screen.

## Submissions and Excel export
The admin dashboard displays each learner session first. Expand **View details** to inspect individual game questions and test answers. The **Export to Excel** button appears below the submissions table.

Game results and test results export as two separate .xlsx files.

## Test eligibility
Learners must complete at least 50% of the 20 practice puzzles (10 puzzles) before the 30-minute final test unlocks.

## Heart learning popup and tutor
The heart anatomy popup contains a medical illustration and clickable structure cards. Dr. Heart uses a built-in educational Q&A guide covering the ECG topics and common heart anatomy, physiology and cardiac-care questions. It is not a diagnostic service and cannot answer every possible question.

## Data storage
Results are saved in the current browser's local storage. This static website does not sync submissions between different devices or browsers.


## Latest mobile/game/chat fixes
- Chat panel is constrained to the visible screen height; its messages scroll independently while the input stays visible.
- The game identifies correct ECG pieces by their topic and segment index. If all four correct pieces are placed in the wrong boxes, **Reorder** appears; tapping it automatically reorders and submits the completed ECG.
- ECG boxes and tray pieces are smaller on desktop and mobile.
- Dr. Heart recognizes common misspellings such as "normal synus rythm" and has a larger built-in set of common heart/ECG answers. It is still an offline FAQ tutor, not an unrestricted AI service.

After replacing the hosted files, hard-refresh the page (Ctrl+Shift+R on Windows) to clear cached CSS/JavaScript. Upload and replace the complete `ecg-heart-lab` folder, not only the HTML file.
