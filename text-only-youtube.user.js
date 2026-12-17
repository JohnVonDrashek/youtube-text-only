// ==UserScript==
// @name         Text-Only YouTube
// @namespace    youtube-text-only
// @version      0.9.0
// @description  YouTube as a plain text list: no thumbnails, no profile pictures, no Shorts.
// @downloadURL  https://raw.githubusercontent.com/JohnVonDrashek/youtube-text-only/main/text-only-youtube.user.js
// @updateURL    https://raw.githubusercontent.com/JohnVonDrashek/youtube-text-only/main/text-only-youtube.user.js
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFiUlEQVR4nNWaS2xUVRzGf/9zb2emnTY8iqUYKEqRR4TUqjUIQtyxMzEkJSG4KktCMEYSNKZ1QwOJcYEFFg0uYANscOmKjQbBqpAArQa0YAbUtFXoYzpz7z3HxbnTl/OinRnql9zFzLlz7ved//PcM5ADBuQKuLnGK4Ur4HaCyjWeleBFcAQCwL8BcaBVYLMHjWXiOQVlryEH+lPw0+vwOMOp3XKaBclGvh2Cb6EhDocE3nOgKZrt5jLBAJ69Hhm4MAqf74QH2UTInB86AsE1eLcGvojB8xNAGrSArhD/DBdVBSoOTMLfSfjgDfhyrgiZ8QNHIPgeDtbCybQl7mO/r9Tiz4KxxghccOPAY/i0DbrMtIvb4Mj4/HV4pxZOJiEIV919VuQBBETA9UGPgr8MOr+DDoHgIjgA0gmqC0w/LE/CgAv1aTCSJ/KfEbRrLZIGXm6BQUDU26AEzBi8vwRWpCFYhOQBlAcmDtU+fCxWjAjA1xBfDncjsNKzA4tRAAaMA2iYcGHdK/CXAqiH1hpoTC9i8mBjIgBdB/E0vAUhWQNbItbvK5oq5wOxVjAKtkJYiQWeK5htpMLJyJjcQyAGGqCYXkcpO1meCcsCCZOozu8UBQVorRHAqa6unAgRgmQSYwxKJO9zcwtQCq011Zs3s/b0aaLr1k1NXlaEZL2HD3lw6BBj16/jKIXJYYm8FhCleKG3l9rt20tPtAAia9bw4rlz3G5pwaRSduGyWCK7gND3VCRCtLkZ43kQBDYeKgFjQCkiTU24NTV4k5NIDstnF2AM4jj46TRDZ86wqrMTqqrKSTkrhnp7SY+MzM+FTBDgiJDo6mLixg1iGzfagQrFQPr+fUYuXECJYOYVxOFkIsLw5ctUOInazFfEfUXted1oNKcPlgvGGEw6XTB1FxZgDH4q9T+0QLjixhhW7N1LbNOm8OvyWiLj7+nBQYbPn5+uxDkskVOAKIUfBDQdO0bj0aOlZ1oEanfu5LcDB2wWeioBIpggwI1EqO/osL6odWXrgAjL9+8nceQI3siItXzRhSwsJIHvkxoYoGrXrnJTzopUfz/++Hhet80fxFoz2NFBU08P0ebm6Q6xnAg7Xy+R4MHhw+hUCqVUzq40twCtUUDy7l1+3r0bx63gW0YRtOdNbw/ztNQFWanQ743vl4hdcRAR6zoL3Q8IYLQuSR0QbHbL1xpMochNVH4BIgRa40QiRBoaMGFr8bTIEPYSCYLQNUuFvHUg0Jq6HTt44exZIqtXzz+IQzdI3r7Nr/v2MXnvnt1pFXCPYpC7Gw1b6rWnThHbsGHBDzLGEG9rY83x4/yyZ491pQXPmm9DYwxKKZz6etDaBvECCpnxfSQWw21osJ/nPdNsZGeU2dB4Hn90d4NSSCSCuO68LxWLoScnedTdDZTujXHBDc2fPT2MX7tGbP36BQdx8uZNJgYGcMJWpRTICMjOKnSjsb4+Rvv6FvwwgbxV9SnnEggFaBg2udxSa5RSSAkaOaN1qcgbDcMQClBwx7Ov61RWU2idc1NdaRgQbVf/FoRB7MMP4zBcZQcWB9PsMArUE0hVwTcA6gq42+CJgnNxa4XFLCCosxwvt0LCgCPGWsH8CKsUDAjEPWCxndKEhxvaBeNDSyv0XwKlBPQlUK/BQx8Oxm250rp0tWbBMPbswl8KzgR89CrcuQSq3R6HTd2UOWbtWgqdo0CwSI5ZBZxlICPQ0wYHZx6zThUygSAc6OqDRBQ+q4W6MSskkApbxIAocGrBTUH6H/ikDU7M+BtEhvdsZE7Cr8JLcfhQQ3s1LHGonIJMKkzCuMBXE3BiG9wM07yee+9/MPM4/xY0evCmwJYAVuoyu5Njg3VI4I7A1a3w+1xORcGAMsW9HCsrLoJj8mTEfwEzCDEAGj90CQAAAABJRU5ErkJggg==
// @run-at       document-start
// @inject-into  content
// @require      https://cdn.jsdelivr.net/npm/lucide@1.52.0/dist/umd/lucide.min.js
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      api.typesafe.ai
// ==/UserScript==

// Runs at document-start on youtube.com and its phone site, m.youtube.com,
// in the userscript manager's sandbox rather than the page's. Sections, in order: the switches, the genres, the
// stylesheet, the page fixes, the Not interested button, genre sorting, the
// call to JEV and the settings panel. Lucide (https://lucide.dev, ISC
// license) comes in through @require.

// ---------- Switches ----------
// Each setting turns on an attribute on <html>, and the stylesheet keys off
// it. They're saved together under "settings" in the manager's storage for
// this script.

const SETTINGS = [
  { key: 'text', attr: 'ytt-text', on: true, label: 'Text only' },
  { key: 'blur', attr: 'ytt-blur', on: false, label: 'Blurred thumbnails' },
  { key: 'list', attr: 'ytt-list', on: true, label: 'One per row' },
  { key: 'player', attr: 'ytt-small-player', on: true, label: 'Small player' },
  { key: 'shorts', attr: 'ytt-shorts', on: true, label: 'No Shorts' },
  { key: 'games', attr: 'ytt-games', on: true, label: 'No games' },
  { key: 'posts', attr: 'ytt-posts', on: true, label: 'No posts' },
  { key: 'polls', attr: 'ytt-polls', on: true, label: 'No polls' },
  { key: 'home', attr: 'ytt-home', on: false, label: 'No home feed' },
  { key: 'related', attr: 'ytt-related', on: false, label: 'No suggestions' },
  { key: 'comments', attr: 'ytt-comments', on: false, label: 'No comments' },
];

const DEFAULTS = Object.fromEntries(SETTINGS.map(s => [s.key, s.on]));

// m.youtube.com, YouTube's phone site, is built from different parts.
const MOBILE = location.hostname === 'm.youtube.com';

// The picture link in the phone site's compact rows. Channel rows use the
// same link for the channel's picture, so only links to a video or playlist
// count.
const COMPACT_VIDEO = '.YtmCompactMediaItemImage:is([href*="/watch"], [href*="list="])';

// Every kind of video and playlist picture, on either site. Text only hides
// them and Blurred thumbnails brings them back blurred, wherever they are.
// Some sit inside others, like the picture inside a card's picture link.
const VIDEO_PICTURES = ':is(' + [
  'ytd-thumbnail',
  'ytd-playlist-thumbnail',
  'ytd-playlist-video-thumbnail-renderer',
  'ytd-playlist-panel-video-renderer #thumbnail-container',
  'yt-thumbnail-view-model',
  'yt-collection-thumbnail-view-model',
  '.ytLockupViewModelContentImage',
  '[class*="lockup-view-model__content-image"]',
  // The cover at the top of a playlist page.
  'yt-content-preview-image-view-model',
  // m.youtube.com
  'ytm-media-item .media-item-thumbnail-container',
  'ytm-thumbnail-cover',
  COMPACT_VIDEO,
].join(', ') + ')';

// Feed cards that YouTube draws as tiles, picture on top: the feed's own
// items and the videos in the "most popular this week" shelf.
const FEED_CARD = ':is(ytd-rich-item-renderer, ytm-rich-item-renderer, ytd-brand-video-shelf-renderer) .ytLockupViewModelHost';

// Video cards that sit as rows with the picture on the left: feed cards once
// One per row is on, and the cards in search, history, playlists and beside
// a video, which are rows already.
const ROW_CARD = `:is(${FEED_CARD}, .ytLockupViewModelHorizontal)`;

// ---------- Genres ----------
// The genres JEV picks from, one per video, with the Lucide icon shown for
// each. `about` is what JEV reads when choosing, and it reads literally, so
// each one says plainly what belongs there. JEV allows up to 255 options.
//
// `color` is the disc behind each icon (the icon is drawn in white or
// near-black, whichever reads better on it). The 20 colors started from an
// obvious color for each genre and were nudged apart until every pair differs
// by at least 13.7 in OKLab (x100), near the 15 where two colors read as
// clearly different. Twenty is past what red-green color blindness can tell
// apart, so the icon shape still carries the genre too.
const GENRES = [
  { id: 'faith', color: '#ffd339', label: 'Faith', icon: 'Church', about: 'Religion and spiritual life: theology, prayer, liturgy, saints, scripture, church teaching, apologetics.' },
  { id: 'history', color: '#645000', label: 'History', icon: 'Landmark', about: 'Past events, eras, empires, wars and historical figures, including archaeology.' },
  { id: 'music', color: '#c63fb1', label: 'Music', icon: 'Music', about: 'Songs, albums, covers, mixes, chant, live performances and music playlists.' },
  { id: 'gaming', color: '#7458de', label: 'Gaming', icon: 'Gamepad2', about: 'Video games: playthroughs, reviews, speedruns, game lore and gaming news.' },
  { id: 'tech', color: '#3dd0fe', label: 'Tech & AI', icon: 'Cpu', about: 'Computers, software, programming, gadgets, the internet and artificial intelligence.' },
  { id: 'science', color: '#24b6a1', label: 'Science', icon: 'FlaskConical', about: 'Physics, chemistry, biology, space, medicine, math and how nature works.' },
  { id: 'language', color: '#4c99fb', label: 'Languages', icon: 'Languages', about: 'Learning languages, linguistics, alphabets, words and how languages work.' },
  { id: 'ideas', color: '#caa1fd', label: 'Ideas', icon: 'Brain', about: 'Philosophy, ethics, arguments, debates, psychology and big ideas.' },
  { id: 'news', color: '#0050a2', label: 'News & politics', icon: 'Newspaper', about: 'Current events, politics, government, law and social issues.' },
  { id: 'howto', color: '#f27700', label: 'How-to', icon: 'Wrench', about: 'Practical tutorials: fixing, making, building, DIY and life skills.' },
  { id: 'comedy', color: '#fdc9c4', label: 'Comedy', icon: 'Laugh', about: 'Jokes, memes, sketches, parody, pranks and funny compilations.' },
  { id: 'film', color: '#d33b36', label: 'Film & TV', icon: 'Clapperboard', about: 'Movies, TV shows, anime and cartoons, trailers, scenes and reviews of them.' },
  { id: 'books', color: '#843868', label: 'Books', icon: 'BookOpen', about: 'Books, literature, poetry, authors and reading.' },
  { id: 'art', color: '#f573a0', label: 'Art & design', icon: 'Palette', about: 'Drawing, painting, animation craft, architecture, design and crafts.' },
  { id: 'sports', color: '#86df53', label: 'Sports & fitness', icon: 'Dumbbell', about: 'Sports, athletes, exercise, workouts and outdoor activities.' },
  { id: 'food', color: '#c5af7a', label: 'Food', icon: 'ChefHat', about: 'Cooking, recipes, restaurants, food reviews and drinks.' },
  { id: 'travel', color: '#66a70c', label: 'Travel & places', icon: 'Map', about: 'Travel, cities, countries, geography and maps.' },
  { id: 'money', color: '#348144', label: 'Business & money', icon: 'Briefcase', about: 'Business, companies, careers, investing, economics and personal finance.' },
  { id: 'life', color: '#44f7d4', label: 'Vlogs & life', icon: 'UserRound', about: "Someone's daily life, personal stories, vlogs, family and relationships." },
  { id: 'other', color: '#8a8a8a', label: 'Other', icon: 'CircleHelp', about: 'Fits none of the other genres.' },
];

// Cached answers belong to one version of this list.
const GENRES_VERSION = GENRES.map(g => g.id + ':' + g.about).join('|');

// ---------- Stylesheet ----------

GM_addStyle(`
/* Every rule is gated on an attribute that apply() sets on <html>,
   so the settings panel can turn each group on and off. */

/* ---------- Text only: thumbnails ---------- */

/* Blurred thumbnails brings these back. */
html[ytt-text]:not([ytt-blur]) ${VIDEO_PICTURES} {
  display: none !important;
}

html[ytt-text] ytd-video-preview,
html[ytt-text] #video-preview,
html[ytt-text] ytd-backstage-image-renderer,
html[ytt-text] ytd-post-multi-image-renderer,
html[ytt-text] ytd-hero-playlist-thumbnail-renderer,
/* The glow behind a playlist page's header, and the small frames beside
   "key moments" in search results. */
html[ytt-text] cinematic-container-view-model,
html[ytt-text] .ytExpandableMetadataHeaderViewModelCollapsedImage,
/* Inside the player: the wall of videos at the end, the creator's end cards,
   the fullscreen "more videos" grid, the up-next picture, the channel
   watermark and product photos. */
html[ytt-text] .html5-endscreen,
html[ytt-text] .ytp-ce-element,
html[ytt-text] .ytp-ce-shadow,
html[ytt-text] .ytp-fullscreen-grid,
html[ytt-text] .ytp-pause-overlay,
html[ytt-text] .ytp-autonav-endscreen-upnext-thumbnail,
html[ytt-text] .branding-img-container,
html[ytt-text] .iv-branding,
html[ytt-text] .ytp-suggested-action-product-thumbnail,
/* The animated picture in YouTube's own promos in the feed, like the
   Premium family plan. The promo's text stays: hiding the whole thing is
   what the old No ads switch did, and that set off the adblock warning. */
html[ytt-text] ytd-statement-banner-renderer :is(#background-content, .showcase-image),
/* m.youtube.com: pictures in posts and poll choices. */
html[ytt-text] ytm-backstage-image-renderer,
html[ytt-text] ytm-post-multi-image-renderer,
html[ytt-text] .ytPollRendererHostChoiceImage {
  display: none !important;
}

/* ---------- Text only: profile pictures and banners ---------- */

html[ytt-text] yt-img-shadow:not(ytd-masthead *, ytd-guide-entry-renderer *),
html[ytt-text] yt-avatar-shape:not(ytd-masthead *, ytm-pivot-bar-item-renderer *),
html[ytt-text] yt-decorated-avatar-view-model,
html[ytt-text] .ytLockupMetadataViewModelAvatar,
html[ytt-text] [class*="lockup-metadata-view-model__avatar"],
html[ytt-text] #channel-thumbnail,
html[ytt-text] #author-thumbnail,
html[ytt-text] #avatar-stack,
html[ytt-text] ytd-video-owner-renderer > a,
html[ytt-text] ytd-channel-renderer #avatar-section,
html[ytt-text] yt-image-banner-view-model,
html[ytt-text] #page-header-banner,
html[ytt-text] ytd-c4-tabbed-header-renderer #banner,
html[ytt-text] .ytPageHeaderViewModelBannerContainer,
html[ytt-text] ytm-profile-icon,
html[ytt-text] ytw-channel-thumbnail-with-link-renderer,
html[ytt-text] .YtmCompactMediaItemImage:not([href*="/watch"], [href*="list="]) {
  display: none !important;
}

/* Your own picture in the top bar becomes a plain ring, so the menu stays
   easy to find. */
html[ytt-text] ytd-masthead #avatar-btn img {
  visibility: hidden !important;
}
html[ytt-text] ytd-masthead #avatar-btn yt-img-shadow {
  box-sizing: border-box;
  border: 2px solid var(--yt-spec-text-secondary, #888);
  border-radius: 50%;
  background: transparent !important;
}

/* The same on m.youtube.com, where your picture is on the You tab in the
   bottom bar. */
html[ytt-text] ytm-pivot-bar-item-renderer .ytSpecAvatarShapeHost > * {
  visibility: hidden !important;
}
html[ytt-text] ytm-pivot-bar-item-renderer .ytSpecAvatarShapeHost {
  box-sizing: border-box;
  border: 2px solid var(--yt-spec-text-secondary, #888);
  border-radius: 50%;
}

/* Sidebar subscriptions keep an empty slot where the picture was, so their
   names line up with the icon rows above and below. */
html[ytt-text] ytd-guide-entry-renderer yt-img-shadow {
  visibility: hidden !important;
}

/* ---------- Blurred thumbnails ---------- */
/* Every video thumbnail comes back blurred, and the one under the pointer
   comes into focus. On a touchscreen the first tap does that instead. The
   blur is on the picture alone, so the duration badge stays sharp, and the
   slight zoom keeps the blur's faded edge out of sight. */

html[ytt-blur] ${VIDEO_PICTURES} img {
  filter: blur(var(--ytt-blur, 16px)) !important;
  transform: scale(1.2) !important;
  transition: filter 0.2s, transform 0.2s !important;
}
html[ytt-blur] ${VIDEO_PICTURES}:is(:hover, [ytt-revealed]) img {
  filter: none !important;
  transform: none !important;
}

/* With one video per row, each thumbnail sits to the left of its title,
   small enough that a row is about as tall as a text-only row with a
   two-line title. A smaller picture needs less blur to hide it. Cards that
   are rows already keep their own alignment, since search results can run
   long. */
html[ytt-blur][ytt-list] ${FEED_CARD} {
  flex-direction: row !important;
  align-items: center !important;
}
html[ytt-blur][ytt-list] ${ROW_CARD} {
  gap: 16px;
}
html[ytt-blur][ytt-list] ${ROW_CARD} > .ytLockupViewModelContentImage {
  --ytt-blur: 8px;
  flex: none !important;
  width: 112px !important;
  max-width: none !important;
  margin: 0 !important;
  padding: 0 !important;
}
html[ytt-blur][ytt-list] ${ROW_CARD} > .ytLockupViewModelContentImage yt-thumbnail-view-model {
  border-radius: 8px !important;
}
html[ytt-blur][ytt-list] ${ROW_CARD} .ytLockupViewModelMetadata {
  flex: 1 !important;
  min-width: 0 !important;
}

/* The phone site's other two kinds of row. */
html[ytt-blur][ytt-list] ytm-media-item {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 12px;
}
html[ytt-blur][ytt-list] :is(ytm-media-item > .media-item-thumbnail-container, ${COMPACT_VIDEO}) {
  --ytt-blur: 8px;
  flex: none !important;
  width: 112px !important;
  margin: 0 !important;
}
html[ytt-blur][ytt-list] :is(ytm-media-item ytm-thumbnail-cover, ${COMPACT_VIDEO} ytm-compact-thumbnail) {
  width: 100% !important;
  height: auto !important;
  padding: 0 !important;
  aspect-ratio: 16 / 9;
}
html[ytt-blur][ytt-list] ytm-media-item > .media-item-details {
  flex: 1 !important;
  min-width: 0 !important;
}
html[ytt-blur][ytt-list] .YtmCompactMediaItemHost:has(> ${COMPACT_VIDEO}) {
  align-items: center !important;
}

/* The playlist beside a video already has small pictures. */
ytd-playlist-panel-video-renderer {
  --ytt-blur: 8px;
}

/* ---------- One video per row ---------- */

html[ytt-list] ytd-rich-grid-renderer {
  --ytd-rich-grid-items-per-row: 1 !important;
  --ytd-rich-grid-posts-per-row: 1 !important;
  --ytd-rich-grid-item-max-width: 820px !important;
}

/* Left-aligned under the filter chips instead of centered. */
html[ytt-list] ytd-rich-grid-renderer > #contents {
  max-width: none !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
}

/* YouTube still gives the "first column" items a different margin, which
   makes every few rows jump sideways. The loading spinner at the bottom gets
   the same width so it sits under the list. */
html[ytt-list] ytd-rich-grid-renderer > #contents > ytd-rich-item-renderer,
html[ytt-list] ytd-rich-grid-renderer > #contents > ytd-continuation-item-renderer {
  width: 100% !important;
  max-width: 820px !important;
  margin-left: 8px !important;
  margin-right: 8px !important;
}

/* Shelves inside the feed (the "most relevant" row on Subscriptions, news
   and so on) line up with the list and stack their videos too. */
html[ytt-list] ytd-rich-grid-renderer > #contents > ytd-rich-section-renderer {
  max-width: 836px !important;
  margin-left: 0 !important;
  margin-right: 0 !important;
}
html[ytt-list] ytd-rich-shelf-renderer #rich-shelf-header {
  margin-left: 0 !important;
}
html[ytt-list] ytd-rich-shelf-renderer #contents-container > #contents {
  display: block !important;
  margin: 0 !important;
}
html[ytt-list] ytd-rich-shelf-renderer #contents-container > #contents > ytd-rich-item-renderer {
  display: block !important;
  width: auto !important;
  max-width: none !important;
  margin: 0 !important;
}

/* The "most popular this week" shelf (ytd-brand-video-shelf-renderer) shows
   three tiles of different widths side by side, then more in a grid once
   it's expanded. Its videos stack like the rest of the feed. The second
   group only shows when the shelf is expanded, as YouTube has it. */
html[ytt-list] ytd-brand-video-shelf-renderer #dismissible {
  margin: 0 !important;
  padding: 0 !important;
}
html[ytt-list] ytd-brand-video-shelf-renderer #shelf-header-container {
  margin-left: 0 !important;
}
html[ytt-list] ytd-brand-video-shelf-renderer #visible-video-container,
html[ytt-list] ytd-brand-video-shelf-renderer[is-expanded] #hidden-video-container {
  display: block !important;
}
html[ytt-list] ytd-brand-video-shelf-renderer[is-expanded] #visible-content-wrapper {
  margin-bottom: 0 !important;
}
html[ytt-list] ytd-brand-video-shelf-renderer :is(#visible-video-container, #hidden-video-container) > *,
html[ytt-list] ytd-brand-video-shelf-renderer .ytLockupViewModelHost {
  width: auto !important;
  max-width: none !important;
  margin: 0 !important;
}

/* Tighter rows with a divider once the pictures are gone. */
html[ytt-list][ytt-text] ytd-rich-grid-renderer > #contents > ytd-rich-item-renderer,
html[ytt-list][ytt-text] ytd-rich-shelf-renderer #contents-container > #contents > ytd-rich-item-renderer,
html[ytt-list][ytt-text] ytd-brand-video-shelf-renderer :is(#visible-video-container, #hidden-video-container) > * {
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  padding: 12px 0;
  border-bottom: 1px solid var(--yt-spec-10-percent-layer, rgba(128, 128, 128, 0.25));
}

/* The phone site lays its feed out as inline blocks with a fixed width, so
   on a wide screen they wrap into columns. */
html[ytt-list] ytm-rich-grid-renderer .rich-grid-renderer-contents > ytm-rich-item-renderer {
  display: block !important;
  width: auto !important;
  max-width: 820px;
}

/* Suggestions beside or under the player stay a single column too. */
html[ytt-list] ytd-watch-next-secondary-results-renderer #contents {
  display: block !important;
}
html[ytt-list] ytd-watch-next-secondary-results-renderer yt-lockup-view-model {
  width: auto !important;
}
html[ytt-list][ytt-text] ytd-watch-next-secondary-results-renderer yt-lockup-view-model {
  padding: 8px 0;
  border-bottom: 1px solid var(--yt-spec-10-percent-layer, rgba(128, 128, 128, 0.25));
}

/* ---------- Small player ---------- */
/* The video starts thumbnail-sized. Theater mode and full screen are the
   ways to see it big; leaveTheater() makes sure neither is the default. */

html[ytt-small-player] ytd-watch-flexy:not([theater]):not([fullscreen]) #player-container-outer {
  max-width: 360px !important;
  min-width: 0 !important;
  margin-left: 0 !important;
}

/* Before the page is built, YouTube shows a stand-in player with the video's
   thumbnail as its background. It gets the same size, theater or not, since
   theater mode at page load is never one you picked. */
html[ytt-small-player] #player.skeleton {
  height: auto !important;
  min-height: 0 !important;
}
html[ytt-small-player] #player.skeleton #player-wrap,
html[ytt-small-player] #player.skeleton #player-api,
html[ytt-small-player] #player.skeleton #player-placeholder {
  width: 360px !important;
  height: 203px !important;
  margin: 0 !important;
}

/* ---------- Loading placeholders ---------- */
/* The grey shapes YouTube draws while a page loads, reshaped to match. There
   are two kinds: a static copy written into the page (#home-page-skeleton,
   .watch-skeleton) and the app's own ghost cards, which signed-in pages use
   on first load and while scrolling (ytd-ghost-grid-renderer). */

html[ytt-text] #home-page-skeleton .rich-thumbnail,
html[ytt-text] #home-page-skeleton .channel-avatar,
html[ytt-text] ytd-ghost-grid-renderer .rich-thumbnail,
html[ytt-text] ytd-ghost-grid-renderer .channel-avatar,
html[ytt-text] .watch-skeleton #channel-icon,
html[ytt-text] .watch-skeleton .video-skeleton .thumbnail,
html[ytt-text] .ytGhostCommentsAvatar {
  display: none !important;
}

/* One column. */
html[ytt-list] #home-container-media,
html[ytt-list] ytd-ghost-grid-renderer .ghost-grid {
  display: block !important;
}
html[ytt-list] #home-container-media {
  margin: 18px 0 0 !important;
  padding: 0 24px !important;
}
html[ytt-list] #home-page-skeleton .rich-grid-media-skeleton,
html[ytt-list] ytd-ghost-grid-renderer .ghost-card {
  width: auto !important;
  min-width: 0 !important;
  max-width: 820px !important;
  margin: 0 !important;
}

/* Each row is two short bars, sized like a title and its byline. */
html[ytt-list][ytt-text] #home-page-skeleton .video-details,
html[ytt-list][ytt-text] ytd-ghost-grid-renderer .ghost-card {
  padding: 12px 0 !important;
  border-bottom: 1px solid var(--yt-spec-10-percent-layer, rgba(128, 128, 128, 0.25));
}
html[ytt-text] #home-page-skeleton .rich-video-title,
html[ytt-text] ytd-ghost-grid-renderer .rich-video-title {
  width: 56% !important;
  height: 16px !important;
  margin: 3px 0 10px !important;
  padding: 0 !important;
}
html[ytt-text] #home-page-skeleton .rich-grid-media-skeleton:nth-child(3n + 2) .rich-video-title,
html[ytt-text] ytd-ghost-grid-renderer .ghost-card:nth-child(3n + 2) .rich-video-title {
  width: 44% !important;
}
html[ytt-text] #home-page-skeleton .rich-grid-media-skeleton:nth-child(3n) .rich-video-title,
html[ytt-text] ytd-ghost-grid-renderer .ghost-card:nth-child(3n) .rich-video-title {
  width: 68% !important;
}
html[ytt-text] #home-page-skeleton .rich-video-meta,
html[ytt-text] ytd-ghost-grid-renderer .rich-video-meta {
  width: 26% !important;
  height: 12px !important;
  margin: 0 0 3px !important;
  padding: 0 !important;
}

/* ---------- No Shorts ---------- */

html[ytt-shorts] ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts]),
html[ytt-shorts] ytd-rich-shelf-renderer[is-shorts],
html[ytt-shorts] ytd-reel-shelf-renderer,
html[ytt-shorts] grid-shelf-view-model:has(ytm-shorts-lockup-view-model),
html[ytt-shorts] grid-shelf-view-model:has(ytm-shorts-lockup-view-model-v2),
html[ytt-shorts] ytd-rich-item-renderer:has(ytm-shorts-lockup-view-model),
html[ytt-shorts] ytd-rich-item-renderer:has(ytm-shorts-lockup-view-model-v2),
html[ytt-shorts] ytd-rich-item-renderer:has(a[href^="/shorts/"]),
html[ytt-shorts] ytd-video-renderer:has(a[href^="/shorts/"]),
html[ytt-shorts] ytd-grid-video-renderer:has(a[href^="/shorts/"]),
html[ytt-shorts] ytd-compact-video-renderer:has(a[href^="/shorts/"]),
html[ytt-shorts] yt-lockup-view-model:has(a[href^="/shorts/"]),
html[ytt-shorts] ytd-guide-entry-renderer:has(a[title="Shorts"]),
html[ytt-shorts] ytd-guide-entry-renderer:has(a[title="YouTube Shorts"]),
html[ytt-shorts] ytd-mini-guide-entry-renderer[aria-label="Shorts"],
html[ytt-shorts] ytd-mini-guide-entry-renderer[aria-label="YouTube Shorts"],
html[ytt-shorts] yt-tab-shape[tab-title="Shorts"],
html[ytt-shorts] ytm-pivot-bar-item-renderer:has(.pivot-shorts),
html[ytt-shorts] ytm-reel-shelf-renderer,
html[ytt-shorts] ytm-rich-section-renderer:has(ytm-shorts-lockup-view-model),
html[ytt-shorts] ytm-rich-item-renderer:has(a[href^="/shorts/"]),
html[ytt-shorts] ytm-video-with-context-renderer:has(a[href^="/shorts/"]),
html[ytt-shorts] ytm-compact-video-renderer:has(a[href^="/shorts/"]),
/* Shorts mixed into a shelf of videos, as on a channel's home tab. */
html[ytt-shorts] :is(ytm-shorts-lockup-view-model, ytm-shorts-lockup-view-model-v2),
html[ytt-shorts] [ytt-shorts-entry] {
  display: none !important;
}

/* ---------- No games ---------- */
/* YouTube Playables. Both sites draw a game as mini-game-card-view-model
   (desktop wraps it in ytd-mini-game-card-view-model), whether it sits in
   a feed grid, a home feed shelf or a horizontal shelf, so the rules key on
   that tag or on a link to a game rather than on the shelf around it.
   Hiding the whole section takes the shelf's title with it. */

html[ytt-games] :is(ytd-rich-section-renderer, ytd-rich-item-renderer, ytd-horizontal-card-list-renderer):has(mini-game-card-view-model, a[href^="/playables/"]),
html[ytt-games] :is(ytm-rich-section-renderer, ytm-rich-item-renderer, ytm-horizontal-card-list-renderer):has(mini-game-card-view-model, a[href^="/playables/"]),
html[ytt-games] :is(ytd-mini-game-card-view-model, mini-game-card-view-model),
html[ytt-games] :is(ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer):has(a[href="/playables"]) {
  display: none !important;
}

/* ---------- No posts ---------- */
/* Text, picture and poll updates from channels, in the home and
   subscription feeds. A channel's own Posts tab keeps them, since that's
   where you'd go to read them. */

html[ytt-posts] :is(ytd-rich-section-renderer, ytd-rich-item-renderer):has(ytd-post-renderer, ytd-backstage-post-thread-renderer),
html[ytt-posts] :is(ytm-rich-section-renderer, ytm-rich-item-renderer):has(ytm-backstage-post-thread-renderer, ytm-post-renderer) {
  display: none !important;
}

/* ---------- No polls ---------- */
/* Poll and quiz posts. Every desktop post carries an empty, hidden poll and
   quiz, so only ones without [hidden] count. On the phone site each post on
   the home feed is its own section. */

html[ytt-polls] :is(ytd-backstage-post-thread-renderer, ytd-rich-item-renderer):has(ytd-backstage-poll-renderer:not([hidden]), ytd-backstage-quiz-renderer:not([hidden]), yt-poll-renderer),
html[ytt-polls] :is(ytm-backstage-post-thread-renderer, ytm-rich-section-renderer):has(yt-poll-renderer, ytm-backstage-poll-renderer, ytm-backstage-quiz-renderer) {
  display: none !important;
}

/* ---------- Optional ---------- */

/* On m.youtube.com, ytt-on-home marks the home page (see markHome()) and
   the comments are a card under the video that opens them. */
html[ytt-home] ytd-browse[page-subtype="home"] ytd-rich-grid-renderer,
html[ytt-home][ytt-on-home] ytm-rich-grid-renderer {
  display: none !important;
}

html[ytt-related] ytd-watch-next-secondary-results-renderer,
html[ytt-related] .related-items-container {
  display: none !important;
}

html[ytt-comments] ytd-comments#comments,
html[ytt-comments] yt-carousel-item-view-model:has(comments-entry-point-teaser-view-model),
html[ytt-comments] comments-entry-point-teaser-view-model {
  display: none !important;
}

/* ---------- Genres ---------- */
/* Genre sorting: the sort button on feed pages, the genre icon beside each
   sorted video, and narrowing the feed to one genre. */

:is(ytd-rich-item-renderer, ytm-rich-item-renderer)[ytt-off-genre] {
  display: none !important;
}

/* Each genre icon sits on a disc in that genre's color (set by placeTag()
   from GENRES), with a hairline edge so pale discs hold their shape on a
   white page. */
.ytt-genre {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin: -1px 10px 0 -2px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: var(--chip);
  color: var(--ink);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
  cursor: pointer;
}
html[dark] .ytt-genre {
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.14);
}
/* The hover and unsure rules below start with "html" so they outrank the
   dark-mode edge above. */
html .ytt-genre:hover {
  box-shadow: 0 0 0 2px var(--yt-spec-base-background, #fff), 0 0 0 4px var(--chip);
}
/* JEV wasn't sure: a ring in the genre's color instead of a filled disc. */
html .ytt-genre[unsure] {
  background: none;
  box-shadow: inset 0 0 0 1.5px var(--chip);
  color: var(--yt-spec-text-secondary, #606060);
}
.ytt-genre svg {
  width: 15px;
  height: 15px;
}

#ytt-sort {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 3000;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #0f0f0f;
  color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  cursor: pointer;
}
/* The button sits outside YouTube's app, where its theme colors don't reach,
   so dark mode is matched by hand. */
html[dark] #ytt-sort {
  background: #f1f1f1;
  color: #0f0f0f;
}
/* On m.youtube.com it clears the bottom bar. */
html[ytt-mobile] #ytt-sort {
  right: 16px;
  bottom: 72px;
}
#ytt-sort[aria-pressed="true"] {
  box-shadow: 0 0 0 3px #3ea6ff, 0 2px 8px rgba(0, 0, 0, 0.25);
}
#ytt-sort svg {
  width: 22px;
  height: 22px;
}
#ytt-sort[busy] {
  cursor: progress;
}
#ytt-sort[busy] svg {
  animation: ytt-spin 1s linear infinite;
}
@keyframes ytt-spin {
  to {
    transform: rotate(360deg);
  }
}
#ytt-sort[hidden] {
  display: none;
}
.ytt-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  box-sizing: border-box;
  border-radius: 9px;
  background: #cc0000;
  color: #fff;
  font: 600 11px/18px Roboto, Arial, sans-serif;
  text-align: center;
}

/* ---------- Not interested ---------- */
/* The button beside each video's ⋮ menu, drawn like the menu button.
   YouTube pins the ⋮ to the row's top right (40px square, top -6px, right
   -10px), so the auto left margin pushes this to the same edge and the
   other margins put it just left of the ⋮, on the same line. */

.ytt-dismiss {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  margin: -4px 32px 0 auto;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: none;
  color: var(--yt-spec-text-secondary, #606060);
  cursor: pointer;
}
.ytt-dismiss:hover {
  background: var(--yt-spec-10-percent-layer, rgba(0, 0, 0, 0.1));
  color: var(--yt-spec-text-primary, #0f0f0f);
}
.ytt-dismiss[busy] {
  opacity: 0.5;
  cursor: progress;
}
.ytt-dismiss svg {
  width: 20px;
  height: 20px;
}

/* ---------- Settings button ---------- */
/* The button in YouTube's top bar that opens the settings panel, drawn like
   the top bar's own icon buttons. It takes the top bar's text color, which
   is light on the phone site's dark watch page. */

.ytt-settings {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  margin: 0 4px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
}
.ytt-settings:hover {
  background: var(--yt-spec-10-percent-layer, rgba(0, 0, 0, 0.1));
}
.ytt-settings svg {
  width: 22px;
  height: 22px;
}

/* While the button works the real menu, the menu stays out of sight. */
html[ytt-quiet-menu] ytd-popup-container tp-yt-iron-dropdown,
html[ytt-quiet-menu] bottom-sheet-container {
  opacity: 0 !important;
}

/* After Not interested, YouTube swaps the video for a "Video removed" box
   with Undo and Tell us why, sized like a 16:9 thumbnail. With the pictures
   gone it's one row instead: the message on the left, the buttons on the
   right. */
html[ytt-text] .ytDismissibleItemReplacedContent {
  padding-top: 0 !important;
}
html[ytt-text] .ytDismissibleItemAspectRatioContainer {
  position: static !important;
  width: auto !important;
  height: auto !important;
}
html[ytt-text] notification-multi-action-renderer {
  flex-direction: row !important;
  justify-content: space-between !important;
  gap: 12px;
  min-height: 44px;
  padding: 0 !important;
  border: none !important;
  text-align: start !important;
}
html[ytt-text] .ytNotificationMultiActionRendererTextContainer {
  justify-content: flex-start !important;
  margin: 0 !important;
  color: var(--yt-spec-text-secondary, #606060);
  font-weight: 400;
}
html[ytt-text] .ytNotificationMultiActionRendererButtonContainer {
  flex: none !important;
  flex-direction: row !important;
  gap: 8px;
  width: auto !important;
}
html[ytt-text] .ytNotificationMultiActionRendererButtonContainer > div {
  width: auto !important;
}
html[ytt-text] .ytNotificationMultiActionRendererButton {
  flex: none !important;
  padding: 0 !important;
}
html[ytt-text] .ytNotificationMultiActionRendererButton button {
  flex: none !important;
  width: auto !important;
  height: 36px !important;
  line-height: 36px !important;
}
`);

// ---------- Page fixes ----------
// Sets the <html> attributes that turn each rule on, sends Shorts links to
// the normal player, keeps theater mode from being the default, fills in and
// quiets the blurred thumbnails, and tags the few Shorts entries that can
// only be found by their text.

const root = document.documentElement;
let settings = { ...DEFAULTS, ...GM_getValue('settings', {}) };

// A few rules and the sort button need to know which site they're on.
root.toggleAttribute('ytt-mobile', MOBILE);

// The phone site's home page has no attribute to tell it apart, so it's
// marked here for the No home feed rule.
function markHome() {
  root.toggleAttribute('ytt-on-home', location.pathname === '/');
}

function apply() {
  for (const s of SETTINGS) root.toggleAttribute(s.attr, !!settings[s.key]);
  redirectShorts();
  fillThumbs();
  markHome();
  // The player only re-measures itself on resize, so tell it the small-player
  // rule may have changed its box.
  window.dispatchEvent(new Event('resize'));
}

function saveSetting(key, on) {
  settings = { ...settings, [key]: on };
  GM_setValue('settings', settings);
  apply();
}

// Theater mode is opt-in for each video. YouTube remembers it in a "wide"
// cookie (the server lays out the next page from it) and keeps it on when you
// move to another page. So the cookie is kept at 0, and theater mode that
// YouTube turns on by itself is switched back off. Turning it on yourself
// with the button or the T key is left alone.
let userTheaterAt = 0;
document.addEventListener('click', e => {
  if (e.isTrusted && e.target.closest?.('.ytp-size-button')) userTheaterAt = Date.now();
}, true);
document.addEventListener('keydown', e => {
  if (e.isTrusted && e.key.toLowerCase() === 't') userTheaterAt = Date.now();
}, true);

function clearWideCookie() {
  if (/(^|; )wide=1(;|$)/.test(document.cookie)) {
    document.cookie = 'wide=0; domain=.youtube.com; path=/; max-age=31536000; secure';
  }
}

// After a click YouTube rewrites the attribute before the switch lands, so
// wait a moment and check again instead of clicking it straight back. Capped
// per page so a fight with YouTube can't turn into a loop.
let autoExits = 0;
let settlingUntil = 0;
function leaveTheater() {
  if (!settings.player) return;
  clearWideCookie();
  setTimeout(clearWideCookie, 1000);
  if (!document.querySelector('ytd-watch-flexy[theater]')) return;
  if (Date.now() - userTheaterAt < 1500 || autoExits >= 3) return;
  if (Date.now() < settlingUntil) return;
  autoExits++;
  settlingUntil = Date.now() + 1000;
  document.querySelector('.ytp-size-button')?.click();
  setTimeout(leaveTheater, 1100);
}

new MutationObserver(leaveTheater).observe(root, {
  attributes: true,
  attributeFilter: ['theater'],
  subtree: true,
});

// /shorts/ID -> /watch?v=ID, so a Shorts link opens in the regular player.
function redirectShorts() {
  if (!settings.shorts) return;
  const m = location.pathname.match(/^\/shorts\/([\w-]+)/);
  if (m) location.replace(`/watch?v=${m[1]}`);
}

// YouTube only loads a thumbnail once it has been on screen, so the ones
// that were hidden when Blurred thumbnails came on stay empty. Those get
// YouTube's standard 320px picture for the video instead.
const VIDEO_ID = /[?&]v=([\w-]{11})|\/shorts\/([\w-]{11})/;

function fillThumbs() {
  if (!settings.blur) return;
  for (const img of document.querySelectorAll(`${VIDEO_PICTURES} img:is(:not([src]), [src=""])`)) {
    const m = img.closest('a')?.getAttribute('href')?.match(VIDEO_ID);
    if (m) img.src = `https://i.ytimg.com/vi/${m[1] || m[2]}/mqdefault.jpg`;
  }
}

// The whole picture around el, since one kind of picture can sit inside
// another.
function pictureOf(el) {
  let pic = el.closest?.(VIDEO_PICTURES);
  for (let up = pic?.parentElement?.closest(VIDEO_PICTURES); up; up = up.parentElement?.closest(VIDEO_PICTURES)) pic = up;
  return pic;
}

// Hovering a thumbnail also starts YouTube's hover preview. Text only hides
// the preview, but it would still load and play the video out of sight, so
// with both switches on YouTube never hears about the hover. CSS still sees
// the pointer, and that's what takes the blur off.
for (const type of ['mouseover', 'mouseenter', 'mousemove', 'pointerover', 'pointerenter', 'pointermove']) {
  window.addEventListener(type, e => {
    if (settings.blur && settings.text && e.target.closest?.(VIDEO_PICTURES)) e.stopImmediatePropagation();
  }, true);
}

// A touchscreen has no hover, so there the first tap on a blurred thumbnail
// brings it into focus and the next one opens the video. One is in focus at
// a time, like hovering.
const TOUCH = MOBILE || matchMedia('(hover: none)').matches;

window.addEventListener('click', e => {
  if (!settings.blur || !TOUCH) return;
  const thumb = pictureOf(e.target);
  if (!thumb || thumb.hasAttribute('ytt-revealed')) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  for (const el of document.querySelectorAll('[ytt-revealed]')) el.removeAttribute('ytt-revealed');
  thumb.setAttribute('ytt-revealed', '');
}, true);

// Sidebar entries, search filter chips and channel tabs named "Shorts" carry
// no attribute CSS can match, so they are tagged here.
const SHORTS_TEXT = /^(youtube\s+)?shorts$/i;
const TEXT_TARGETS = [
  'ytd-guide-entry-renderer',
  'ytd-mini-guide-entry-renderer',
  'yt-chip-cloud-chip-renderer',
  'ytm-chip-cloud-chip-renderer',
  'yt-tab-shape',
].join(',');

function labelOf(el) {
  const text =
    el.getAttribute('tab-title') ||
    el.querySelector('a[title]')?.getAttribute('title') ||
    el.getAttribute('aria-label') ||
    el.textContent;
  return text.replace(/\s+/g, ' ').trim();
}

function tagShortsByText() {
  for (const el of document.querySelectorAll(TEXT_TARGETS)) {
    el.toggleAttribute('ytt-shorts-entry', SHORTS_TEXT.test(labelOf(el)));
  }
}

let queued = false;
new MutationObserver(() => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    tagShortsByText();
    fillThumbs();
    markHome();
  });
}).observe(root, { childList: true, subtree: true });

// YouTube navigates without reloading the page.
document.addEventListener('yt-navigate-start', () => {
  redirectShorts();
  autoExits = 0;
  leaveTheater();
});
document.addEventListener('yt-navigate-finish', () => {
  redirectShorts();
  leaveTheater();
});
// The phone site's version of yt-navigate-finish.
window.addEventListener('state-navigateend', () => {
  redirectShorts();
  markHome();
});

apply();
// Clearing the cookie this early is only safe off video pages; on a video
// page the player has already read it and leaveTheater() handles it.
if (settings.player && location.pathname !== '/watch') clearWideCookie();

// A switch flipped in another YouTube tab.
GM_addValueChangeListener('settings', (name, old, value, remote) => {
  if (!remote) return;
  settings = { ...DEFAULTS, ...value };
  apply();
});

// ---------- Not interested ----------
// A button beside each video's ⋮ menu that does what the menu's "Not
// interested" entry does, in one click. It works the real menu out of sight,
// so YouTube records it the usual way and puts up its own Undo.
//
// The entry is found in YouTube's data for the video rather than by its text,
// so it works in any language: it's the menu item with the HIDE icon that
// sends feedback. Reading that data takes Firefox, where a userscript can
// reach the page's objects through wrappedJSObject. Elsewhere no button
// appears.
//
// The phone site keeps no data on its elements, so there the entry is found
// in the open menu by the icon it draws, a crossed-out circle, and the
// button goes only on the home feed, where every video's menu has one.

const MENU_SLOT = '.ytLockupMetadataViewModelMenuButton, [class*="lockup-metadata-view-model__menu-button"]';

// YouTube's data for a sheet or a video row (yt-lockup-view-model), or null.
function viewData(el) {
  try {
    return el.wrappedJSObject.componentProps.data() ?? null;
  } catch {
    return null;
  }
}

// The feedback token that ties a menu entry to one video, or ''.
function tokenOf(item) {
  return item?.listItemViewModel?.rendererContext?.commandContext?.onTap?.innertubeCommand?.feedbackEndpoint?.feedbackToken || '';
}

// A video row's "Not interested" entry: its label, in YouTube's language,
// and its token.
function entryOf(data) {
  const items = data?.metadata?.lockupMetadataViewModel?.menuButton?.buttonViewModel?.onTap
    ?.innertubeCommand?.showSheetCommand?.panelLoadingStrategy?.inlineContent
    ?.sheetViewModel?.content?.listViewModel?.listItems;
  for (const item of items || []) {
    const m = item?.listItemViewModel;
    const token = tokenOf(item);
    if (token && m.leadingImage?.sources?.[0]?.clientResource?.imageName === 'HIDE') {
      return { label: m.title?.content || 'Not interested', token };
    }
  }
  return null;
}

// The open menu's entry for this video. The menu is one popup that YouTube
// refills for each video, so its data has to carry this video's token
// before any of it counts.
function popupItem(entry) {
  const sheet = document.querySelector('ytd-popup-container yt-sheet-view-model');
  if (!sheet?.closest('tp-yt-iron-dropdown')?.wrappedJSObject.opened) return null;
  const items = viewData(sheet)?.content?.listViewModel?.listItems;
  if (!items || ![...items].some(item => tokenOf(item) === entry.token)) return null;
  return [...sheet.querySelectorAll('yt-list-item-view-model')]
    .find(el => el.textContent.trim() === entry.label) || null;
}

// The path of the phone site's crossed-out circle icon.
const HIDE_ICON = 'M12 1C5.925 1 1 5.925 1 12s4.925 11 11 11 11-4.925 11-11S18.075 1 12 1Zm0 2a9 9 0 018.246 12.605L4.755 6.661A8.99 8.99 0 0112 3ZM3.754 8.393l15.491 8.944A9 9 0 013.754 8.393Z';

// The open bottom sheet's Not interested entry on the phone site, or null.
function sheetItem() {
  for (const item of document.querySelectorAll('bottom-sheet-container:not([hidden]) yt-list-item-view-model')) {
    if (item.querySelector('svg path')?.getAttribute('d') === HIDE_ICON) return item;
  }
  return null;
}

const nextFrame = () => new Promise(r => requestAnimationFrame(r));

// Checks `find` every frame until it returns something or `ms` runs out.
async function waitFor(find, ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const hit = find();
    if (hit) return hit;
    await nextFrame();
  }
  return null;
}

let dismissing = false;

async function dismiss(lockup, btn) {
  const entry = MOBILE ? null : entryOf(viewData(lockup));
  const menuButton = lockup.querySelector(MENU_SLOT)?.querySelector('button');
  if (dismissing || !(MOBILE || entry) || !menuButton) return;
  dismissing = true;
  btn.toggleAttribute('busy', true);
  root.toggleAttribute('ytt-quiet-menu', true);
  try {
    menuButton.click();
    if (MOBILE) {
      const item = await waitFor(sheetItem, 3000);
      if (!item) return; // the menu shows as usual, to finish by hand
      await nextFrame();
      item.querySelector('button')?.click();
      await waitFor(() => !document.querySelector('bottom-sheet-container:not([hidden]) yt-list-item-view-model'), 1000);
      return;
    }
    // One more frame after the data matches, so the drawn menu has caught up.
    let item = await waitFor(() => popupItem(entry), 3000);
    if (item) await nextFrame();
    item = item && popupItem(entry);
    if (!item) return; // the menu shows as usual, to finish by hand
    item.firstElementChild?.click();
    const dropdown = document.querySelector('ytd-popup-container tp-yt-iron-dropdown');
    await waitFor(() => !dropdown?.wrappedJSObject.opened, 1000);
  } finally {
    root.removeAttribute('ytt-quiet-menu');
    btn.removeAttribute('busy');
    dismissing = false;
  }
}

// Gives each video row that has a "Not interested" entry the button, just
// left of its ⋮ menu.
function placeDismiss() {
  for (const lockup of document.querySelectorAll('yt-lockup-view-model')) {
    const slot = lockup.querySelector(MENU_SLOT);
    if (!slot) continue;
    const entry = MOBILE
      ? lockup.closest('[ytt-on-home] ytm-rich-item-renderer') && { label: 'Not interested' }
      : entryOf(viewData(lockup));
    let btn = slot.previousElementSibling?.matches('.ytt-dismiss') ? slot.previousElementSibling : null;
    if (!entry) {
      btn?.remove();
      continue;
    }
    if (!btn) {
      btn = document.createElement('button');
      btn.className = 'ytt-dismiss';
      btn.append(icon('Ban'));
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        dismiss(lockup, btn);
      });
      slot.before(btn);
    }
    if (btn.title !== entry.label) {
      btn.title = entry.label;
      btn.setAttribute('aria-label', entry.label);
    }
  }
}

// At most one pass every 400ms, however busy the page is.
let dismissQueued = false;
new MutationObserver(() => {
  if (dismissQueued) return;
  dismissQueued = true;
  setTimeout(() => {
    dismissQueued = false;
    placeDismiss();
  }, 400);
}).observe(root, { childList: true, subtree: true });

// ---------- Genre sorting ----------
// An icon button on feed pages that asks JEV which genre each video belongs
// to and puts that genre's Lucide icon beside it. Clicking a video's genre
// icon shows only that genre. Nothing happens until you click the button:
// each page starts plain, a click sorts what's on screen, and videos that
// load as you scroll wait for another click. Answers are cached by video, so
// a click only sends the ones JEV hasn't sorted yet.

const UNSURE = 0.5; // below this confidence the genre icon is drawn as a ring

const GENRE = Object.fromEntries(GENRES.map(g => [g.id, g]));
const genreOf = new Map(); // video id -> { genre, confidence }
const covered = new Set(); // ids your clicks have sorted on this page
let only = '';             // the genre the feed is narrowed to, or ''
let status = '';           // '', 'busy' or an error code

// White or near-black, whichever has more contrast on the given color.
function inkFor(hex) {
  const lin = i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const y = 0.2126 * lin(1) + 0.7152 * lin(3) + 0.0722 * lin(5);
  return 1.05 / (y + 0.05) >= (y + 0.05) / 0.0549 ? '#fff' : '#0f0f0f';
}

function icon(name) {
  const svg = lucide.createElement(lucide.icons[name]);
  svg.setAttribute('aria-hidden', 'true');
  return svg;
}

const button = document.createElement('button');
button.id = 'ytt-sort';
button.addEventListener('click', () => {
  if (status === 'busy') return;
  if (status === 'bad-key' || !GM_getValue('jevKey', '').trim()) {
    openSettings(true);
    return;
  }
  if (only) {
    only = ''; // narrowed to one genre: show them all again
    render();
    return;
  }
  const fresh = unsorted();
  if (!status && covered.size && !fresh.length) {
    covered.clear(); // everything on screen is sorted: take the icons away
    render();
    return;
  }
  sort(fresh); // also how a click retries after an error
});

// Feed pages are the ones built around a list of videos: home,
// subscriptions and a channel's videos.
const RICH_ITEM = 'ytd-rich-item-renderer, ytm-rich-item-renderer';

function feed() {
  return document.querySelector('ytd-browse:not([hidden]) ytd-rich-grid-renderer, ytm-rich-grid-renderer');
}

function videoOf(item) {
  const link = item.querySelector('a[href*="/watch?v="]');
  if (!link) return null;
  const id = new URL(link.href).searchParams.get('v');
  const title = (item.querySelector('h3')?.textContent || link.textContent).replace(/\s+/g, ' ').trim();
  const channel = item.querySelector('a[href^="/@"], a[href^="/channel/"]')?.textContent.replace(/\s+/g, ' ').trim();
  return id && title ? { id, title, channel } : null;
}

// Videos on screen that no click has covered yet. Ones hidden for other
// reasons (Shorts, ads) don't count.
function unsorted() {
  const grid = feed();
  if (!grid) return [];
  const seen = new Set();
  const out = [];
  for (const item of grid.querySelectorAll(RICH_ITEM)) {
    if (!item.getClientRects().length) continue;
    const v = videoOf(item);
    if (!v || covered.has(v.id) || seen.has(v.id)) continue;
    seen.add(v.id);
    out.push(v);
  }
  return out;
}

async function sort(videos) {
  status = '';
  videos.forEach(v => covered.add(v.id));
  const todo = videos.filter(v => !genreOf.has(v.id));
  if (todo.length) {
    status = 'busy';
    render();
    const reply = await classify(todo).catch(err => ({ error: err.message, detail: err.detail }));
    if (reply.error) {
      status = reply.error;
      button.dataset.detail = reply.detail || '';
      videos.forEach(v => covered.delete(v.id));
    } else {
      status = '';
      for (const [id, g] of Object.entries(reply.genres)) genreOf.set(id, g);
      saveCache();
    }
  }
  render();
}

// The genre icon sits in the slot where the channel picture was.
function placeTag(item, g) {
  const meta = item.querySelector('yt-lockup-metadata-view-model');
  if (!meta) return;
  let tag = meta.querySelector(':scope > .ytt-genre');
  if (!g) return tag?.remove();
  const def = GENRE[g.genre] || GENRE.other;
  const unsure = g.confidence < UNSURE;
  const key = def.id + (unsure ? '?' : '');
  if (tag?.dataset.key === key) return;
  if (!tag) {
    tag = document.createElement('button');
    tag.className = 'ytt-genre';
    tag.addEventListener('click', e => {
      e.preventDefault();
      e.stopPropagation();
      only = only === tag.dataset.genre ? '' : tag.dataset.genre;
      render();
    });
    meta.prepend(tag);
  }
  tag.dataset.key = key;
  tag.dataset.genre = def.id;
  tag.style.setProperty('--chip', def.color);
  tag.style.setProperty('--ink', inkFor(def.color));
  tag.toggleAttribute('unsure', unsure);
  tag.title = def.label + (unsure ? '?' : '');
  tag.setAttribute('aria-label', `${tag.title} (show only this genre)`);
  tag.replaceChildren(icon(def.icon));
}

function render() {
  const grid = feed();
  button.hidden = !grid;
  if (!grid) return;
  for (const item of grid.querySelectorAll(RICH_ITEM)) {
    const id = videoOf(item)?.id;
    const g = covered.has(id) ? genreOf.get(id) : null;
    placeTag(item, g);
    item.toggleAttribute('ytt-off-genre', !!only && g?.genre !== only);
  }
  const more = covered.size && !only ? unsorted().length : 0;
  const detail = button.dataset.detail ? `\n${button.dataset.detail}` : '';
  if (status === 'busy') setButton('LoaderCircle', 'Sorting into genres…');
  else if (status === 'no-key') setButton('KeyRound', 'Click to add your JEV key');
  else if (status === 'bad-key') setButton('KeyRound', 'JEV rejected the key. Click to change it' + detail);
  else if (status) setButton('TriangleAlert', `JEV error ${status.replace('http-', '')}, click to retry` + detail);
  else if (only) setButton('FunnelX', `Showing only ${GENRE[only].label}. Click to show all`);
  else if (!covered.size) setButton('Tags', 'Sort into genres');
  else if (more) setButton('Tags', `Sort ${more} more into genres`, more);
  else setButton('Tags', 'Hide genres', '', true);
  button.toggleAttribute('busy', status === 'busy');
}

// Only touch the button when its state changes; every change is a DOM
// mutation, and mutations are what schedule the next render.
let shown = '';
function setButton(name, title, badge = '', pressed = false) {
  const key = [name, title, badge, pressed].join('|');
  if (key === shown) return;
  shown = key;
  button.replaceChildren(icon(name));
  if (badge) {
    const b = document.createElement('span');
    b.className = 'ytt-badge';
    b.textContent = badge;
    button.append(b);
  }
  button.title = title;
  button.setAttribute('aria-label', title);
  button.setAttribute('aria-pressed', pressed);
}

// Cached answers belong to one version of the genre list.
function saveCache() {
  const v = Object.fromEntries([...genreOf].slice(-3000));
  GM_setValue('genreCache', { for: GENRES_VERSION, v });
}

// At most one render every 400ms, however busy the page is.
let scheduled = false;
function soon() {
  if (scheduled) return;
  scheduled = true;
  setTimeout(() => {
    scheduled = false;
    render();
  }, 400);
}

new MutationObserver(soon).observe(root, { childList: true, subtree: true });

// Every page starts plain.
function pageChanged() {
  covered.clear();
  only = '';
  if (status !== 'busy') status = '';
  soon();
}
document.addEventListener('yt-navigate-finish', pageChanged);
window.addEventListener('state-navigateend', pageChanged);

const cache = GM_getValue('genreCache', null);
if (cache?.for === GENRES_VERSION) {
  for (const [id, g] of Object.entries(cache.v)) genreOf.set(id, g);
}
soon();

// A new key clears an old key error; it doesn't send anything by itself.
function keyChanged() {
  if (status === 'busy') return;
  status = '';
  button.dataset.detail = '';
  soon();
}
GM_addValueChangeListener('jevKey', (name, old, value, remote) => {
  if (remote) keyChanged();
});

// The button goes straight into <body>, outside YouTube's app, so the app's
// re-renders can't remove it.
if (document.body) document.body.append(button);
else document.addEventListener('DOMContentLoaded', () => document.body.append(button));

// ---------- Asking JEV ----------
// Asks JEV, TypeSafe's decision model, which genre each video belongs to.
// GM_xmlhttpRequest sends the request from the userscript manager rather
// than from youtube.com, so the API key never touches the page and the
// request isn't blocked by the page's cross-origin rules.
// API reference: https://docs.typesafe.ai/api

const ENDPOINT = 'https://api.typesafe.ai/v1/systemone';
const BATCH = 40;

// videos: [{ id, title, channel }] -> { genres: { id: { genre, confidence } } }
async function classify(videos) {
  const jevKey = GM_getValue('jevKey', '').trim();
  if (!jevKey) throw new Error('no-key');
  const genres = {};
  for (let i = 0; i < videos.length; i += BATCH) {
    const batch = videos.slice(i, i + BATCH);
    const answers = await ask(batch, jevKey);
    batch.forEach((v, j) => {
      const a = answers[`v${j}`];
      if (a?.choice) genres[v.id] = { genre: a.choice, confidence: a.confidence ?? 1 };
    });
  }
  return { genres };
}

// One request per batch: the videos are the state, and each gets its own
// Choice question pointing at it by index, the pattern TypeSafe recommends
// for judging items in a list. All questions are answered in parallel.
const CRITERIA = Object.fromEntries(GENRES.map(g => [g.id, g.about]));

async function ask(batch, key) {
  const body = JSON.stringify({
    model: 'jev-latest',
    state: { videos: batch.map(({ title, channel }) => (channel ? { title, channel } : { title })) },
    questions: Object.fromEntries(batch.map((_, j) => [`v${j}`, {
      type: 'choice',
      instructions: `Which genre does \`videos[${j}]\` belong to?`,
      criteria: CRITERIA,
    }])),
  });
  for (let attempt = 0; ; attempt++) {
    const res = await post(ENDPOINT, { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' }, body);
    if (res.status >= 200 && res.status < 300) return JSON.parse(res.responseText).answers;
    // Rate limited (429) or overloaded (529 and other 5xx): back off and retry.
    if ((res.status === 429 || res.status >= 500) && attempt < 2) {
      const wait = Number(/^retry-after:\s*(\S+)/im.exec(res.responseHeaders)?.[1]) || attempt + 1;
      await new Promise(r => setTimeout(r, wait * 1000));
      continue;
    }
    // Pass TypeSafe's own explanation along so the button can show it.
    const err = new Error(res.status === 401 ? 'bad-key' : `http-${res.status}`);
    const text = res.responseText;
    try {
      const d = JSON.parse(text).detail;
      err.detail = `${res.status}: ${typeof d === 'string' ? d : d?.message || text}`;
    } catch {
      err.detail = `${res.status}: ${text.slice(0, 300)}`;
    }
    throw err;
  }
}

// GM_xmlhttpRequest as a promise of the response.
function post(url, headers, data) {
  return new Promise((resolve, reject) => {
    GM_xmlhttpRequest({
      method: 'POST',
      url,
      headers,
      data,
      onload: resolve,
      onerror: () => reject(new Error('unreachable')),
      ontimeout: () => reject(new Error('unreachable')),
    });
  });
}

// ---------- Settings panel ----------
// The switches and the JEV key. "Settings" in the userscript manager's menu
// opens it, and so does the sort button when JEV has no key or rejects it.
// It sits in a closed shadow root, so YouTube's styles can't reach it and
// YouTube's scripts can't read the key field.

const SWITCH_ICONS = {
  text: 'Type',
  blur: 'EyeOff',
  list: 'Rows3',
  player: 'PictureInPicture2',
  shorts: 'Smartphone',
  games: 'Joystick',
  home: 'House',
  related: 'PanelRight',
  comments: 'MessageSquare',
  posts: 'Megaphone',
  polls: 'Vote',
};

const PANEL_CSS = `
:host {
  all: initial;
  --bg: #ffffff;
  --fg: #0f0f0f;
  --muted: #606060;
  --track: #c9c9c9;
  --on: #0f0f0f;
  --knob: #ffffff;
  --hover: #f2f2f2;
}

/* YouTube's own theme, copied onto the panel when it opens. */
:host([dark]) {
  --bg: #212121;
  --fg: #f1f1f1;
  --muted: #aaaaaa;
  --track: #555555;
  --on: #f1f1f1;
  --knob: #212121;
  --hover: #2e2e2e;
}

.panel {
  position: fixed;
  top: 56px;
  right: 16px;
  z-index: 3000;
  width: 260px;
  padding: 6px;
  box-sizing: border-box;
  border-radius: 12px;
  background: var(--bg);
  color: var(--fg);
  box-shadow: 0 4px 32px rgba(0, 0, 0, 0.25);
  font: 14px/1.2 Roboto, Arial, sans-serif;
}

header {
  display: flex;
  align-items: center;
  padding: 2px 2px 4px 8px;
  color: var(--muted);
  font-size: 12px;
}

header button {
  display: flex;
  padding: 4px;
  border: none;
  border-radius: 50%;
  background: none;
  cursor: pointer;
}

header button:hover {
  background: var(--hover);
}

header svg {
  width: 16px;
  height: 16px;
}

ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

label {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
}

label:hover {
  background: var(--hover);
}

svg {
  flex: none;
  width: 20px;
  height: 20px;
  stroke: var(--muted);
  fill: none;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

span {
  flex: 1;
}

input {
  appearance: none;
  flex: none;
  position: relative;
  width: 32px;
  height: 18px;
  margin: 0;
  border-radius: 9px;
  background: var(--track);
  cursor: pointer;
  transition: background 0.15s;
}

input::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--knob);
  transition: transform 0.15s;
}

input:checked {
  background: var(--on);
}

input:checked::after {
  transform: translateX(14px);
}

input:focus-visible {
  outline: 2px solid var(--muted);
  outline-offset: 2px;
}

form {
  margin-top: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--track);
}

form label {
  cursor: default;
}

form label:hover {
  background: none;
}

form input {
  appearance: none;
  flex: 1;
  width: auto;
  height: auto;
  min-width: 0;
  margin: 0;
  padding: 6px 8px;
  border: 1px solid var(--track);
  border-radius: 6px;
  background: var(--bg);
  color: var(--fg);
  font: 13px/1.35 Roboto, Arial, sans-serif;
  cursor: text;
}

form input::after {
  content: none;
}

form input:focus {
  outline: none;
  border-color: var(--muted);
}
`;

let panel = null; // the panel's host element while it's open

function openSettings(focusKey = false) {
  if (panel) return;
  panel = document.createElement('div');
  panel.toggleAttribute('dark', root.hasAttribute('dark'));
  const shadow = panel.attachShadow({ mode: 'closed' });
  const style = document.createElement('style');
  style.textContent = PANEL_CSS;

  const name = document.createElement('span');
  name.textContent = 'Text-Only YouTube';
  const close = document.createElement('button');
  close.title = 'Close';
  close.setAttribute('aria-label', 'Close');
  close.append(icon('X'));
  close.addEventListener('click', closeSettings);
  const header = document.createElement('header');
  header.append(name, close);

  const list = document.createElement('ul');
  for (const s of SETTINGS) {
    const label = document.createElement('label');
    const text = document.createElement('span');
    text.textContent = s.label;
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = !!settings[s.key];
    box.addEventListener('change', () => saveSetting(s.key, box.checked));
    label.append(icon(SWITCH_ICONS[s.key]), text, box);
    const li = document.createElement('li');
    li.append(label);
    list.append(li);
  }

  // The JEV key for genre sorting, saved as you type.
  const key = document.createElement('input');
  key.type = 'password';
  key.placeholder = 'JEV API key';
  key.spellcheck = false;
  key.value = GM_getValue('jevKey', '');
  key.addEventListener('input', () => {
    GM_setValue('jevKey', key.value.trim());
    keyChanged();
  });
  const keyLabel = document.createElement('label');
  keyLabel.title = 'JEV API key';
  keyLabel.append(icon('KeyRound'), key);
  const form = document.createElement('form');
  form.autocomplete = 'off';
  form.addEventListener('submit', e => e.preventDefault());
  form.append(keyLabel);

  const card = document.createElement('div');
  card.className = 'panel';
  card.append(header, list, form);
  shadow.append(style, card);
  document.body.append(panel);
  if (focusKey) key.focus();
}

function closeSettings() {
  panel?.remove();
  panel = null;
}

// A click anywhere else on the page closes the panel. The top bar button
// toggles it itself.
document.addEventListener('pointerdown', e => {
  if (!panel) return;
  const path = e.composedPath();
  if (!path.includes(panel) && !path.some(el => el.classList?.contains('ytt-settings'))) closeSettings();
}, true);

// Keys pressed in the panel stop here, so typing the key doesn't set off
// YouTube's shortcuts (k pauses, f goes full screen). The script runs before
// YouTube's, so these listeners come first.
for (const type of ['keydown', 'keypress', 'keyup']) {
  window.addEventListener(type, e => {
    if (!panel || !e.composedPath().includes(panel)) return;
    e.stopImmediatePropagation();
    if (type === 'keydown' && e.key === 'Escape') closeSettings();
  }, true);
}

GM_registerMenuCommand('Settings', () => (panel ? closeSettings() : openSettings()));

// A button in YouTube's top bar opens the panel too, since the userscript
// manager's menu is hard to reach on a phone. It goes at the start of the
// top bar's right-hand buttons, and goes back in whenever YouTube rebuilds
// the top bar.
const TOP_BAR_SLOT = 'ytd-masthead #end, .mobile-topbar-header-content';

function placeSettingsButton() {
  const slot = document.querySelector(TOP_BAR_SLOT);
  if (!slot || slot.querySelector(':scope > .ytt-settings')) return;
  const btn = document.createElement('button');
  btn.className = 'ytt-settings';
  btn.title = 'Text-Only YouTube settings';
  btn.setAttribute('aria-label', btn.title);
  btn.append(icon('SlidersHorizontal'));
  btn.addEventListener('click', e => {
    e.preventDefault();
    e.stopPropagation();
    if (panel) closeSettings();
    else openSettings();
  });
  slot.prepend(btn);
}

let settingsQueued = false;
new MutationObserver(() => {
  if (settingsQueued) return;
  settingsQueued = true;
  requestAnimationFrame(() => {
    settingsQueued = false;
    placeSettingsButton();
  });
}).observe(root, { childList: true, subtree: true });
