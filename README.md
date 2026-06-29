# Rastura predlozak za restoran

Staticka prodajna stranica za restoran, slozena prema javnom Rastura Webflow previewu i prilagodena hrvatskim kupcima.

## Datoteke

- `index.html` - kompletan HTML stranice
- `styles.css` - responsive stilovi i animacije
- `script.js` - mobilna navigacija, tabovi menija, forma i HR/EN promjena jezika
- `assets/hero-generated.png` i `assets/menu-generated.png` - lokalno generirane food slike

## Preview

Otvori `index.html` direktno u browseru ili pokreni mali staticki server iz ove mape:

```bash
python3 -m http.server 8000
```

Zatim otvori `http://localhost:8000`.

## Uredjivanje

Boje, tipografija i globalne vrijednosti nalaze se na vrhu `styles.css` unutar `:root`.

Hrvatski je zadani jezik. Engleski prijevod nalazi se u `script.js` objektu `translations`.
