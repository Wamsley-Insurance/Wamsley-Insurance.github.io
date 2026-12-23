# Wamsley-Insurance.github.io
Website for Wamsley Insurance

This is a static website that can be published with GitHub Pages. Edit the
content in `index.html` and the styles in `styles.css` as the business grows.
The site uses the locally included Bootstrap 5.3.9 CSS for its responsive grid,
cards, buttons, and form controls; no build step or external CDN is required.

## Contact form setup

The contact form opens a draft in the visitor's email application; it does not
send or store messages on the website. Before publishing, add the business email
address to `contactEmail` in `script.js`. Until then, visitors will need to add
the recipient address themselves. A visitor needs an email application to send
the message.

To preview the site locally, run `python3 -m http.server` in this directory and
open `http://localhost:8000`.
