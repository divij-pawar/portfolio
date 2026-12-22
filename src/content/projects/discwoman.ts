import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 80,
  title: "Discwoman: A Spotify-Style Android Music Player",
  shortTitle: "Discwoman",
  category: "Mobile",
  status: "in-progress",
  description: "An Android music player, \"Discman but woman coded\", that plays your phone's music and your own servers, with downloads, device-to-device handoff and visualizers.",
  fullDescription: "A Spotify-style, dark-only, local-first Android app written in Kotlin. Every screen reads from a local database, so nothing waits on the network to render. It plays music stored on the phone and connects to Plex, Jellyfin and Subsonic or Navidrome servers, and it is the companion app for yt-dl-agent.",
  results: [
    "Your Library holds only what you keep, as in Spotify: playlists, Liked Songs, saved albums, followed artists and downloads.",
    "Device handoff like Spotify Connect: with a yt-dl-agent account, phones and tablets signed in together show what the others are playing, and music can move between them with the same song, position and queue. Google Cast speakers work too.",
    "Five visualizers (Winamp-style bars, oscilloscope, mirror, radial and wave), an equalizer, crossfade, a sleep timer, and offline downloads that re-sync when the server's song info changes.",
    "Playlist ownership is explicit: yours, someone else's on the server (read-only), or synced from Spotify.",
  ],
  stack: ["Kotlin", "Android", "Room", "Plex", "Jellyfin", "Navidrome"],
  github: "https://github.com/divij-pawar/discwoman",
  links: [
    {
      label: "yt-dl-agent",
      href: "https://github.com/divij-pawar/yt-dl-agent",
    },
  ],
};

export default project;
