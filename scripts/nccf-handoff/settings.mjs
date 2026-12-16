/**
 * The settings pass of the NCCF handoff build. build.mjs runs these steps after
 * its own, over the same page HTML.
 *
 * What this pass does, without changing how the page looks or behaves:
 *
 *   CONFIG   one block at the top of the page that holds the Mapbox key and
 *            the links (two downloads, the final report, the story page).
 *   THEME    one block that names every color and every font on the page.
 *            Styles, markup and the map script all read from it.
 *   NOTICE   a "Map setup needed" notice over the still coast image while the
 *            key in CONFIG is missing or is not shaped like a public Mapbox
 *            key, or CONFIG cannot be read. Links with no address look switched off.
 *   COMMENTS short plain notes at the start of each part of the file.
 *
 * Every step is an exact find and replace with an expected count, or a small
 * function that checks what it finds. If the source page drifts, the build
 * stops and names the step.
 *
 * The text of the CONFIG and THEME blocks lives here (CONFIG_BLOCK, THEME_HEAD,
 * THEME_VALUES). The handoff README quotes them, so keep the two in step.
 */

export const KEY_PLACEHOLDER = 'PASTE_YOUR_MAPBOX_KEY_HERE'

const RULE = '=========================================================================='

/* ------------------------------------------------------------------ CONFIG */

const CONFIG_BLOCK = `<script>
/* ${RULE}
   CONFIG: the settings for this page

   This is the one place to set the map key and the links on this page.
   Change only the text between the single quotes. Keep the quotes, and keep
   the comma that ends every setting line but the last. Save the file, then
   reload the page. The README walks through each setting.
   ${RULE} */
window.PAGE_CONFIG = {
  // Your Mapbox key. It starts with pk. and the Mapbox website calls it a "public token". Until a key of that shape is here, the map area shows a still picture and a "Map setup needed" notice. See README, step 2.
  mapboxKey: '${KEY_PLACEHOLDER}',
  // Where the first Download button goes: the GeoPackage file. Use a file in the "files" folder, or a full web address that starts with https://
  downloadGeoPackage: 'files/nc_sca_1m_2012-2022_marsh_edge.gpkg',
  // Where the second Download button goes: the zipped GeoJSON file. Use a file in the "files" folder, or a full web address that starts with https://
  downloadGeoJSON: 'files/nc_sca_1m_2012-2022_marsh_edge_geojson.zip',
  // The final report, as a PDF. While this is empty the page shows a greyed "Coming soon" button. Put a file path or a full web address between the quotes and it becomes a working Download button.
  finalReportPDF: '',
  // The story page. All three links to the story go here: the "NCCF × NATRX" mark and "Read the story" in the header, and "The story behind the data" near the end. Use a full web address that starts with https://
  storyPage: 'https://nccf.natrx.report/'
};
</script>
<!-- END OF CONFIG -->`

/* ------------------------------------------------------------------- THEME */

/** Opens the THEME block: the banner, then the web font lines that follow it in the source page. */
const THEME_HEAD = `<!-- ${RULE}
     THEME: colors and fonts

     Every color and every font on this page is named once, in the list below.
     Change a value here and it changes everywhere that name is used: the page,
     the map buttons and legend, the points on the map and the 3D columns.

     Four colors are written twice: once as a color code such as #121D54, and
     again on the next line, the one whose name ends in -rgb, as three numbers.
     The two lines must describe the same color, so change both. To get the
     three numbers, search the web for "hex to RGB" and enter the color code.

     Two things keep their own colors: the logos, and the still picture of the
     coast that shows before the map loads (images/coast-points.svg).
     ${RULE} -->
<!-- The web fonts. The next three lines load the page's three fonts from Google Fonts. The first two open the connection and the third names the fonts. To use other fonts, change the third line so it names them, then change the names under FONTS in the list below. -->`

/**
 * The named values. Colors keep the exact text the source page used, so the
 * map receives the same strings as before.
 *
 * Each color that is also used see-through has a second line, NAME-rgb, with
 * the same color as red, green and blue numbers. checkSettings() stops the
 * build if a pair does not match.
 */
const THEME_VALUES = `<style>
:root{
  /* PAGE COLORS */
  --ink:#121D54; /* The dark navy. Text, lines, solid buttons, the dark panel and the footer. The map area has its own navy, --map-navy, a few lines below. To change the navy everywhere, change both. */
  --ink-rgb:18,29,84; /* The same navy as three numbers: red, green, blue. Used where the navy is partly see-through. Keep it matching the line above. */
  --paper:#FAFAFA; /* The off-white. The page background, and text on dark areas. */
  --paper-rgb:250,250,250; /* The same off-white as red, green, blue numbers. Keep it matching the line above. */
  --em:#2C7F6D; /* The green accent. Small labels, the years in the main heading, and a link or solid button while the pointer is over it. */
  --em-light:#6FD3BD; /* A lighter green, for the small label on the dark panel, and for its link while the pointer is over it. */
  --loss:#C8431F; /* The red for loss. The third large figure, and negative rates in the map popup. */
  --alert:#EB5C31; /* The orange bar on the setup notice in the map area. */
  /* Lighter navies, made from the navy's three numbers above. They follow those numbers, so there is no need to change them. */
  --ink-70:rgba(var(--ink-rgb),.7); /* Quieter text, and the text of a switched-off button. */
  --ink-22:rgba(var(--ink-rgb),.22); /* Thin lines between rows, and the outline of a switched-off button. */
  --ink-10:rgba(var(--ink-rgb),.1); /* The line under the header. */

  /* MAP AND DATA COLORS */
  --map-navy:#0B1238; /* The deep navy of the map area: behind the map, the map buttons, the legend, and the thin outline of each point. */
  --map-navy-rgb:11,18,56; /* The same deep navy as red, green, blue numbers. Keep it matching the line above. */
  --map-hover:#383E5D; /* A map button while the pointer is over it. */
  --map-hover-rgb:56,62,93; /* The same color as red, green, blue numbers. Keep it matching the line above. */
  --map-haze:#1a2660; /* The haze along the horizon in the 3D view. */
  /* The five colors of the shoreline points, in the order of the legend. */
  --point-fast:#F0452B; /* Eroding faster than 4 ft/yr. Also the main color of the 3D columns. */
  --point-medium:#F58B4C; /* -4 to -2. */
  --point-slow:#F3C98B; /* -2 to -0.5. */
  --point-stable:#DAD7CC; /* -0.5 to 0.5, near stable. */
  --point-gain:#62AEEA; /* Above 0.5, gaining land. */
  /* The 3D columns. Their main color is the first point color above. */
  --column-low:#C8644F; /* Columns where the shore erodes slowly, and the first of the three color bars in the 3D legend. */
  --column-mid:#DC553D; /* The middle color bar in the 3D legend. */
  --column-high:#FF3A1C; /* Columns where the shore erodes fastest, and the last color bar in the 3D legend. */
  --column-top:#FF7A5C; /* The top of the column drawn in the 3D legend, and a column while the pointer is over it. */
  --column-side:#B92F1B; /* The shaded side of the column drawn in the 3D legend. */
  --column-light:#ffffff; /* The light that falls on the 3D columns. White shows their colors as set here. */

  /* FONTS. The first name in each line is the font. The names after it are stand-ins, used while that font loads or if it cannot. */
  --sans:'Familjen Grotesk','Familjen Fallback',system-ui,sans-serif; /* Body text and buttons, and the words on the map's buttons, legend, popup and credits line. Place names on the map come from Mapbox and keep their own font. */
  --display:'Darker Grotesque','Darker Fallback',sans-serif; /* Headings, the large figures and the heading of the setup notice. */
  --mono:'IBM Plex Mono','Plex Mono Fallback',ui-monospace,monospace; /* Small capital labels, and the field names in the table. */
}
/* Stand-in fonts. Part of the font setup above. While a web font is still loading, the page shows Arial or Courier
   scaled to the same size, so the text does not jump when the web font arrives. These eight lines are tuned to the
   three fonts above. If you change the fonts you can delete all eight; the page works without them. */
`

const THEME_END = `</style>
<!-- END OF THEME -->`

/** Every name the THEME block defines. checkSettings() makes sure each is defined once and used. */
export const THEME_NAMES = [
  '--ink', '--ink-rgb', '--paper', '--paper-rgb', '--em', '--em-light', '--loss', '--alert',
  '--ink-70', '--ink-22', '--ink-10',
  '--map-navy', '--map-navy-rgb', '--map-hover', '--map-hover-rgb', '--map-haze',
  '--point-fast', '--point-medium', '--point-slow', '--point-stable', '--point-gain',
  '--column-low', '--column-mid', '--column-high', '--column-top', '--column-side', '--column-light',
  '--sans', '--display', '--mono',
]

/* -------------------------------------------------------------- the notice */

const NOTICE_TEXT = 'Map setup needed. Add your Mapbox key to turn on the interactive map. See README, step 2.'

const NOTICE_MARKUP = `<!-- The setup notice. It stays hidden unless the script finds that the Mapbox key in CONFIG is missing, is still the placeholder, or is not shaped like a public key. The script only checks the key's shape: a key that Mapbox turns down shows the still picture with no notice. If the CONFIG block itself cannot be read, the script changes the words to say so. -->
<div class="setup-note" id="map-setup" role="status" hidden><strong>Map setup needed.</strong> Add your Mapbox key to turn on the interactive map. See README, step 2.</div>
`

const NOTICE_STYLES = `/* The setup notice. It shows when the Mapbox key in CONFIG is missing, is still the placeholder or is not shaped
   like a public key, or when CONFIG cannot be read. It sits in the middle of the space under the map buttons,
   over the still image. While it shows, the legend is put out of sight, since there is no live map to explain,
   and the switches that need the live map are dimmed, as they are while the map loads. Both keep their places,
   because the still image is positioned around them. The top edge allows for one row of buttons, or two rows
   on the narrowest phones. */
.setup-note{position:absolute;z-index:2;left:0;right:0;top:calc(var(--map-gy) + 58px);bottom:var(--map-gy);margin:auto;box-sizing:border-box;width:min(540px,calc(100% - var(--map-g) * 2));height:fit-content;padding:22px 26px 24px;background:var(--paper);color:var(--ink);border-top:6px solid var(--alert);box-shadow:0 0 0 1px rgba(var(--map-navy-rgb),.16),0 10px 28px rgba(var(--map-navy-rgb),.28);font-size:clamp(18px,2.4vw,21px);font-weight:500;line-height:1.3;text-wrap:balance}
.setup-note strong{display:block;margin-bottom:8px;font-family:var(--display);font-weight:700;font-size:clamp(32px,4.4vw,40px);line-height:.95;letter-spacing:-.02em}
.setup-note[hidden]{display:none}
@media (max-width:359px){.setup-note{top:calc(var(--map-gy) + 116px)}}
/* In a very short window, such as a phone on its side, the notice is set smaller. */
@media (max-height:480px){
  .setup-note{padding:10px 16px 12px;font-size:15px;line-height:1.25}
  .setup-note strong{margin-bottom:3px;font-size:24px}
}
.mapbox.setup .legend{visibility:hidden}
.mapbox.setup [aria-disabled="true"]{opacity:.55}
`

/* ------------------------------------------------------- the links script */

const LINKS_SCRIPT = `<!-- SCRIPTS: the rest of this file makes the page work. The first short script puts the links from CONFIG into the page. The long one after it runs the Copy citation button, the header and the map. Settings are not changed here: they are in CONFIG and THEME at the top of this file. -->
<script>
/* SETTINGS: LINKS. Every link that CONFIG sets carries a label in the page, data-link, that holds the name of
   its setting, and has no address of its own, so each address is written in one place only. This script runs
   as the page opens and gives each labelled link its address from CONFIG. A setting left empty leaves its
   link switched off, with a line in the browser's console that names the setting. In a browser with scripts
   turned off, the story links show as plain text and the Download buttons show greyed, switched off. */
(function(){
  var config=window.PAGE_CONFIG,readable=!!config&&typeof config==='object',marked=document.querySelectorAll('[data-link]'),told={},i,el,name,url,a;
  if(!readable){
    config={};
    if(window.console&&console.warn)console.warn('This page could not read its CONFIG block. Look for a missing quote or comma in the CONFIG block at the top of index.html. See the README.');
  }
  function setting(name){return typeof config[name]==='string'?config[name].trim():'';}
  /* A file that sits on the same website as this page is saved when its button is clicked. A link to another
     website is followed the normal way, since a browser only lets a page save files from its own website. */
  function sameSite(address){
    try{return new URL(address,document.baseURI).origin===window.location.origin;}catch(err){return true;}
  }
  function point(link,address){
    link.setAttribute('href',address);
    if(link.hasAttribute('download')&&!sameSite(address))link.removeAttribute('download');
  }
  for(i=0;i<marked.length;i++){
    el=marked[i];name=el.getAttribute('data-link');url=setting(name);
    if(!url){
      /* An empty final report is the normal state. Any other empty setting is said once in the console. */
      if(readable&&name!=='finalReportPDF'&&!told[name]&&window.console&&console.warn){
        told[name]=true;
        console.warn('The setting '+name+' in the CONFIG block at the top of index.html is empty or missing, so its link is switched off.');
      }
      continue;
    }
    if(el.tagName==='BUTTON'){
      /* The final report: once it has a link, the greyed "Coming soon" button becomes a Download button like the two above it. */
      a=document.createElement('a');
      a.className='dl';a.setAttribute('download','');a.setAttribute('aria-label','Download PDF');a.textContent='Download';
      point(a,url);el.parentNode.replaceChild(a,el);
    }else{point(el,url);}
  }
})();
</script>

<script>
/* PAGE HELPERS: the Copy citation button, the header links on small screens, and the size of the three large figures. */
`

/* ---------------------------------------------------------------- helpers */

/** Counts exact occurrences of a string. */
const times = (html, s) => html.split(s).length - 1

/**
 * Cuts the eight stand-in @font-face lines out of the page and returns them,
 * so they can sit beside the THEME block. The text is taken from the source
 * as it stands; only its position changes.
 */
let fontFaces = null
function cutFontFaces(html, fail) {
  const first = html.indexOf('@font-face{')
  const after = html.indexOf('body{margin:0;')
  if (first === -1 || after === -1 || after < first) fail('the stand-in @font-face lines or the body rule were not found where expected')
  const block = html.slice(first, after)
  const lines = block.split('\n').filter(Boolean)
  if (lines.length !== 8 || !lines.every((l) => l.startsWith('@font-face{') && l.endsWith('}'))) {
    fail(`expected 8 stand-in @font-face lines in a row before the body rule and found ${lines.length} line(s)`)
  }
  if (times(html, '@font-face') !== 8) fail('expected exactly 8 @font-face rules in the page')
  fontFaces = block
  return html.slice(0, first) + html.slice(after)
}

/* ------------------------------------------------------------------ steps */

const DATA_COLOURS = [
  ['#F0452B', '--point-fast'],
  ['#F58B4C', '--point-medium'],
  ['#F3C98B', '--point-slow'],
  ['#DAD7CC', '--point-stable'],
  ['#62AEEA', '--point-gain'],
]

export const SETTINGS_STEPS = [
  {
    name: 'key from CONFIG',
    why:
      'The key lives in the CONFIG block only. The key attribute on the map box goes, and the script reads the ' +
      'key from CONFIG. Spaces pasted around the key are ignored.',
    swaps: [
      { find: ` data-token="${KEY_PLACEHOLDER}"`, put: '', expect: 1 },
      {
        find: "  var token=box.getAttribute('data-token')||'',",
        put:
          '  /* SETTINGS: THE MAP KEY. The key is read from the CONFIG block at the top of this file. A public Mapbox key\n' +
          '     starts with pk. followed by letters, numbers, dots, dashes or underscores. The line below checks only\n' +
          '     that the key has that shape. It cannot tell whether Mapbox will accept the key. */\n' +
          "  var settings=window.PAGE_CONFIG,configOk=!!settings&&typeof settings==='object',token=String((configOk&&settings.mapboxKey)||'').trim(),keyOk=/^pk\\.[A-Za-z0-9._-]+$/.test(token),notice=document.getElementById('map-setup'),",
        expect: 1,
      },
    ],
  },
  {
    name: 'setup notice',
    why:
      'With no key of the right shape the page used to fall back quietly to the still image. It now says so: a notice over ' +
      'the image, a plain console line that names the README step, and dimmed switches. Any other failure ' +
      '(offline, timeout, a key Mapbox turns down) keeps the quiet fallback.',
    swaps: [
      {
        find: '<span class="vh" id="map-status" role="status" aria-live="polite"></span>\n',
        put: '<span class="vh" id="map-status" role="status" aria-live="polite"></span>\n' + NOTICE_MARKUP,
        expect: 1,
      },
      {
        find: '/* Popup for a chosen point, and the ring that marks the point. The script places both. */\n',
        put: NOTICE_STYLES + '\n/* Popup for a chosen point, and the ring that marks the point. The script places both. */\n',
        expect: 1,
      },
      {
        find: String.raw`    if(!/^pk\.[A-Za-z0-9._-]+$/.test(token)){giveUp('no access token');return;}`,
        put: '    if(!keyOk){setupNeeded();return;}',
        expect: 1,
      },
      {
        find: '  function loadScript(src){\n',
        put:
          '  /* The key in CONFIG is missing, is still the placeholder, or is not shaped like a public key: the still image\n' +
          '     stays, the setup notice shows over it, the legend is put out of sight and the switches that need the live\n' +
          '     map are dimmed. Nothing is fetched for the map. If the CONFIG block itself could not be read, the notice\n' +
          '     says that in place of asking for a key. */\n' +
          '  function setupNeeded(){\n' +
          '    var head;\n' +
          '    failed=true;\n' +
          "    box.classList.add('setup');\n" +
          '    if(notice){\n' +
          '      if(!configOk){\n' +
          "        head=document.createElement('strong');head.textContent='Page settings need a fix.';\n" +
          "        notice.textContent='';notice.appendChild(head);\n" +
          "        notice.appendChild(document.createTextNode(' The CONFIG block at the top of index.html could not be read. See README, \"Before you start\".'));\n" +
          '      }\n' +
          '      notice.hidden=false;\n' +
          '    }\n' +
          "    if(configOk&&window.console&&console.info)console.info('Shoreline map: map setup needed. Add your Mapbox key to the CONFIG block at the top of index.html. See README, step 2.');\n" +
          '  }\n' +
          '  function loadScript(src){\n',
        expect: 1,
      },
      {
        find: "  if(window.location.hash==='#map'){start();}\n",
        put:
          '  /* With no key of the right shape there is nothing to wait for, so the setup notice goes up as the page opens. */\n' +
          '  if(!keyOk){start();}\n' +
          "  if(window.location.hash==='#map'){start();}\n",
        expect: 1,
      },
    ],
  },
  {
    name: 'theme: map script',
    why:
      'The map script named its colors itself. It now reads each one from the THEME block at the moment it is ' +
      'needed, so the points, columns, labels, haze and light follow THEME.',
    swaps: [
      {
        find: '  function calm(){return ',
        put:
          '  /* Colors for the map are read from the THEME block at the top of this file, at the moment they are used. */\n' +
          '  function theme(name){return getComputedStyle(root).getPropertyValue(name).trim();}\n' +
          '  function calm(){return ',
        expect: 1,
      },
      {
        find: `COLOURS=[${DATA_COLOURS.map(([hex]) => `'${hex}'`).join(',')}],`,
        put: `COLOURS=[${DATA_COLOURS.map(([, name]) => `'${name}'`).join(',')}],`,
        expect: 1,
      },
      {
        find: '0,COLOURS[0],1,COLOURS[1],2,COLOURS[2],3,COLOURS[3],4,COLOURS[4],COLOURS[3]]',
        put: '0,theme(COLOURS[0]),1,theme(COLOURS[1]),2,theme(COLOURS[2]),3,theme(COLOURS[3]),4,theme(COLOURS[4]),theme(COLOURS[3])]',
        expect: 1,
      },
      // Town names on the pale basemap: ink text, paper halo.
      { find: "'text-color','#121D54'", put: "'text-color',theme('--ink')", expect: 1 },
      { find: "'text-halo-color','#FAFAFA'", put: "'text-halo-color',theme('--paper')", expect: 1 },
      // The underlay and outline of the points, and two of the three haze colors.
      { find: "'#0B1238'", put: "theme('--map-navy')", expect: 4 },
      { find: "'#1a2660'", put: "theme('--map-haze')", expect: 1 },
      // The 3D columns.
      { find: "'#F0452B'", put: "theme('--point-fast')", expect: 3 },
      { find: "'#FF7A5C'", put: "theme('--column-top')", expect: 1 },
      { find: "'#C8644F'", put: "theme('--column-low')", expect: 1 },
      { find: "'#FF3A1C'", put: "theme('--column-high')", expect: 1 },
      { find: "color:'#ffffff'", put: "color:theme('--column-light')", expect: 1 },
    ],
  },
  {
    name: 'theme: legend markup',
    why:
      'The legend drew its swatches and its small column with colors written into the markup. They now use the ' +
      'THEME names. A style is used in place of the fill attribute, which cannot read a named value in every browser.',
    swaps: [
      ...DATA_COLOURS.map(([hex, name]) => ({ find: `style="background:${hex}"`, put: `style="background:var(${name})"`, expect: 2 })),
      { find: 'fill="#F0452B"', put: 'style="fill:var(--point-fast)"', expect: 1 },
      { find: 'fill="#B92F1B"', put: 'style="fill:var(--column-side)"', expect: 1 },
      { find: 'fill="#FF7A5C"', put: 'style="fill:var(--column-top)"', expect: 1 },
      { find: 'fill="#C8644F"', put: 'style="fill:var(--column-low)"', expect: 1 },
      { find: 'fill="#DC553D"', put: 'style="fill:var(--column-mid)"', expect: 1 },
      { find: 'fill="#FF3A1C"', put: 'style="fill:var(--column-high)"', expect: 1 },
    ],
  },
  {
    name: 'theme: styles',
    why:
      'Colors written straight into style rules become THEME names. See-through colors keep their strength and ' +
      'take their red, green and blue from the matching NAME-rgb value, which the browser reads exactly as before.',
    swaps: [
      // The old list of colors and fonts leaves the styles. Its values move to the THEME block, added last.
      {
        find:
          '/* Colour tokens */\n:root{\n' +
          '  --ink:#121D54; --tint:#3DA993; --em:#2C7F6D; --alert:#EB5C31;\n' +
          '  --ink-70:rgba(18,29,84,.7); --ink-22:rgba(18,29,84,.22); --ink-10:rgba(18,29,84,.1);\n' +
          '  --paper:#FAFAFA; /* Page background. */\n',
        put: '/* Page measurements. Colors and fonts are in the THEME block above. */\n:root{\n',
        expect: 1,
      },
      {
        find:
          "  --sans:'Familjen Grotesk','Familjen Fallback',system-ui,sans-serif;\n" +
          "  --display:'Darker Grotesque','Darker Fallback',sans-serif;\n" +
          "  --mono:'IBM Plex Mono','Plex Mono Fallback',ui-monospace,monospace;\n",
        put: '',
        expect: 1,
      },
      {
        find: '/* Fallback faces sized to the web fonts, so text keeps its line breaks when the web fonts arrive. */\n',
        put: '',
        expect: 1,
      },
      { find: '#C8431F', put: 'var(--loss)', expect: 2 },
      { find: '#6FD3BD', put: 'var(--em-light)', expect: 2 },
      { find: '#0B1238', put: 'var(--map-navy)', expect: 9 },
      { find: '#383E5D', put: 'var(--map-hover)', expect: 1 },
      { find: 'rgba(18,29,84,', put: 'rgba(var(--ink-rgb),', expect: 5 },
      { find: 'rgba(250,250,250,', put: 'rgba(var(--paper-rgb),', expect: 10 },
      { find: 'rgba(11,18,56,', put: 'rgba(var(--map-navy-rgb),', expect: 8 },
      { find: 'rgba(56,62,93,', put: 'rgba(var(--map-hover-rgb),', expect: 3 },
    ],
    run: cutFontFaces,
  },
  {
    name: 'links from CONFIG',
    why:
      'The story links, the two download links and the final report button take their addresses from CONFIG. ' +
      'Each is marked with the name of its setting and carries no address of its own, so there is one place to ' +
      'edit each link. A short script, run as the page opens, fills them in.',
    swaps: [
      { find: '<a href="https://nccf.natrx.report/" class="mono brand">', put: '<a data-link="storyPage" class="mono brand">', expect: 1 },
      { find: '<a href="https://nccf.natrx.report/" class="mono story-link">', put: '<a data-link="storyPage" class="mono story-link">', expect: 1 },
      { find: '<a href="https://nccf.natrx.report/">The story behind', put: '<a data-link="storyPage">The story behind', expect: 1 },
      {
        find: '<a href="files/nc_sca_1m_2012-2022_marsh_edge.gpkg" download class="dl" aria-label="Download GeoPackage">',
        put: '<a data-link="downloadGeoPackage" download class="dl" aria-label="Download GeoPackage">',
        expect: 1,
      },
      {
        find: '<a href="files/nc_sca_1m_2012-2022_marsh_edge_geojson.zip" download class="dl" aria-label="Download GeoJSON, zipped">',
        put: '<a data-link="downloadGeoJSON" download class="dl" aria-label="Download GeoJSON, zipped">',
        expect: 1,
      },
      {
        find: '<button type="button" class="dl dl-soon" disabled><span>Coming soon</span></button>',
        put: '<button type="button" data-link="finalReportPDF" class="dl dl-soon" disabled><span>Coming soon</span></button>',
        expect: 1,
      },
      { find: '</footer>\n\n<script>\n', put: '</footer>\n\n' + LINKS_SCRIPT, expect: 1 },
      {
        find: '/* Citation, funding, contact, related */\n',
        put:
          '/* A Download button that has no address. Its address comes from CONFIG. Where CONFIG gives none, or cannot be\n' +
          '   read, or scripts are turned off, the button shows as switched off, in the look of the "Coming soon" button. */\n' +
          'a.dl:not([href]),a.dl:not([href]):hover{background:transparent;box-shadow:inset 0 0 0 1.5px var(--ink-22);color:var(--ink-70);cursor:default}\n' +
          '\n/* Citation, funding, contact, related */\n',
        expect: 1,
      },
    ],
  },
  {
    name: 'plain comments',
    why: 'A short note at the start of each part of the file, for someone who has never seen this page.',
    swaps: [
      {
        find: '<head>\n',
        put: '<head>\n<!-- HEAD: the page title, then the two blocks you may want to change, CONFIG (settings) and THEME (colors and fonts), then the styles. -->\n',
        expect: 1,
      },
      {
        find: '<header class="hdr">\n',
        put:
          '<!-- HEADER: the bar that stays at the top of the window. The "NCCF × NATRX" mark on the left and "Read the story" on the right go to the story page set in CONFIG. The links between them jump to parts of this page. -->\n' +
          '<header class="hdr">\n',
        expect: 1,
      },
      {
        find: '<section class="wrap two title">\n',
        put:
          '<!-- TITLE: the main heading, the introduction, two buttons and the partner logos. To swap a logo, replace its file in the images folder with a file of the same name. -->\n' +
          '<section class="wrap two title">\n',
        expect: 1,
      },
      {
        find: '<section class="wrap stats-sec">\n',
        put: '<!-- KEY FIGURES: the three large numbers and their captions. -->\n<section class="wrap stats-sec">\n',
        expect: 1,
      },
      {
        find: '<section id="map" aria-label="Shoreline change map">\n',
        put:
          '<!-- MAP: the map area with its buttons and its legend. The map itself is drawn by the script at the end of this file, and needs the Mapbox key set in CONFIG. The legend colors come from THEME. -->\n' +
          '<section id="map" aria-label="Shoreline change map">\n',
        expect: 1,
      },
      {
        find: '<section id="about" ',
        put: '<!-- ABOUT THE DATA: what was measured, and the table of fields in the file. -->\n<section id="about" ',
        expect: 1,
      },
      {
        find: '<section id="use" ',
        put: '<!-- HOW TO USE THIS DATA: the dark panel of guidance. -->\n<section id="use" ',
        expect: 1,
      },
      {
        find: '<section id="downloads" ',
        put:
          '<!-- DOWNLOADS: one row for each file. The three buttons take their links from CONFIG at the top of this file. The file sizes and the license line are plain text in this part: replace [FILE SIZE] and [LICENSE, SET BY NCCF] here by hand. -->\n' +
          '<section id="downloads" ',
        expect: 1,
      },
      {
        find: '<section id="cite" ',
        put:
          '<!-- CITATION, FUNDING, CONTACT AND RELATED LINKS: the names, email addresses and the two outside links are plain text in this part. The link to the story comes from CONFIG. -->\n' +
          '<section id="cite" ',
        expect: 1,
      },
      {
        find: '<footer class="ftr">\n',
        put: '<!-- FOOTER: the dark bar at the bottom of the page. -->\n<footer class="ftr">\n',
        expect: 1,
      },
      {
        find: '/* Map: the Full screen button, keyboard focus under the sticky header, and the live map. */\n',
        put:
          '/* THE MAP. Everything from here to the end of the file runs the map. Its parts, in order: full screen, the\n' +
          '   legend, map start-up, settings (the map key), map layers, controls, the popup, and map start-up timing.\n' +
          '   The map key is set in CONFIG and the map colors in THEME, both at the top of this file. */\n' +
          '/* Map: the Full screen button, keyboard focus under the sticky header, and the live map. */\n',
        expect: 1,
      },
      {
        find: '  /* Everything on the page that is not the map: siblings of the map box and of each of its ancestors. */\n',
        put:
          '  /* FULL SCREEN: the Full screen button opens the map over the whole window and closes it again. */\n' +
          '  /* Everything on the page that is not the map: siblings of the map box and of each of its ancestors. */\n',
        expect: 1,
      },
      {
        find: '  /* Live map. Nothing is loaded for it until the page has painted;',
        put:
          '  /* MAP START-UP: the names the map uses, then fetching the map software and the points and swapping the\n' +
          '     still image for the live map. If anything it needs is missing, the still image stays. */\n' +
          '  /* Live map. Nothing is loaded for it until the page has painted;',
        expect: 1,
      },
      {
        find: '  /* Each basemap is quietened after it loads:',
        put:
          '  /* MAP LAYERS: what is drawn on the map. The background map, the shoreline points and the 3D columns.\n' +
          '     The points and the columns take their colors from THEME. The background map keeps the colors Mapbox gives it. */\n' +
          '  /* Each basemap is quietened after it loads:',
        expect: 1,
      },
      {
        find: '  /* Controls. Each one acts once the map is ready. */\n',
        put:
          '  /* CONTROLS: what the map buttons do. Satellite and Street, 2D and 3D, the zoom buttons and Zoom back to 3D. */\n' +
          '  /* Controls. Each one acts once the map is ready. */\n',
        expect: 1,
      },
      {
        find: '  /* Popup. A click or tap picks the nearest point within 14px.',
        put:
          '  /* POPUP: the small card of numbers that opens when a point on the map is clicked. */\n' +
          '  /* Popup. A click or tap picks the nearest point within 14px.',
        expect: 1,
      },
      {
        find: '  /* Starting. The map starts ahead of the visitor,',
        put:
          '  /* MAP START-UP, TIMING: when the map begins to load. */\n' +
          '  /* Starting. The map starts ahead of the visitor,',
        expect: 1,
      },
    ],
  },
  {
    name: 'CONFIG and THEME blocks',
    why:
      'Added last, so no earlier step can touch them. CONFIG goes first in the head after the title. THEME ' +
      'follows, wrapped around the web font lines, with the stand-in fonts beside it. The page styles come after.',
    swaps: [
      {
        find: '</title>\n<link rel="preconnect" href="https://fonts.googleapis.com">\n',
        put: `</title>\n${CONFIG_BLOCK}\n\n${THEME_HEAD}\n<link rel="preconnect" href="https://fonts.googleapis.com">\n`,
        expect: 1,
      },
    ],
    run(html, fail) {
      const find = '&display=swap" rel="stylesheet">\n<style>\n'
      if (times(html, find) !== 1) fail(`expected 1 match of ${JSON.stringify(find)} and found ${times(html, find)}`)
      if (!fontFaces) fail('the stand-in @font-face lines were not cut before the THEME block was built')
      const put =
        '&display=swap" rel="stylesheet">\n' + THEME_VALUES + fontFaces + THEME_END + '\n\n' +
        '<!-- STYLES: how the page is laid out and drawn. To restyle the page you should not need to change anything here: the colors and fonts are in THEME, above. -->\n' +
        '<style>\n'
      return html.split(find).join(put)
    },
  },
]

/* ----------------------------------------------------------------- checks */

/** CSS color names that could be written in place of a THEME name. Kept short of words the page uses as copy. */
const NAMED_COLOURS = (
  'aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood ' +
  'cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray ' +
  'darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen ' +
  'darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue ' +
  'firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew ' +
  'hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan ' +
  'lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray ' +
  'lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue ' +
  'mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred ' +
  'midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid ' +
  'palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple ' +
  'rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue ' +
  'slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white ' +
  'whitesmoke yellow yellowgreen'
).split(' ')

/**
 * Splits the finished page into the parts the checks look at. `rest` is the
 * page with the CONFIG and THEME blocks taken out.
 */
export function parts(html) {
  const between = (a, b) => {
    const i = html.indexOf(a)
    const j = html.indexOf(b, i)
    return i === -1 || j === -1 ? null : { start: i, end: j + b.length, text: html.slice(i, j + b.length) }
  }
  const config = between('<script>\n/* ' + RULE + '\n   CONFIG: the settings for this page', '<!-- END OF CONFIG -->')
  const theme = between('<!-- ' + RULE + '\n     THEME: colors and fonts', '<!-- END OF THEME -->')
  if (!config || !theme || theme.start < config.end) return { config, theme, rest: null }
  const rest = html.slice(0, config.start) + html.slice(config.end, theme.start) + html.slice(theme.end)
  // Styles, scripts and markup of the rest, with comments removed so that words in notes are not read as code.
  const styles = (rest.match(/<style>[\s\S]*?<\/style>/g) || []).join('\n').replace(/\/\*[\s\S]*?\*\//g, '')
  const scripts = (rest.match(/<script>[\s\S]*?<\/script>/g) || []).join('\n').replace(/\/\*[\s\S]*?\*\//g, '')
  const markup = rest.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<script>[\s\S]*?<\/script>/g, '').replace(/<!--[\s\S]*?-->/g, '')
  return { config, theme, rest, styles, scripts, markup }
}

/**
 * Every color and font written outside the THEME block, as a list of findings.
 * An empty list means THEME is the only place they are set. The test scripts
 * use this too.
 */
export function strayColoursAndFonts(html) {
  const found = []
  const p = parts(html)
  if (!p.rest) return ['the CONFIG or THEME block could not be found']

  // Hex colors anywhere outside THEME. The one allowed use is #000 as the solid part of a fade mask.
  const withoutMask = p.rest.replace(/(?:-webkit-)?mask-image:linear-gradient\([^;}]*\)/g, (m) => m.replace(/#000\b/g, ''))
  for (const m of withoutMask.match(/#(?:[0-9A-Fa-f]{8}|[0-9A-Fa-f]{6}|[0-9A-Fa-f]{3,4})(?![\w-])/g) || []) found.push(`hex color ${m}`)
  // Color functions written with numbers. rgba(var(--name-rgb),.5) is the allowed form.
  for (const m of p.rest.match(/\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\(\s*[\d.+-][^)]*\)/g) || []) found.push(`color function ${m}`)
  if (/color-mix\(/.test(p.rest)) found.push('color-mix()')

  // Named colors as values in style rules, in style and SVG paint attributes, and as whole strings in the script.
  const names = NAMED_COLOURS.join('|')
  const inValue = new RegExp(`:[^;{}]*(?<![\\w-])(${names})(?![\\w-(])`, 'gi')
  for (const m of p.styles.match(inValue) || []) found.push(`named color in a style rule: ${m.trim()}`)
  const attrs = p.markup.match(/\b(?:style|fill|stroke|color|bgcolor|stop-color|flood-color)="[^"]*"/g) || []
  for (const a of attrs) {
    if (new RegExp(`(?<![\\w-])(${names})(?![\\w-(])`, 'i').test(a.replace(/^[a-z-]+=/, ''))) found.push(`named color in markup: ${a}`)
  }
  for (const m of p.scripts.match(new RegExp(`(['"])(${names})\\1`, 'gi')) || []) found.push(`named color in the script: ${m}`)

  // Font families: a font-family or font value that is not a THEME name or inherit, and any @font-face.
  for (const m of p.styles.match(/font-family:[^;}]*/g) || []) {
    if (!/^font-family:(var\(--(sans|display|mono)\)|inherit)(!important)?$/.test(m.trim())) found.push(`font family in a style rule: ${m}`)
  }
  for (const m of p.styles.match(/(?<![\w-])font:[^;}]*/g) || []) {
    if (!/var\(--(sans|display|mono)\)$/.test(m.trim())) found.push(`font shorthand without a THEME font: ${m}`)
  }
  if (/@font-face/.test(p.rest)) found.push('@font-face outside the THEME block')
  if (/font-family|fontFamily|\.font\s*=/.test(p.scripts)) found.push('a font is set in the script')
  if (/font-family/.test(p.markup)) found.push('a font is set in the markup')
  return found
}

/** Checks on the finished page for this pass. Adds a line to `problems` for each thing that is off. */
export function checkSettings(html, problems) {
  const p = parts(html)
  if (!p.config) problems.push('the CONFIG block was not found')
  if (!p.theme) problems.push('the THEME block was not found')
  if (!p.rest) return

  // CONFIG: the five settings, one per line, in order, each under a comment, and first in the head after the title.
  const shape = new RegExp(
    "window\\.PAGE_CONFIG = \\{\\n" +
      "  // [^\\n]+\\n  mapboxKey: '" + KEY_PLACEHOLDER + "',\\n" +
      "  // [^\\n]+\\n  downloadGeoPackage: '[^'\\n]+',\\n" +
      "  // [^\\n]+\\n  downloadGeoJSON: '[^'\\n]+',\\n" +
      "  // [^\\n]+\\n  finalReportPDF: '',\\n" +
      "  // [^\\n]+\\n  storyPage: '[^'\\n]+'\\n" +
      '\\};\\n',
  )
  if (!shape.test(p.config.text)) problems.push('the CONFIG block does not have its five settings in the agreed shape')
  if (!/<\/title>\n<script>\n\/\* =+\n   CONFIG: the settings for this page\n/.test(html)) problems.push('the CONFIG block is not the first thing after the title')
  if (times(html, 'window.PAGE_CONFIG = {') !== 1) problems.push('PAGE_CONFIG should be set exactly once')
  if (times(p.rest, 'natrx.report') !== 0 || times(p.config.text, "storyPage: 'https://nccf.natrx.report/'") !== 1) {
    problems.push('natrx.report should appear only as the storyPage value in CONFIG')
  }
  if (p.rest.includes('data-token')) problems.push('the old key attribute is still present')
  if (times(html, NOTICE_TEXT.slice('Map setup needed. '.length)) !== 1) problems.push('the setup notice text should appear exactly once')
  // Every marked link names a setting that exists, and no CONFIG link is also written into the markup.
  for (const m of p.markup.match(/data-link="[^"]*"/g) || []) {
    if (!/^data-link="(downloadGeoPackage|downloadGeoJSON|finalReportPDF|storyPage)"$/.test(m)) problems.push(`unknown link setting: ${m}`)
  }
  if (times(p.markup, 'data-link="') !== 6) problems.push(`expected 6 links marked for CONFIG and found ${times(p.markup, 'data-link="')}`)
  if (/href="files\//.test(p.markup)) problems.push('a download address is written into the markup as well as CONFIG')

  // THEME: each name defined once, in the block, and used somewhere outside its own definition.
  const defined = [...p.theme.text.matchAll(/^\s*(--[a-z0-9-]+):/gm)].map((m) => m[1])
  for (const name of THEME_NAMES) {
    const n = defined.filter((d) => d === name).length
    if (n !== 1) problems.push(`THEME should define ${name} once and defines it ${n} time(s)`)
    const uses = times(html, `var(${name})`) + times(html, `var(${name},`) + times(html, `theme('${name}')`) + times(html, `'${name}'`)
    if (!uses) problems.push(`THEME value ${name} is never used`)
  }
  for (const d of defined) if (!THEME_NAMES.includes(d)) problems.push(`THEME defines ${d}, which is not in THEME_NAMES`)
  for (const name of THEME_NAMES) {
    if (new RegExp(`(?<![\\w-])${name}:`).test(p.rest)) problems.push(`${name} is also defined outside the THEME block`)
  }
  // Each NAME-rgb line holds the same color as NAME.
  const value = (name) => (p.theme.text.match(new RegExp(`^\\s*${name}:([^;]+);`, 'm')) || [])[1]
  for (const name of THEME_NAMES.filter((n) => n.endsWith('-rgb'))) {
    const hex = value(name.slice(0, -4)) || ''
    const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(',')
    if (!/^#[0-9A-Fa-f]{6}$/.test(hex) || value(name) !== rgb) problems.push(`${name} (${value(name)}) does not match ${name.slice(0, -4)} (${hex})`)
  }
  // Every name the page reads is one that exists.
  const known = new Set([
    ...THEME_NAMES,
    ...[...p.rest.matchAll(/(?<![\w-])(--[a-z0-9-]+):/g)].map((m) => m[1]),
    ...[...p.rest.matchAll(/setProperty\('(--[a-z0-9-]+)'/g)].map((m) => m[1]),
  ])
  for (const m of html.matchAll(/var\((--[a-z0-9-]+)/g)) if (!known.has(m[1])) problems.push(`the page reads ${m[1]}, which nothing defines`)
  for (const m of html.matchAll(/theme\('(--[a-z0-9-]+)'\)/g)) if (!THEME_NAMES.includes(m[1])) problems.push(`the script reads ${m[1]}, which THEME does not define`)

  for (const f of strayColoursAndFonts(html)) problems.push(`outside THEME: ${f}`)

  // House style: no long dashes anywhere in the page.
  if (/[\u2013\u2014]/.test(html)) problems.push('the page contains an en dash or an em dash')
}
