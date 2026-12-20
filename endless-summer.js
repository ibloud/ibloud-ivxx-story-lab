(() => {
  "use strict";
  const get = (id) => document.getElementById(id);
  const routes = {
    nola: {
      name: "New Orleans",
      home: ["Read Loyola’s music-industry forum recap", "https://www.loyno.edu/news/jun-07-2019_rapper-loyola-grad-g-eazy-preaches-gospel-hard-work-students"],
      visit: ["Check visiting details at the New Orleans Jazz Museum", "https://nolajazzmuseum.org/visit"],
      task: "Write a one-line credit for one person whose work made a record possible."
    },
    bay: {
      name: "Oakland / Bay Area",
      home: ["Watch From the Bay to the Universe, Episode 1", "https://www.youtube.com/watch?v=QoUxVnqwZSU"],
      visit: ["Check visiting details at the Oakland Museum of California", "https://museumca.org/visit/"],
      task: "Make a two-frame postcard: what you’d take on the road and what you’d come home for."
    },
    vegas: {
      name: "Las Vegas / After Hours",
      home: ["Explore the Neon Boneyard’s public collection page", "https://neonmuseum.org/neon-boneyard/"],
      visit: ["Check visitor information for the Neon Boneyard", "https://neonmuseum.org/neon-boneyard/"],
      task: "Play the optional Vegas side quest below. Decide which record survives, or leave without solving the room."
    },
    ny: {
      name: "New York / Long Island",
      home: ["Find the Wantagh stop in the historical tour list", "https://www.ticketmaster.com/GEazy-Logic-The-Endless-Summer-tickets/artist/1493963"],
      visit: ["Check visiting details at Jones Beach State Park", "https://parks.ny.gov/parks/jonesbeach"],
      task: "Write the last line of a postcard you don’t have to send."
    }
  };
  const chapters = {
    mixtape: ["Play The Endless Summer (2011)", "https://g-eazy.bandcamp.com/album/the-endless-summer"],
    original: ["Hear Tumblr Girls with Christoph Andersson (2014)", "https://music.apple.com/us/song/868738657"],
    marquee: ["Play Blank Marquee by Yuna featuring G-Eazy (2019)", "https://www.youtube.com/watch?v=aUycYXCpH70"],
    better: ["Play So Much Better by Tinashe featuring G-Eazy (2019)", "https://www.youtube.com/watch?v=YxFxfD25578"],
    sequel: ["Play Running Wild (Tumblr Girls 2) with Kossisko (2021)", "https://www.youtube.com/watch?v=f0uOJCotU8o"],
    remix: ["Hear the TWINSICK remix of Tumblr Girls (2026)", "https://music.apple.com/us/song/1883212793"],
    tour: ["Read the public Endless Summer Tour Part II announcement (2026)", "https://news.livenationentertainment.com/news/multi-platinum-artists-logic-g-eazy-announce-the-endless-summer-tour-part-ii-with-special-guest-juicy-j-on-select-dates"]
  };
  const form = get("route-form");
  const result = get("route-result");
  const connect = (id, target) => {
    get(id).textContent = target[0];
    get(id).href = target[1];
  };
  let routeText = "";
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const route = routes[get("city").value];
    const listen = chapters[get("era").value];
    const visit = get("mode").value === "visit";
    const place = route[visit ? "visit" : "home"];
    const title = route.name + (visit ? " · Optional visit" : " · From home");
    const intro = "Start with the record. Follow the place. Leave a note of your own.";
    const note = visit ? "Check hours, access and fees directly before you travel. No booking has been made." : "A short at-home route. Skip sound or video and use the written chapter and creative prompt instead.";
    get("result-title").textContent = title;
    get("result-intro").textContent = intro;
    connect("result-listen", listen);
    connect("result-place", place);
    get("result-task").textContent = route.task;
    get("result-note").textContent = note;
    routeText = ["ENDLESS SUMMER / LEAVING GERRYLAND", title, intro, "1. " + listen.join(" — "), "2. " + place.join(" — "), "3. " + route.task, note, "Independent Story Lab adventure; not an official tour guide."].join("\n\n");
    get("result-quest").hidden = get("city").value !== "vegas";
    result.hidden = false;
    get("result-title").focus();
  });
  get("save-route").addEventListener("click", () => {
    if (!routeText) return;
    const url = URL.createObjectURL(new Blob([routeText], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "endless-summer-route.txt";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  form.hidden = false;
  const playerButton = get("load-playlist");
  const player = get("playlist-player");
  playerButton.addEventListener("click", () => {
    if (player.hidden) {
      const iframe = document.createElement("iframe");
      iframe.title = "An Eazy Ride Through GerryLand playlist on Spotify";
      iframe.src = "https://open.spotify.com/embed/playlist/0y42iIMwBgZBHrG6d4JAZg";
      iframe.allow = "encrypted-media; fullscreen; picture-in-picture";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.loading = "lazy";
      player.replaceChildren(iframe);
      player.hidden = false;
      playerButton.setAttribute("aria-expanded", "true");
      playerButton.textContent = "Unload Spotify player";
    } else {
      player.replaceChildren();
      player.hidden = true;
      playerButton.setAttribute("aria-expanded", "false");
      playerButton.textContent = "Load Spotify player";
    }
  });
  playerButton.hidden = false;
})();
