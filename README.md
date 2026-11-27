# Aditya Kumar — Static Portfolio

This is a frontend-only portfolio built with **HTML, CSS and vanilla JavaScript**.

## Files
- `index.html` — portfolio page
- `assets/css/style.css` — existing design styles
- `assets/js/script.js` — interactions and WhatsApp contact form
- Image/video assets — kept in the project root

## Contact form → WhatsApp
The contact form validates the required fields and opens WhatsApp with a pre-filled enquiry message. The visitor must press **Send** inside WhatsApp; a static website cannot send a WhatsApp message silently.

Before publishing:
1. Open `assets/js/script.js`.
2. Find `const WHATSAPP_NUMBER = '91XXXXXXXXXX';`
3. Replace it with your WhatsApp number in international format, without `+`, spaces or dashes. Example format: `919876543210`.
4. Upload the contents of this folder to your hosting public root.

## Technology
- HTML5
- CSS3
- Vanilla JavaScript

No PHP, MySQL, server-side API or database is required. The existing visual design has been retained; Tailwind was not added because replacing the current styling framework would unnecessarily change the design.
