# Student Study Planner Website

A static website that helps college students aged 16 and above organise study time, track assignment deadlines, read practical study tips, and contact the website owner through a simple validated form.

The website is fully static. It runs entirely in the browser, has no backend, no database, and no login system, and it does not store or send any user data.

## Technologies used

- HTML5 with semantic elements (header, nav, main, section, article, footer)
- CSS3 with custom properties (CSS variables) in `css/styles.css`
- JavaScript (vanilla) in `js/script.js` for navigation highlighting and contact form validation
- Bootstrap 5 via CDN for the responsive grid and mobile navigation
- Local SVG icons created as project files (no external images)

## File structure

```
student-study-planner/
  index.html          Home page
  planner.html        Weekly Planner page
  tracker.html        Assignment Tracker page
  tips.html           Study Tips page
  contact.html        Contact page with validated form
  README.md           This file
  css/
    styles.css        All custom styling
  js/
    script.js         Active nav support and form validation
  images/
    planner-icon.svg
    calendar-icon.svg
    task-icon.svg
    tips-icon.svg
    contact-icon.svg
```

## How to run locally

1. Download or clone the project folder to your computer.
2. Keep the folder structure exactly as shown above.
3. Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, or Safari).
4. Use the navigation menu to move between pages. An internet connection is needed only for the Bootstrap CDN files.

## How to deploy on GitHub Pages

1. Create a GitHub repository named `student-study-planner`.
2. Upload all files and folders.
3. Commit the files to the `main` branch.
4. Open the repository Settings.
5. Select Pages.
6. Under Build and deployment, choose Deploy from a branch.
7. Select the `main` branch and the root folder.
8. Save.
9. Open the published GitHub Pages URL.

## Testing checklist

- [ ] Home page loads correctly.
- [ ] All navigation links work.
- [ ] Weekly Planner content displays correctly.
- [ ] Assignment Tracker cards display correctly.
- [ ] Study Tips sections display correctly.
- [ ] Contact form validates required fields.
- [ ] Invalid email is rejected.
- [ ] Valid form displays success message.
- [ ] Images load correctly.
- [ ] Website works on desktop, tablet, and mobile.
- [ ] Website loads from GitHub Pages.

## Data statement

This website is static. The contact form is validated in the browser for demonstration purposes only. No user data is stored, sent, or processed by this website.
