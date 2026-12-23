# Wamsley-Insurance.github.io
Website for Wamsley Insurance

This is a static website that can be published with GitHub Pages. Edit the
content in `index.html` and the styles in `styles.css` as the business grows.
The site uses the locally included Bootstrap 5.3.9 CSS for its responsive grid,
cards, buttons, and form controls; no build step or external CDN is required.
The circular portrait placeholder is in the about section of `index.html`.
Replace its inline SVG with an `<img>` using the `portrait-placeholder` class
and your photo path to add the owner's portrait.

## Contact form setup

The contact form submits directly to Formspree, which handles delivery and
displays the submission result. Manage the form's notification email and other
settings in Formspree. Check the form from the published site and complete any
Formspree activation steps before relying on it.

To preview the site locally, run `python3 -m http.server` in this directory and
open `http://localhost:8000`.
