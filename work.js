/**
 * Everything listed on the page. To add work, append one object to WORK.
 *
 * Entry fields:
 *   band     "shipped" | "next" | "past"   which section it shows in
 *   group    id from GROUPS below
 *   title    display name
 *   url      where the card links to
 *   desc     one sentence
 *   image    full-bleed cover, ideally the project's 1200x630 share image
 *   logo     use instead of image when there is only a mark: it is shown
 *            contained on a dark tile; `tile` overrides the tile colour
 *   status   optional chip: "alpha", "TBA", "coming soon", …
 *   tags     optional list of small labels
 *   links    optional extra places to find it: [{ label, url }]
 *   year     optional, shown in the Past list
 *
 * Every card needs an `image` or a `logo` (Past entries are a plain list and
 * need neither). The first entry of a group is its big opening card; the rest
 * follow in a sideways-scrolling row, in the order written here.
 *
 * Shipping something is a one-line change: band "next" → "shipped".
 */

/** Groups render in this order within their band. `url` links the heading. */
window.GROUPS = [
  { id: "colyseus", title: "Colyseus", url: "https://colyseus.io", note: "The open-source multiplayer framework, and what surrounds it." },
  { id: "demos", title: "Colyseus: Premium demos", url: "https://github.com/sponsors/endel", note: "Free to play. Full source for sponsors." },
  { id: "games", title: "Games", url: "https://gamestd.io", note: "Multiplayer, in your browser. Published as gamestd.io." },
  { id: "netcode", title: "Netcode.io", url: "https://netcode.io", note: "Networking software in pure Zig." },
  { id: "talks", title: "Talks & writing", note: "" },
  { id: "research", title: "Research", note: "" },
  { id: "oss", title: "Earlier open source", note: "" },
];

window.WORK = [
  // ---- shipped: colyseus ----
  {
    band: "shipped", group: "colyseus",
    title: "Colyseus", url: "https://github.com/colyseus/colyseus",
    image: "images/og/colyseus.webp",
    desc: "Open-source authoritative multiplayer framework for Node.js & TypeScript.",
  },
  {
    band: "shipped", group: "colyseus",
    title: "Colyseus AI Skill", url: "https://github.com/colyseus/skill",
    image: "images/og/colyseus-skill.webp",
    desc: "Makes AI coding agents understand the latest Colyseus APIs and versions.",
  },
  {
    band: "shipped", group: "colyseus",
    title: "@colyseus/schema", url: "https://github.com/colyseus/schema",
    logo: "images/logos/colyseus-schema.webp", tile: "#ffffff",
    desc: "Fast binary state serialization with delta encoding: the core of Colyseus' state sync.",
  },
  {
    band: "shipped", group: "colyseus", status: "alpha",
    title: "Native SDK", url: "https://github.com/colyseus/native-sdk",
    logo: "images/logos/c.png",
    desc: "Shared cross-platform C SDK behind the Godot, Unreal and GameMaker clients.",
  },
  {
    band: "shipped", group: "colyseus",
    title: "React", url: "https://github.com/colyseus/react-tools",
    logo: "images/logos/react.svg",
    desc: "Hooks for Colyseus + React: useRoom() and useRoomState().",
  },
  {
    band: "shipped", group: "colyseus",
    title: "Unity SDK", url: "https://github.com/colyseus/colyseus-unity-sdk",
    logo: "images/logos/unity.png",
    desc: "C# SDK for Unity, Godot Mono and MonoGame.",
  },
  {
    band: "shipped", group: "colyseus",
    title: "Defold SDK", url: "https://github.com/colyseus/colyseus-defold",
    logo: "images/logos/defold.png",
    desc: "Colyseus client for the Defold engine, in Lua.",
  },
  {
    band: "shipped", group: "colyseus",
    title: "Haxe SDK", url: "https://github.com/colyseus/colyseus-haxe",
    logo: "images/logos/haxe.png",
    desc: "Colyseus client for Haxe.",
  },
  {
    band: "shipped", group: "colyseus",
    title: "Construct 3 SDK", url: "https://github.com/colyseus/colyseus-construct3",
    logo: "images/logos/construct3.png",
    desc: "Colyseus addon for Construct 3.",
  },
  {
    band: "shipped", group: "colyseus",
    title: "NativeWebSocket", url: "https://github.com/endel/NativeWebSocket",
    logo: "images/logos/nativewebsocket.webp", tile: "#3a2fd0",
    desc: "A reliable WebSocket client for Unity, Godot, and MonoGame.",
  },

  // ---- shipped: premium demos ----
  {
    band: "shipped", group: "demos",
    title: "Fable of War", url: "https://wavedash.com/games/fable-of-war",
    image: "images/og/fable-of-war.webp",
    desc: "A 50-player RTS battle royale in one room: server-side fog of war through StateView, flow-field pathfinding, and bots in the empty seats.",
    tags: ["RTS", "Fog of war"],
  },
  {
    band: "shipped", group: "demos", status: "free",
    title: "Trash Panda Royale", url: "https://wavedash.com/games/trash-panda-royale",
    image: "images/og/trash-panda-royale.webp",
    desc: "A 16-player battle royale: chibi raccoons drop into a toy town, and only one walks away with the trash dinner.",
    tags: ["Battle royale", "PixiJS"],
  },
  {
    band: "shipped", group: "demos",
    title: "ColyStrike", url: "https://colystrike.vercel.app/",
    image: "images/og/colystrike.webp",
    desc: "First-person shooter: predicted movement with reconciliation, server-validated hitscan with lag compensation, and a C4 plant and defuse loop.",
    tags: ["FPS", "Lag compensation"],
  },
  {
    band: "shipped", group: "demos",
    title: "MOBA", url: "https://moba-colyseus.vercel.app/",
    image: "images/og/moba.webp",
    desc: "A 3-lane MOBA on a deterministic shared simulation: fixed timestep and client prediction driving heroes, creeps, towers and 5v5 bot matches.",
    tags: ["Deterministic sim", "Fixed timestep"],
  },
  {
    band: "shipped", group: "demos",
    title: "Air Hockey", url: "https://air-hockey-colyseus.vercel.app/",
    image: "images/og/air-hockey.webp",
    desc: "3D air hockey where everything is predicted: your mallet, the puck, hits and even goals resolve locally and are settled by the server.",
    tags: ["Predicted physics", "Three.js · Godot · Unity"],
  },
  {
    band: "shipped", group: "demos",
    title: "Platformer", url: "https://platformer-colyseus.vercel.app/",
    image: "images/og/platformer.webp",
    desc: "2.5D platformer built as a prediction harness: reconciled movement, rideable moving platforms, and stomps and dashes that hold up under lag.",
    tags: ["Reconciliation", "Dead reckoning"],
  },
  {
    band: "shipped", group: "demos",
    title: "Colyseus Karts", url: "https://racing-colyseus.vercel.app/",
    image: "images/og/karts.webp",
    desc: "Kart racing with hold-to-drift mini-turbos, item boxes and rockets: rollback prediction, dead-reckoned projectiles, and rewind-based hit checks.",
    tags: ["Rollback", "Rewind hit checks"],
  },

  // ---- shipped: games ----
  {
    band: "shipped", group: "games",
    title: "Brawlball", url: "https://brawlball.io",
    image: "images/og/brawlball.webp",
    desc: "3v3 arcade soccer. Dash, slide-tackle and bend shots round obstacles.",
    links: [{ label: "Also on Wavedash", url: "https://wavedash.com/games/brawlball" }],
    tags: ["Sports"],
  },
  {
    band: "shipped", group: "games",
    title: "Freeskater.io", url: "https://freeskater.io",
    image: "images/og/freeskater.webp",
    desc: "Ollies, grinds and huge combos with a crew of 22 animal pros. Trick Attack, Graffiti, H-O-R-S-E and more.",
    tags: ["Skate", "New"],
  },

  // ---- next: netcode.io ----
  {
    band: "next", group: "netcode",
    title: "Netcode.io", url: "https://netcode.io",
    image: "images/og/netcode-io.webp",
    desc: "A family of networking software in pure Zig, all built on top of quic-zig.",
  },
  {
    band: "next", group: "netcode", status: "alpha",
    title: "quic-zig", url: "https://github.com/endel/quic-zig",
    logo: "images/logos/quic-zig.svg",
    desc: "QUIC v1 & v2, TLS 1.3, HTTP/3, WebTransport and Media over QUIC.",
  },
  {
    band: "next", group: "netcode", status: "alpha",
    title: "routez", url: "https://github.com/endel/routez",
    logo: "images/logos/routez.svg",
    desc: "nginx-style edge server: HTTP/1.1 + HTTP/3, reverse proxy, load balancing, automatic certificates, WebTransport relay.",
  },
  {
    band: "next", group: "netcode",
    title: "netcode-http", url: "https://github.com/endel/netcode-http",
    logo: "images/logos/netcode-mark.svg",
    desc: "Web framework built on top of quic-zig.",
  },
  {
    band: "next", group: "netcode",
    title: "node-netcode-io", url: "https://github.com/endel/node-netcode-io",
    logo: "images/logos/netcode-mark.svg",
    desc: "WebSocket and WebTransport on one port for Node.js, powered by quic-zig.",
  },

  // ---- past ----
  {
    band: "past", group: "talks", year: 2025,
    title: "Talk at Made With Defold Jam", url: "https://www.youtube.com/watch?v=VERtsj2_DLg",
  },
  {
    band: "past", group: "talks", year: 2023,
    title: "Colyseus is fully independent again", url: "https://endel.medium.com/colyseus-is-fully-independent-again-4fa7f1774303",
    desc: "The independence story, in my words.",
  },
  {
    band: "past", group: "talks", year: 2022,
    title: "Making Multiplayer Games with Colyseus", url: "https://portal.gitnation.org/contents/making-multiplayer-games-with-colyseus-nodejs-and-typescript",
    desc: "JS GameDev Summit.",
  },
  {
    band: "past", group: "research",
    title: "WebTransport on Bun", url: "https://web-transport.dev/",
    desc: "Low-latency transport experiments.",
  },
  {
    band: "past", group: "research",
    title: "Netcode prediction", url: "https://github.com/endel/prediction-multiplayer-research",
    desc: "Client-side prediction & reconciliation for responsive multiplayer.",
  },
  { band: "past", group: "oss", title: "HOOK", url: "https://github.com/doubleleft/hook" },
  { band: "past", group: "oss", title: "Joy.js", url: "https://github.com/endel/joy.js" },
  { band: "past", group: "oss", title: "js2php", url: "https://github.com/endel/js2php" },
  { band: "past", group: "oss", title: "TUTOMD", url: "https://github.com/endel/tutomd" },
  { band: "past", group: "oss", title: "shieldsio-patreon", url: "https://github.com/endel/shieldsio-patreon" },
];
