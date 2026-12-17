# Text-Only YouTube

A userscript that turns YouTube into a plain list of titles. Thumbnails,
channel pictures, banners and Shorts are hidden everywhere except the video
you're watching, and the home, subscriptions and channel pages show one video
per row. It works on YouTube's phone site, m.youtube.com, too.

## Install

1. Install [Violentmonkey](https://violentmonkey.github.io/).
2. Open
   [text-only-youtube.user.js](https://raw.githubusercontent.com/JohnVonDrashek/youtube-text-only/main/text-only-youtube.user.js)
   and click **Install** on the page Violentmonkey shows.

Share that same link to give someone else the script. Violentmonkey checks it
for updates, so raise `@version` whenever you push a change and installed
copies pick it up.

### On an Android phone

Install Firefox, add [Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)
from Firefox's add-ons, then open the same link in Firefox and tap
**Install**. Leave Desktop site off, so YouTube serves its phone site.

### Editing

To keep editing the file in this folder, turn on **Allow access to file URLs**
for Violentmonkey in `chrome://extensions`, drag the file into a Chrome tab
and tick the option to track the local file on the install page. Violentmonkey
reinstalls it each time you save, as long as that tab stays open. Refresh the
YouTube tab to see the change.

## Switches

Click the sliders button in YouTube's top bar, to the left of YouTube's own
buttons. **Settings** in Violentmonkey's menu opens the same panel. It shows
in the top-right corner of the page; click anywhere else or press Escape to
close it.

| Switch | Default | What it hides |
| --- | --- | --- |
| Text only | on | Thumbnails, profile pictures, channel banners, hover previews, end-of-video walls and cards, the channel watermark, the picture in YouTube's Premium promos |
| Blurred thumbnails | off | Every video thumbnail until you hover one, or on a phone, tap it (tap again to open the video). They come back blurred, and with One per row on they sit small beside each title, so rows stay about as tall as text-only ones |
| One per row | on | The multi-column grid on home, subscriptions and channel pages |
| Small player | on | The full-size video on desktop: it starts 360px wide, and theater mode (the button behind ‹ on the small player, or the T key) shows it big. Every video opens out of theater mode |
| No Shorts | on | Shorts shelves, the sidebar entry, search filter and channel tab, and the Shorts tab in the phone site's bottom bar; Shorts links open in the normal player |
| No games | on | YouTube Playables: the games shelf in the home feed, game cards in any feed or shelf, and the Playables entry in the sidebar |
| No posts | on | Text, picture and poll updates from channels in the home and subscription feeds. A channel's own Posts tab still shows them |
| No polls | on | Poll and quiz posts, for when No posts is off |
| No home feed | off | Everything on the home page below the filter chips |
| No suggestions | off | Suggested videos beside and under the player |
| No comments | off | The comments section |

## Not interested

Every video that has **Not interested** in its ⋮ menu gets a ⊘ button right
next to that menu. One click does the same thing as the menu entry, and
YouTube still shows its Undo.

This only works in Firefox. On desktop the button finds the menu entry by
reading YouTube's page data, which Chrome doesn't let userscripts see. The
phone site keeps no data on its video rows, so there the button opens the
menu out of sight and picks the entry by its crossed-out circle icon. It
shows on the phone site's home feed.

## Genres

On home, subscriptions and channel video pages, a round tags button in the
bottom-right corner sends the titles and channel names on screen to
[JEV](https://docs.typesafe.ai/), TypeSafe's decision model, with one Choice
question per video: which of the genres in `GENRES` does it belong to?
Each video then gets that genre's [Lucide](https://lucide.dev) icon where the
channel picture was, on a disc in that genre's own color (gold for Faith, red
for Film & TV, cyan for Tech and so on). Hover for the name; a ring instead of
a disc means JEV was unsure.
Click a video's genre icon to show only that genre, and click it again, or
the corner button, to show everything.

Nothing is sent until you click. Every page starts plain, and videos that
load as you scroll wait for another click (the button shows how many). Once
everything on screen is sorted, clicking the button takes the icons away.

Setup: sign in at [console.typesafe.ai](https://console.typesafe.ai), create
an API key, and paste it into the key field in the settings panel. Clicking
the corner button before you've added a key opens the panel for you.

To change the genres, edit `GENRES` near the top of the script: each has an
id, a disc color, a label, a Lucide icon name (PascalCase, as in
`lucide.icons`) and an `about` line that JEV reads when choosing. JEV reads
literally, so say plainly what belongs in each. Changing the list starts the
cache over. JEV allows up to 255 options.

JEV costs $0.042 per million input tokens and nothing for output; sorting a
page of 30 videos into 20 genres is roughly 12,000 tokens, about a twentieth
of a cent. Answers are cached per video, so a click only sends videos JEV
hasn't sorted yet. The key stays in Violentmonkey's storage for this script,
and the requests go out through Violentmonkey's `GM_xmlhttpRequest`, so
YouTube's own scripts can't read it. JEV is trained mainly on English, so
titles in other languages get less accurate answers.

## When something comes back

YouTube renames page elements a few times a year. When a thumbnail or a
Shorts shelf reappears, right-click it, choose **Inspect**, find the element's
tag name and add it to the matching group in the script's stylesheet.

The script's sections, in order:

- **Switches** lists the switches and their defaults.
- **Genres** is the genre list.
- **Stylesheet** holds every hiding rule, grouped by switch. Rules for the
  phone site sit in the same groups, since it's built from `ytm-` elements
  where desktop uses `ytd-`.
- **Page fixes** turns the switches into attributes on `<html>`, marks the
  phone site and its home page, redirects `/shorts/` links,
  keeps theater mode from being the default, loads blurred thumbnails
  YouTube skipped, keeps hover previews from starting behind them and tags
  Shorts entries that only text can identify.
- **Genre sorting** adds the genre button and icons.
- **Asking JEV** makes the JEV requests.
- **Settings panel** is the panel that Violentmonkey's menu opens.

Lucide (1.52.0, ISC license) comes in through `@require` from jsDelivr.
Violentmonkey downloads it once at install, not on every page load.
