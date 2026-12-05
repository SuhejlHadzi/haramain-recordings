# Haramain Recordings — redesign prototype

**Live:** https://suhejlhadzi.github.io/haramain-recordings/

A redesign of [haramain.info](https://www.haramain.info): listen to and watch the prayers of Masjid al-Haram and the Prophet's Mosque.

- 3D particle hero: the Kaaba and the mataf in Makkah, unrolling into the saffs of Madinah
- Watch: every prayer's video, with scrub-through previews and moments
- This week's schedule with imam photos, the imams of the Haramain, the 114-surah wheel, occasions
- Library of 2,250 recordings with search and filters, persistent player, light and dark mode

Design and build: Suhejl Hadzi. How it is built: `source/README.txt`.

## Updates (December 2026)

- **The archive**: `data/archive.json` lists the old haramain.info archive (Taraweeh 1407–1447 AH from both mosques, complete Quran recitations by imam, and the adhan): 114 collections, about 12,000 tracks. Tracks play in the site's own player. `tools/build_archive.py` rebuilds the file.
- **Automatic updates**: `.github/workflows/update.yml` runs `tools/update.py` every 2 hours. It adds new recordings from the haramain.info feed to `data/recordings.json` and the newest Haramain Recordings YouTube videos to `data/live.json`. The page reads both, so new prayers (including Dhuhr and Asr videos) appear without a rebuild. It can also be run by hand from the Actions tab.
- Imam carousel rebuilt as a spring-driven coverflow with full portraits, a services section, sponsors and Haramain Info branding throughout.
