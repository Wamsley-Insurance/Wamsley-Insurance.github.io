# Wamsley-Insurance.github.io
Website for Wamsley Insurance

This is a static website that can be published with GitHub Pages. Edit the
content in `index.html`, the custom not-found page in `404.html`, and the styles
in `styles.css` as the business grows.
The site uses the locally included Bootstrap 5.3.9 CSS for its responsive grid,
cards, buttons, and form controls; no build step or external CDN is required.
The circular owner portrait in the about section is stored at
`images/jaredwamsley.jpg`.

## Contact form setup

The contact form submits directly to Formspree, which handles delivery and
displays the submission result. Manage the form's notification email and other
settings in Formspree. Check the form from the published site and complete any
Formspree activation steps before relying on it.

To preview the site locally, run `python3 -m http.server` in this directory and
open `http://localhost:8000`.
