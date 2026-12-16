# Shoreline data page: setup guide

> **Start here**
>
> - **What this is:** the North Carolina shoreline change data page, ready for the Federation's own website.
> - **Must do 1:** add your own key from Mapbox, the company that supplies the interactive map (step 2).
> - **Must do 2:** upload the folder to your web host (step 3).
> - **Must do 3:** point the download buttons at your files, now or once they are on ArcGIS Online (step 4).
> - **Who to call:** Dylan DiBona, dylan@natrx.io, or Nick Brady, nick@natrx.io.

**Before you start.** Unzip the folder. Every edit is in `index.html`: keep a spare copy. Open it with the free Visual Studio Code, or Notepad on Windows (not Word, not TextEdit). Use Find (Ctrl+F, or Cmd+F on a Mac) to reach quoted text.

On settings lines, change only the text between quote marks. Keep the quotes and comma. If the map area says "Page settings need a fix", a quote or comma is missing: go back to your spare copy.

Save under the same name. Edit before or after step 3, but upload `index.html` again after any edit.

## 1. What is in the folder, and what it needs

| Item | What it is |
| --- | --- |
| `index.html` | The page, in one file |
| `images/` | Five images: logos and a still picture of the coast |
| `map/` | Map data, and Mapbox's map software, which may only be used with a Mapbox account |
| `files/` | The two data downloads |

It needs any ordinary web host with HTTPS (an address starting `https://`): about 28 MB, no database, no server code (programs run by the host).

It uses Mapbox and Google Fonts (a free service that supplies the typefaces). It makes no requests to Natrx.

## 2. Connect your own Mapbox key (required)

**The package ships with no key. Natrx's key is not included.** Until you add yours, the map area shows this notice: "Map setup needed. Add your Mapbox key to turn on the interactive map. See README, step 2."

1. Create a free account at mapbox.com. Mapbox asks for a payment card before it lets you create a key.
2. Sign in and open https://console.mapbox.com/account/access-tokens/. It lists your "access tokens" (keys).
3. Choose "Create a token". A form opens.
4. Name the key `NCCF shoreline page`. Leave the ticked boxes (scopes) as they are.
5. Under URL restrictions, add your site's name, such as `nccoast.org` (no `https://` or `www`). It works only there.
6. Choose "Create token" at the bottom, and give your password if asked. The new key appears in the list.
7. Copy the new public key. It starts with `pk.`
8. In the CONFIG block near the top of `index.html`, replace all of `PASTE_YOUR_MAPBOX_KEY_HERE` with your key.

   ```
   Before:  mapboxKey: 'PASTE_YOUR_MAPBOX_KEY_HERE',
   After:   mapboxKey: 'pk.…',
   ```

9. Save. Once the page is on your site (step 3), the map replaces the notice.

**Dots but no satellite photo?** The key was mistyped, or its URL restriction does not match this address.

Map views now count against your own account's free monthly allowance (see mapbox.com/pricing).

## 3. Put the folder on your site

1. Upload the whole `nccf-shoreline-data-page` folder into your site's main web folder (often `public_html`; on WordPress, the one holding `wp-content`) with your host's file manager or upload program.
2. Open `https://www.nccoast.org/nccf-shoreline-data-page/` (with your own address). The page and map appear.

- **WordPress:** never paste the page into the editor. Link to the uploaded folder, or show it inside a page (see Optional).
- **Map missing, or a download "not found"?** Ask your host to serve `.gpkg` and `.geojson` files.

## 4. Point the download buttons at your files

The buttons work now, downloading `nc_sca_1m_2012-2022_marsh_edge.gpkg` (11 MB) and `nc_sca_1m_2012-2022_marsh_edge_geojson.zip` (4.6 MB, 25 MB unzipped). The page can go live as it is. To move them to ArcGIS Online:

1. In ArcGIS Online, open Content, then New item, once per file (do not unzip). Unsure of a type? Email Nick.
2. Back in Content, tick both files, choose Share, select "Everyone (public)" and choose Save. Both are now public.
3. Open each file's page and copy the address from your browser's address bar.
4. In `index.html`, put those addresses between the quote marks on these two lines.

   ```
   Before:  downloadGeoPackage: 'files/nc_sca_1m_2012-2022_marsh_edge.gpkg',
   After:   downloadGeoPackage: 'https://YOUR-GEOPACKAGE-LINK',
   Before:  downloadGeoJSON: 'files/nc_sca_1m_2012-2022_marsh_edge_geojson.zip',
   After:   downloadGeoJSON: 'https://YOUR-GEOJSON-LINK',
   ```

5. Save. Once the page is up (step 3 or 7), click each Download button: it opens that file's ArcGIS page.

## 5. Fill in the placeholders

Replace each "Before" text. The two bracketed texts sit in the Downloads section and each appear twice: replace both.

| What | Before | After (examples) |
| --- | --- | --- |
| Final report link | `finalReportPDF: '',` | `finalReportPDF: 'https://YOUR-REPORT-LINK.pdf',` |
| The report's size | `[FILE SIZE]` | `3 MB` |
| License | `[LICENSE, SET BY NCCF]` | `CC BY 4.0` (an example) |

A report link turns the "Coming soon" button into Download. No report yet? Leave its link and size for later.

Then search for each text below and have Jacob Boyd confirm it. Leave any `&nbsp;` (a space that joins two words).

- `dylan@natrx.io` (Dylan DiBona, Natrx) and `jacobb@nccoast.org` (Jacob Boyd): the contacts. To change one, replace the name and both copies of the email on that line.
- `id="citation"` and `class="funding`: the citation, and the funding acknowledgement with the EPA paragraph.
- `These links are permanent`: if that is not true of your host, delete from `These` to `portals.`

## 6. Change colors and fonts

1. Under `THEME: colors and fonts`, near the top, change a value, save and reload. Everything using it changes.

Each color and font there has a name and a short note beside it. Worked examples are under Optional.

## 7. Preview on your own computer

Double-clicking `index.html` cannot load the map's data. Do this instead.

1. **Mac:** open Terminal (press Cmd+Space and type Terminal). A window opens.
2. **Mac:** type `cd` and a space, then drag the `nccf-shoreline-data-page` folder onto the window and press Return.
3. **Windows:** open the folder in File Explorer, click the path bar at the top, type `cmd`, press Enter. A window opens.
4. Run this line (on Windows, type `py` in place of `python3`). It answers "Serving HTTP".

   ```
   python3 -m http.server 8000
   ```

5. Open http://localhost:8000 (an address on your own computer). The page appears.
6. Press Ctrl+C in that window to stop.

- **No Python?** Install it free from python.org (on Windows, tick "Add to PATH"), then reopen the window.
- **Dots but no satellite photo?** Add `localhost:8000` to the key's URL restrictions while testing, then remove it when you finish.

## 8. Check before you go live

- The map shows satellite photos and moves.
- Both Download buttons reach the data, and the report button opens the PDF, once you have it.
- No `PASTE_YOUR` or `[LICENSE` is left in `index.html` (`[FILE SIZE]` may wait for the report).
- "Read the story" opens the story page.
- The page reads well on a phone.
- **Then email your edited `index.html` to Dylan (dylan@natrx.io) before you share the page's address.**

## 9. Please check with Natrx before changing

- The headline numbers, the "How to use this data" notes and the field descriptions.
- The Natrx credit lines.
- One rule: do not add analysis-area names or counts to the page. They are internal working labels.

## 10. Who to ask

- **The page:** Dylan DiBona, dylan@natrx.io
- **The data and hosting:** Nick Brady, CTO at Natrx, nick@natrx.io

## Optional

### Colors and fonts (step 6)

The list starts like this (the file's notes say more). The logos and the still picture of the coast keep their own colors.

```
Before:  /* PAGE COLORS */
         --ink:#121D54; /* The dark navy. Text, lines, solid buttons, … */
         --ink-rgb:18,29,84; /* The same navy as three numbers: red, green, blue. … */
```

**Color example** (this blue is only an example). Four colors have a second line ending `-rgb`: the same color as three numbers. Search "hex to RGB" for a converter. Change both lines.

```
After:   --ink:#00467F;
         --ink-rgb:0,70,127;
```

**Font example** (body text). In the Google Fonts link above the list, change `Familjen+Grotesk` to `Source+Sans+3`. Then, in the `--sans` line, change `'Familjen Grotesk'` to `'Source Sans 3'`.

### Show the page inside a WordPress page

In a "Custom HTML" block, paste this line, with your address. The page scrolls, and Full screen stays, in its frame.

```
<iframe src="https://www.nccoast.org/nccf-shoreline-data-page/" title="Shoreline data" style="width:100%;height:900px;border:0"></iframe>
```
