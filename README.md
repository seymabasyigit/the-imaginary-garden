# The Imaginary Garden

An unofficial concept campaign for an imagined **MINJUKIM × TAMBURINS** collaboration, told through two fragrances: THE UNBLOOMED and AFTER BLOOM.

Concept and design by Şeyma · [seymu.co](https://seymu.co) · nseyma.basyigit@gmail.com

> This is a personal portfolio project. It is not affiliated with, commissioned by or endorsed by MINJUKIM or TAMBURINS. Nothing on the site is for sale.

## Pages

| Page | Address |
| --- | --- |
| Home | `#home` |
| THE UNBLOOMED / AFTER BLOOM | `#the-unbloomed`, `#after-bloom` |
| Product pages (ten) | e.g. `#the-unbloomed-perfume`, `#after-bloom-candle` |
| The Story | `#the-story` |
| Pop-up Store | `#pop-up-store` |

## Run it locally

The site is plain HTML, CSS and JavaScript. There is nothing to install or build, but it needs a local server because the opening flower is loaded with `fetch`.

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Put it online with GitHub Pages

1. Push this folder to a repository, with `index.html` at the top level.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`.

All paths are relative, so it also works at `username.github.io/repository-name/`.

## Files

```
index.html        home page and templates
css/site.css      all styles
js/data.js        product, note and page content
js/photos.js      list of photographs and their sizes
js/site.js        routing, basket and scroll animation
js/bloom.json     the opening flower sequence
js/*.min.js       GSAP, ScrollTrigger, Lenis
fonts/            Kumbh Sans, Italiana and the signature font
img/              photographs and cut-out flowers
```

The basket is stored only in the visitor's own browser (`localStorage`). Visitors who prefer reduced motion get a still version.

## Credits and rights

- Animation: [GSAP and ScrollTrigger](https://gsap.com), [Lenis](https://github.com/darkroomengineering/lenis)
- Type: Kumbh Sans and Italiana, from Google Fonts
- Flower photographs from Wikimedia Commons are credited in the site footer
- Brand names and logos belong to their owners and appear here only to present the concept

No open-source licence is granted for the design, text or images.
