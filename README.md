# KH INDUSTRIAL - verkkosivusto

Staattinen, responsiivinen GitHub Pages -sivusto osoitteelle `khindustrial.com`.

Sivusto esittelee KH INDUSTRIALin harraste- ja kehityspohjaisia ohjelmistoprojekteja. Sivusto esittelee KH Tassunjäljet- ja KH DISC GOLF – FAMILY & FRIENDS -projekteja. Varsinaista kaupallista yritystoimintaa ei ole vielä aloitettu.

## Julkinen rakenne

- `/` ja `/en/` – ohjelmistoprojektien etusivu (FI/EN)
- `/kh-tassunjaljet/` ja `/en/kh-tassunjaljet/` – KH Tassunjäljet (FI/EN)
- `/kh-disc-golf/` – KH DISC GOLF – FAMILY & FRIENDS
- `/kh-disc-golf/updates/` – päivitykset ja versiohistoria
- `/kh-disc-golf/privacy/` – sovelluksen tietosuojaseloste
- `/palvelut/` – vanhan osoitteen ohjaus etusivulle, `noindex`
- `robots.txt`
- `sitemap.xml`
- `CNAME` – GitHub Pages -custom domain

## KH Tassunjäljet -sisällön päivitys

Päivitä molemmat kieliversiot rinnakkain. Erota kehitysversiossa käytettävät ja testattavat toiminnot suunnitelluista. Tarkista tilannetieto ennen julkaisua; käytä vain julkaistavaksi hyväksyttyä kuva- ja tekstiaineistoa.

### WEB-PRESENTATION-UPDATE-001 · hyväksytty 30.12.2026

Päivitä etusivut ja KH Tassunjäljet -esittelyt ohjelmiston merkittävien kehitysaskelten yhteydessä. Tarkista molemmilla kielillä toimintokorttien kohteet, mobiilin sisällysluettelo ja kalenterilinkit. Käytä ohjelmistokuvissa vain julkaisuun sopivaa esimerkkiaineistoa.

Molempien esittelysivujen osio `#kalenteri-2027` tarjoaa saman suomenkielisen Ensimmäinen jälki – 2027 -kalenterin (V04, 14 sivua, A4 vaaka).

- [Kotitulostus ja verkkolataus](kh-tassunjaljet/tassunjaljet-2027-fi.pdf?v=04)
- [Häviötön versio](kh-tassunjaljet/tassunjaljet-2027-fi-havioton.pdf?v=04)

## Yhteys

Sovelluspalaute ja tuki: `kimmo@khindustrial.com`

## DNS

Nykyisiä Namecheap Private Email / DKIM / MX / SPF -tietueita ei pidä poistaa. Verkkosivun julkaisu ei muuta sähköpostiasetuksia.

## Google Play

Tietosuojaselosteen URL: `https://khindustrial.com/kh-disc-golf/privacy/`

Sovellussivu: `https://khindustrial.com/kh-disc-golf/`

Päivitykset: `https://khindustrial.com/kh-disc-golf/updates/`

## KH Disc Golf -versiohistorian päivittäminen

Kun uusi release on hyväksytty Samsungilla, commitoitu, versionostettu ja tagattu:

1. Luo tarkistettava luonnos komennolla `./scripts/update-disc-golf-release.ps1 -Tag v0.5.4`.
2. Varmista käyttäjälle näkyvät muutokset mobiilirepon Git-diffistä ja dokumentaatiosta.
3. Lisää tarkistettu julkaisu tiedoston `assets/disc-golf-versions.js` tietolähteeseen ja siirrä `current`-merkintä uusimpaan versioon.
4. Tarkista päivityssivu desktopissa ja noin 412 px leveässä mobiilinäkymässä.
5. Tee website-commit ja push vasta sisällön hyväksynnän jälkeen.

Skripti ei julkaise tai kirjoita markkinointitekstiä automaattisesti, vaan tuottaa käsin tarkistettavan luonnoksen.
