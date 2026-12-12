# Woodstock Masonic Senior's Complex

A plain HTML and CSS website for [Woodstock Masonic Housing Inc.](https://woodstockmasonichousing.ca), ready to preview on GitHub Pages. There is no build step, no framework, and no content system. To change a sentence, open the page in any text editor and edit the words.

There is **no `CNAME` file** in this repository on purpose. GitHub Pages should be previewed at the `github.io` address first. Adding `CNAME` too early would send those preview visits to the old site.

## Pages

| Page | File | What it is |
| --- | --- | --- |
| Home | `index.html` | Welcome, key facts, amenities, phone and email, Apply button |
| About & History | `about.html` | The history from the previous site |
| Rent & FAQ | `rent.html` | Rent formula, rent estimator, common questions, PDF links |
| Gallery | `gallery.html` | Building and common-room photos, with a larger viewer |
| Apply | `apply.html` | Google Form placeholder, application PDF, mailing address |
| Contact | `contact.html` | Steven Brewer, phone, email, and the complex address |

The old menu had separate pages for Q&A, Common Questions, Rent Calculation, and the Tenant Handbook. Those are now one Rent & FAQ page, plus the handbook PDF.

## Files Steven will edit

- **Wording** is in the `.html` files. The same phone, email, and menu appear at the top and bottom of every page. If you change a phone number, change it in each HTML file (search for `245-4665`).
- **Look and spacing** are in `assets/css/style.css`. Body text is 18px.
- **The rent calculator** is in `assets/js/site.js`. The percentages and dollar amounts it uses are written on the form in `rent.html` (`data-percent`, `data-heat`, and the satellite choices). You should not need to open the script to change those numbers.
- **Photos** are in `assets/images/`. **PDFs** are in `assets/docs/`.

Links are relative (`assets/css/style.css`, `apply.html`), so the same files work on your computer, on `github.io`, and later on the real domain.

## 1. Preview on GitHub Pages

1. Merge this branch into `main`.
2. On GitHub, open the repository **sdbrewer360/WoodstockMasonicHousing**.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Set the branch to **main** and the folder to **/ (root)**. Save.
6. Wait a minute or two, then open:

   <https://sdbrewer360.github.io/WoodstockMasonicHousing/>

7. Click through Home, About & History, Rent & FAQ, Gallery, Apply, and Contact. Try the rent estimator and open each PDF.

To look at the site on your own computer before that, from this folder run:

```bash
python3 -m http.server 8000
```

Then open <http://127.0.0.1:8000/>.

Do not add a `CNAME` file yet. While it is absent, the `github.io` preview stays on GitHub and is not redirected to the old InMotion site.

## 2. Paste in the Google Form

The Apply page has a dashed box that says the online form is coming soon. The instructions are also in a comment at the top of that box in `apply.html`.

1. Open `apply.html` in a text editor.
2. Find the comment that starts with `GOOGLE FORM`.
3. In Google Forms, open your application form and click **Send**.
4. Choose the embed icon (`<>`) and copy the iframe.
5. Delete the `<div class="form-placeholder">...</div>` block.
6. Paste the iframe inside `<div class="form-slot" id="application-form">`.
7. Save, commit, and push to `main`.

The stylesheet already stretches any iframe inside `.form-slot` to the width of the page. Visitors can keep using **Download the application (PDF)** either way. That file is `assets/docs/application.pdf` (the 2016 application letter). The old site pointed at a broken address on a numbered server; this copy is in the repository.

## 3. Open items to confirm

These are left as they were, with a note, because the source documents disagree or the contact has changed.

### Mailing address for applications

Printed applications still say:

**105 Connell Street, Unit #3, Woodstock, NB E7M 1K7**

That address is on the Apply page, with an HTML comment directly above it. Mail is **not** delivered to the complex (residents use the post office). Please confirm whether 121 Bridge Street now has a mailbox the Board can use. If the mailing address changes, edit the address on `apply.html` and the one sentence on `contact.html`.

### Satellite TV: $35 or $40

- The old **website** rent page added **$40** for satellite TV.
- The **2016 rent calculation PDF** (`assets/docs/rent-calculation.pdf`) adds **$35**.

The estimator on `rent.html` shows both and starts on $40, which is what the public page said. The difference is $5 a month. After you confirm the current amount, delete the other choice in the form on `rent.html`. A comment in that file is marked `SATELLITE TV AMOUNT`.

### Tenant Handbook phone numbers

`assets/docs/tenant-handbook.pdf` is the July 2021 booklet. It still lists Robert Stokes, John Young, Peter Crocco, and Dr. Simon Clark. The website no longer shows those numbers. The footer asks people to call Steven Brewer instead.

When you have an updated booklet, replace `assets/docs/tenant-handbook.pdf` with the new file (keep the same filename) and you can shorten the footer note.

The public contact details on this site are:

- **Steven Brewer**
- Cell **(506) 245-4665**
- **woodstockmasonichousing@gmail.com**
- Complex **121 Bridge Street, Woodstock, NB E7M 5Y7**

Robert Stokes's phone numbers and `stokeswoodstock@gmail.com` are not used on these pages.

## 4. Go live on woodstockmasonichousing.ca

Do this only after the `github.io` preview looks right and the Google Form is in place. GitHub's own guidance is to tell GitHub the domain **before** you change DNS, so the name is not left pointing nowhere.

### Add the domain on GitHub

1. In the repository, go to **Settings → Pages**.
2. Under **Custom domain**, enter `woodstockmasonichousing.ca` and save.

   Saving there adds a `CNAME` file to `main` containing exactly:

   ```text
   woodstockmasonichousing.ca
   ```

   You can also create that file yourself in the root of the repository. One line, no `https://` and no `www`.

3. Leave **Enforce HTTPS** off until the DNS change has settled. Then turn it on.

### Rebel.ca DNS

At Rebel.ca, edit the DNS for `woodstockmasonichousing.ca`. Remove the old records that point the domain at the previous host (the InMotion site), including any old `A` or `CNAME` records for the bare domain and for `www`.

Add these **A** records for the bare domain (`@` or `woodstockmasonichousing.ca`):

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Add this **CNAME** for `www`:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `www` | `sdbrewer360.github.io` |

Optional IPv6 **AAAA** records for `@`, if Rebel.ca allows them:

- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8002::153`
- `2606:50c0:8003::153`

These are the GitHub Pages addresses documented by GitHub. If GitHub's help page ever lists different addresses, use those.

DNS can take a few hours, sometimes up to a day. After it settles:

1. Open <https://woodstockmasonichousing.ca/> and <https://www.woodstockmasonichousing.ca/>.
2. In **Settings → Pages**, turn on **Enforce HTTPS**.
3. In GitHub, confirm the domain shows no error.

The `www` name should follow the `CNAME` to GitHub. GitHub will serve the site for both names once the custom domain is saved.
