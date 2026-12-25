# The Imaginary Garden

A fragrance to carry. A flower to wear.

An unofficial concept campaign site imagining a fashion and fragrance collaboration between MINJUKIM and TAMBURINS. Nothing here is for sale. Concept and design by Şeyma, [seymu.co](https://seymu.co).

![Both collections on marble steps: closed pink flowers on the left, open burgundy flowers on the right](img/share.jpg)

## What is inside

- A landing page, two collections, ten product pages, a story page and an imaginary pop-up store
- Flowers that open, fall and drift with the scroll
- A basket that remembers its contents in the visitor's own browser
- Reduced motion support

Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

```
index.html      page shell, landing page, story and pop-up store
css/site.css    all styles
js/data.js      texts, notes, products and photo credits
js/photos.js    image sizes
js/garden.js    hanging flowers
js/site.js      routing, product pages, basket and motion
js/bloom.json   frames of the opening flower
fonts/  img/    fonts and images
```

## Run it locally

Opening `index.html` directly will not load the flower animation. Start a small server in this folder instead:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

1. Push this folder to a repository, with `index.html` at the top level.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.

For link previews, put the site's full address in front of both `img/share.jpg` values in the head of `index.html`, for example `https://USERNAME.github.io/the-imaginary-garden/img/share.jpg`.

## Rights and credits

This is an unofficial, fictional collaboration created as an independent design exploration. It is not affiliated with, commissioned by or endorsed by MINJUKIM or TAMBURINS. All existing brand names and trademarks belong to their respective owners.

Libraries: [GSAP and ScrollTrigger](https://gsap.com) under the [GSAP standard license](https://gsap.com/standard-license), and [Lenis](https://github.com/darkroomengineering/lenis).

The moving flowers and ingredients are photographs from Wikimedia Commons, cut out, recolored and animated. Adapted versions are shared under the same licenses.

| Picture | Photographer | License |
| --- | --- | --- |
| Pink orchid | [André Karwath](https://commons.wikimedia.org/wiki/File:Phalaenopsis_%28aka%29.jpg) | CC BY-SA 2.5 |
| Orchid bud | [snotch](https://commons.wikimedia.org/wiki/File:Phalaenopsis_philippinensis_%27-1701%27_Golamco_ex_Fowlie_%26_C.Z.Tang%2C_Orchid_Digest_51_92_%281987%29_%2839844606585%29.jpg) | CC BY 2.0 |
| Black orchid | [Arne and Bent Larsen](https://commons.wikimedia.org/wiki/File:A_and_B_Larsen_orchids_-_Cymbidium_Rolf_Bolin_Red_Velvet_DSCN4704.JPG) | CC BY-SA 2.5 dk |
| Iris | [Lufe2514](https://commons.wikimedia.org/wiki/File:Iris_germanica_flower.jpg) | CC0 |
| Dark iris | [Ermell](https://commons.wikimedia.org/wiki/File:Verschiedenfarbige_Schwertlilie_%28Iris_versicolor%29-20200603-RM-100257.jpg) | CC BY-SA 4.0 |
| Violet | [Andy Morffew](https://commons.wikimedia.org/wiki/File:Viola_odorata_%28Wood_violet%29_-_Flickr_-_Andy_Morffew.jpg) | CC BY 2.0 |
| Chamomile | [Rob Hille](https://commons.wikimedia.org/wiki/File:Matricaria_recutita_0.1_R.jpg) | Public domain |
| Pink pepper | [Tiia Monto](https://commons.wikimedia.org/wiki/File:Pink_peppercorn.jpg) | CC BY-SA 4.0 |
| Pear | [Augustus Binu](https://commons.wikimedia.org/wiki/File:Pear_DS.jpg) | CC BY-SA 3.0 |
| Ripe pear | [THOR](https://commons.wikimedia.org/wiki/File:Pears_%283370518125%29.jpg) | CC BY 2.0 |
| Rice | [Roger Culos](https://commons.wikimedia.org/wiki/File:Oryza_sativa_MHNT.BOT.2015.2.52.jpg) | CC BY-SA 3.0 |
| Roasted rice | [Bebada](https://commons.wikimedia.org/wiki/File:Roasted_brown_rice.jpg) | CC BY-SA 4.0 |
| Musk mallow | [jacilluch](https://commons.wikimedia.org/wiki/File:Malva_moschata_alba_%287344823450%29.jpg) | CC BY-SA 2.0 |
| Ambrette flower | [Drsssuresh1961](https://commons.wikimedia.org/wiki/File:Abelmoschus_moschatus_flower.jpg) | CC BY-SA 4.0 |
| Sandalwood flower | [Nativeplants garden](https://commons.wikimedia.org/wiki/File:Santalum_album_2.jpg) | CC BY-SA 4.0 |
| Clear crystal | [W.carter](https://commons.wikimedia.org/wiki/File:Single_clear_quartz%2C_rock_crystal_1.jpg) | CC BY-SA 4.0 |
| Amber | [Hannes Grobe](https://commons.wikimedia.org/wiki/File:Amber_hg.jpg) | CC BY-SA 2.5 |
| Plum | [Forest and Kim Starr](https://commons.wikimedia.org/wiki/File:Starr-090513-7610-Prunus_cerasifera_x_salicina-ripe_fruit-Polipoli-Maui_%2824659330510%29.jpg) | CC BY 3.0 us |
| Praline | [Willis Lam](https://commons.wikimedia.org/wiki/File:San_Francisco_Chocolate_Store_Pecan_Pralines_%2818938818720%29.jpg) | CC BY-SA 2.0 |
| Palo santo leaf | [David Stang](https://commons.wikimedia.org/wiki/File:Bursera_graveolens_1zz.jpg) | CC BY-SA 4.0 |
| Patchouli | [Forest and Kim Starr](https://commons.wikimedia.org/wiki/File:Starr-121108-0703-Pogostemon_cablin-flowers_and_leaves-Pali_o_Waipio-Maui_%2824565252314%29.jpg) | CC BY 3.0 us |
| Vanilla | [B.navez](https://commons.wikimedia.org/wiki/File:Vanilla_6beans.JPG) | CC BY-SA 3.0 |
