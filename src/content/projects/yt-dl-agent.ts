import type { ProjectEntry } from '../../types';

const project: ProjectEntry = {
  order: 70,
  title: "yt-dl-agent: Spotify Links to a Local Music Library",
  shortTitle: "yt-dl-agent",
  category: "Developer tools",
  images: [
    "/projects/yt-dl-agent/request.png",
    "/projects/yt-dl-agent/preview.png",
    "/projects/yt-dl-agent/playlists.png",
  ],
  description: "Turns Spotify playlists, albums and artists, pasted as links or asked for in plain words, into a tagged 320 kbps MP3 library that stays in sync and can feed Plex.",
  fullDescription: "Paste a Spotify link or ask for what you want, such as \"Tame Impala discography\". A small local model (Ollama) understands the request and shows what it understood before anything is queued. Each song is found on YouTube and checked against Spotify's title, artist and duration, downloaded as a 320 kbps MP3 with tags and album art, and filed as Artist/Album/NN - Title.",
  results: [
    "Matching checks duration and avoids live, cover, remix and sped-up versions. A song with no confident match is reported rather than downloaded wrong.",
    "Playlists stay in sync: each gets an .m3u8 in Spotify's order, only new songs are fetched on a re-run, and nothing is downloaded twice, even across playlists and albums.",
    "Playlists can be created in Plex through its API with their Spotify covers as posters, and an import command identifies, retags and files songs you already own, with undo.",
    "A local web UI with previews, a live queue, run history and settings, plus a full command line. It needs no Spotify Premium.",
  ],
  stack: ["Python", "TypeScript", "Ollama", "FFmpeg", "Tavily", "Plex"],
  github: "https://github.com/divij-pawar/yt-dl-agent",
  links: [
    {
      label: "Discwoman app",
      href: "https://github.com/divij-pawar/discwoman",
    },
  ],
};

export default project;
