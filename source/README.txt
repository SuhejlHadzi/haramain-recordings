Haramain Recordings — redesign prototype: how the page is built

Files served: index.html, css/site.css, js/scene.js (particle scene), js/app.js (everything else),
data/recordings.json (all 2026 recordings, one record per line), audio/*.mp3 (2-minute previews),
img/imams/*.jpg (imam photos), vid/* (video stills and storyboards), fonts/*, brand/*.

Rebuild (Python 3 + ffmpeg; workspace folders /home/claude/research, /home/claude/tools, /home/claude/site):
 1. Fetch the Blogger feed of haramain.info in pages of 150:
    http://www.haramain.info/feeds/posts/default?alt=json&max-results=150&start-index=N  -> research/feed_N.json
 2. python3 parse.py        -> tools/recs_raw.json   (city, prayer, date, night, surahs, parts, imams, YouTube, post)
 3. python3 heads.py        -> tools/sizes.json      (HEAD each MP3; duration = bytes / 16000 at 128 kbps)
 4. python3 build_data.py   -> tools/recordings_full.json (imam per part from the MP3 file name, labels, Hijri via hijridate)
 5. python3 excerpts.py     -> site/audio/*.mp3 + tools/previews.json (first 2:00, mono 64 kbps, -16 LUFS, peaks for the waveform)
 6. python3 imams.py        -> tools/imams_site.json (roster from the Haramain Archive catalog + house spellings)
 7. python3 videos.py       -> site/vid/* + tools/videos.json (needs yt-dlp; see "Video" below)
 8. python3 site_data.py    -> site/data/recordings.json + tools/boot_full.json (this week inlined for the first paint)
 9. python3 build.py        -> site/js/app.js (surahs, imams and photos inlined) + site/index.html (boot JSON inlined)

Imam photos
 - Cropped from the photo tiles of Haramain Info's own weekly Imaams Schedule posts (Drive: Haramain Images/Schedules),
   matched to each imam by the name printed beside the tile; newest schedule wins (Quraafy, Shamsaan and Sudais use
   the photos supplied on 30 Nov 2026). 20 of 21 current imams; Saleh Bin Humaid and the earlier imams keep the
   gold medallion until a photo is added. To add or replace one: put img/imams/<id>.jpg (square, 240 px+) and rebuild.

Video
 - Every recording carries its YouTube id (channel: youtube.com/@Haramain_Recordings, embedding allowed).
 - vid/at<k>.jpg: 10x10 atlases of 128x72 stills for all recordings (library rows). Of YouTube's stills (middle, three
   quarters in) the wider shot of the mosque is kept: the one with fewer skin-tone pixels.
 - Featured videos (this week + Ramadan nights 27/29, Eids, rain prayer): vid/<id>.jpg (640x360), vid/<id>-hd.jpg
   (1280x720) and vid/<id>-sb.jpg, a 6x5 sprite of 30 frames across the whole video from YouTube's storyboard, used for
   hover/drag scrubbing and the "Moments" strip.
 - On haramain.info (or any host that allows remote media) the page detects it, loads stills straight from i.ytimg.com,
   and the theater embeds the player from youtube-nocookie.com (enablejsapi: moments seek the player, "Listen instead"
   picks up the audio where the video was). Inside the claude.ai preview, embeds are blocked, so the theater shows the
   still with a link that opens YouTube at the same moment.

Light and dark
 - <html data-mode="light|dark">: the choice is stored per browser (hr:mode); first visit follows the host's data-theme,
   then the system setting. Bands carry their own tone: tone-paper (schedule, surahs, library) is always marble white,
   tone-night (cinema, occasions, footer) always dark; hero and imams follow the mode. The particle scene draws ink and
   a black Kaaba with a gold hizam on marble in light mode, light on night in dark mode.

Going live on the real domain:
 - REMOTE_OK is set when the host is haramain.info or haramain.com (or when a remote still loads); then every part
   streams in full from https://mirrors.quranicaudio.com/haramain/<path> (CORS open) and videos embed.
