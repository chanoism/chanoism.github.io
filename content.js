/* =========================================================
   EDIT THIS FILE TO UPDATE YOUR SITE.
   You never need to touch index.html, style.css or script.js.
   ========================================================= */

const SITE = {
  tagline: "South Florida multidisciplinary creative putting people first.  Available for work.",

  // Seconds each PHOTO stays on screen in the homepage montage
  montagePhotoSeconds: 4,
  // Max seconds each VIDEO clip plays before cutting to the next item
  montageVideoSeconds: 6,

  bio: [
    "I am Chanoism. Hailing originally from the Bay Area in the Mission District, San Francisco, California I am a South Florida based photographer, videographer, freelance photojournalist, music producer and multi-disciplinary artist with my hands in everything but not a master of all. Yet. Let's work together!"
  ],

  exhibitions: [
    "Movers and Shakers: The Art of Cultural Workers — Hatch 1121, Lake Worth Beach (2024)",
    "Aquarium 2024 - Gallerium & The Book of Arts Exhibitions (2024)",
    "Microshorts Challenge — Subtropic Film Festival, Palm Beach County (2026)"
  ],

  featured: [
    "Al-Jazeera Plus / Instagram — (September 2026)",
    "DemocracyNow! / Live Show — (September 2026)"
  ],

  location: "West Palm Beach, FL — available across South Florida and for travel.",


  formKey: "98b785e3-93d2-412b-9610-2e7042c29865",

  contact: [
    { label: "INSTAGRAM", url: "https://instagram.com/shots.by.chano", text: "@shots.by.chano" }
  ]
};

/* ---------------------------------------------------------
   HOMEPAGE MONTAGE
   Mix photos and short video clips; they play in this order and loop.
   Video clips: short (3-8 sec), no audio, MP4 (H.264), ~1280px wide,
   ideally under 5 MB each. Put them in the /videos folder.
   --------------------------------------------------------- */
const MONTAGE = [
  { type: "photo", src: "images/photos/photo-46.jpg" },
  { type: "photo", src: "images/film/film-46.jpg" },
  { type: "photo", src: "images/photos/photo-25.jpg" },
  { type: "photo", src: "images/photos/photo-59.jpg" },
  { type: "photo", src: "images/montage/m-04.jpg" },
  { type: "photo", src: "images/montage/m-06.jpg" }
  // add clips like: { type: "video", src: "videos/clip-01.mp4" },
];

/* ---------------------------------------------------------
   PHOTO ALBUMS
   Albums are groups of photos. Every album shows in the Photo
   section as one grid, except albums with section: "photojournalism",
   which show in the Photojournalism section, and albums with
   section: "film", which show in the Film section.
   - id:    short name for the link (letters, numbers, dashes)
   - cover: which photo shows on the album tile
   - photos: { src, caption } — caption is optional
   Export images ~2000px on the long edge, JPG quality ~80.
   --------------------------------------------------------- */
const ALBUMS = [
  {
    id: "no-kings",
    section: "photojournalism",
    title: "No Kings",
    place: "West Palm Beach, FL",
    year: "June 2025",
    cover: "images/photojournalism/nk-02.jpg",
    photos: [
      { src: "images/photojournalism/nk-02.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-03.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-04.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-05.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-08.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-09.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-10.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-11.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-12.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-16.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-17.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-18.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-19.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-20.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-21.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-22.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-23.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-24.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-27.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-28.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-29.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-31.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-33.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-37.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-40.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-41.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-42.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-45.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-48.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-49.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-50.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-51.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-52.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-53.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-55.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-56.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-60.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-61.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-64.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-65.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-68.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-69.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-70.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-73.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-74.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-75.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-77.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-78.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-79.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-80.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-81.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-82.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-83.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-84.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-85.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-86.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-87.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/nk-88.jpg", caption: "No Kings Protest, June 2025" },
      { src: "images/photojournalism/pj-08.jpg", caption: "No Kings, June 2025" }
    ]
  },
  {
    id: "nyc-2025",
    title: "NYC 2025",
    place: "",
    year: "",
    cover: "images/photos/photo-01.jpg",
    photos: [
      { src: "images/photos/photo-01.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-02.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-03.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-04.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-05.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-08.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-09.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-10.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-11.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-12.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-13.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-14.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-15.jpg", caption: "New York, 2025" },
      { src: "images/photos/photo-120.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-121.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-122.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-123.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-124.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-125.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-126.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-127.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-128.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-129.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-130.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-131.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-132.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-133.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-134.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-135.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-136.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-137.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-138.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-139.jpg", caption: "NYC 2025, October 2025" },
      { src: "images/photos/photo-140.jpg", caption: "NYC 2025, October 2025" }
    ]
  },
  {
    id: "dia-de-los-muertos",
    title: "Día de los Muertos",
    place: "",
    year: "",
    cover: "images/photos/photo-16.jpg",
    photos: [
      { src: "images/photos/photo-16.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-17.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-18.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-19.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-20.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-21.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-22.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-23.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-24.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-25.jpg", caption: "Día de los Muertos, Nov 2026" },
      { src: "images/photos/photo-118.jpg", caption: "Día de los Muertos, 2024" },
      { src: "images/photos/photo-119.jpg", caption: "Día de los Muertos, 2024" },
      { src: "images/photos/photo-147.jpg", caption: "Día de los Muertos, November 2026" },
      { src: "images/photos/photo-150.jpg", caption: "Día de los Muertos, November 2026" },
      { src: "images/photos/photo-151.jpg", caption: "Día de los Muertos, November 2026" },
      { src: "images/photos/photo-153.jpg", caption: "Día de los Muertos, November 2024" }
    ]
  },
  {
    id: "cali-2024",
    title: "Cali 2024",
    place: "",
    year: "",
    cover: "images/photos/photo-33.jpg",
    photos: [
      { src: "images/photos/photo-33.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-34.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-35.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-36.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-37.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-38.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-39.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-40.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-41.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-42.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-43.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-44.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-45.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-46.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-47.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-48.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-49.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-50.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-51.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-52.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-53.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-54.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-55.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-56.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-57.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-58.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-59.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-60.jpg", caption: "Cali 2024, 2023" },
      { src: "images/photos/photo-62.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-63.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-64.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-65.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-66.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-67.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-68.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-69.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-70.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-71.jpg", caption: "Cali 2024, 2024" },
      { src: "images/photos/photo-72.jpg", caption: "Cali 2024, 2024" }
    ]
  },
  {
    id: "taco-fiesta",
    title: "Taco Fiesta",
    place: "",
    year: "",
    cover: "images/photos/photo-73.jpg",
    photos: [
      { src: "images/photos/photo-73.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-74.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-75.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-76.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-77.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-78.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-79.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-80.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-82.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-83.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-84.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-87.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-88.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-89.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-90.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-91.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-93.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-94.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-95.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-96.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-97.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-98.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-99.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-100.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-101.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-102.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-103.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-104.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-105.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-106.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-107.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-108.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-109.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-110.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-111.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-112.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-113.jpg", caption: "Taco Fiesta, 2024" },
      { src: "images/photos/photo-114.jpg", caption: "Taco Fiesta, 2024" }
    ]
  },
  {
    id: "orlando-pride-parade",
    title: "Orlando Pride Parade",
    place: "",
    year: "",
    cover: "images/photos/pride-01.jpg",
    photos: [
      { src: "images/photos/pride-01.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-02.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-03.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-05.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-06.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-07.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-08.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-09.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-10.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-11.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-12.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-13.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-14.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-15.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-16.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-17.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-18.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-19.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-20.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-21.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-22.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-23.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-24.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-25.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-26.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-27.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-28.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-29.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-30.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-31.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-32.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-33.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-34.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-35.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-36.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-37.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-38.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-39.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-40.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-41.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-42.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-43.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-44.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-45.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-46.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-47.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-48.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-49.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-50.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-51.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-52.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-53.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/pride-54.jpg", caption: "Orlando Pride, Oct 2025" },
      { src: "images/photos/photo-141.jpg", caption: "Kodak, Jonathan Garcia, Oct 2025" },
      { src: "images/photos/photo-142.jpg", caption: "Kodak, Jonathan Garcia, Oct 2025" },
      { src: "images/photos/photo-143.jpg", caption: "Kodak, Jonathan Garcia, Oct 2025" },
      { src: "images/photos/photo-144.jpg", caption: "Kodak, Jonathan Garcia, Oct 2025" },
      { src: "images/photos/photo-145.jpg", caption: "Kodak, Jonathan Garcia, Oct 2025" },
      { src: "images/photos/photo-146.jpg", caption: "Kodak, Jonathan Garcia, Oct 2025" }
    ]
  },
  {
    id: "cinestill",
    section: "film",
    title: "Cinestill",
    place: "",
    year: "",
    cover: "images/film/film-11.jpg",
    photos: [
      { src: "images/film/film-11.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-13.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-14.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-15.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-16.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-17.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-18.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-19.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-21.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-23.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-24.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-25.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-27.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-28.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-29.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-30.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-31.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-32.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-33.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-34.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-35.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-36.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-37.jpg", caption: "Cinestill, 2023" },
      { src: "images/film/film-46.jpg", caption: "Cinestill, 2024" },
      { src: "images/film/film-47.jpg", caption: "Cinestill, 2024" },
      { src: "images/film/film-49.jpg", caption: "Cinestill, 2024" },
      { src: "images/film/film-50.jpg", caption: "Cinestill, 2024" },
      { src: "images/film/film-51.jpg", caption: "Cinestill, 2024" },
      { src: "images/film/film-52.jpg", caption: "Cinestill, 2024" },
      { src: "images/photos/photo-26.jpg", caption: "Cinestill, 2026" },
      { src: "images/photos/photo-27.jpg", caption: "Cinestill, 2026" },
      { src: "images/film/film-62.jpg", caption: "Cinestill, No. 1 Thugga, 2024" }
    ]
  },
  {
    id: "portra",
    section: "film",
    title: "Portra",
    place: "",
    year: "",
    cover: "images/film/film-01.jpg",
    photos: [
      { src: "images/film/film-01.jpg", caption: "Portra, 2024" },
      { src: "images/film/film-02.jpg", caption: "Portra, 2024" },
      { src: "images/film/film-38.jpg", caption: "Portra, 2024" },
      { src: "images/film/film-39.jpg", caption: "Portra, Santi, 2024" },
      { src: "images/film/film-40.jpg", caption: "Portra, Santi, 2024" },
      { src: "images/film/film-41.jpg", caption: "Portra, Santi, 2024" },
      { src: "images/film/film-42.jpg", caption: "Portra, 2024" },
      { src: "images/film/film-43.jpg", caption: "Portra, 2024" },
      { src: "images/film/film-44.jpg", caption: "Portra, 2024" },
      { src: "images/film/film-45.jpg", caption: "Portra, 2024" },
      { src: "images/film/film-48.jpg", caption: "Portra, 2024" }
    ]
  },
  {
    id: "kodak-b-w",
    section: "film",
    title: "Kodak B&W",
    place: "",
    year: "",
    cover: "images/film/film-53.jpg",
    photos: [
      { src: "images/film/film-53.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-54.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-55.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-56.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-57.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-58.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-59.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-60.jpg", caption: "Kodak, Jonathan Garcia, 2024" },
      { src: "images/film/film-61.jpg", caption: "Kodak, Jonathan Garcia, 2024" }
    ]
  },
  {
    id: "lake-worth-raid",
    section: "photojournalism",
    title: "Lake Worth Raid",
    place: "",
    year: "",
    cover: "images/photojournalism/pj-09.jpg",
    photos: [
      { src: "images/photojournalism/pj-09.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-10.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-11.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-01.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-02.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-03.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-04.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-06.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-05.jpg", caption: "Lake Worth Raid, September 2026" },
      { src: "images/photojournalism/pj-07.jpg", caption: "Lake Worth Raid, September 2026" }
    ]
  },
  {
    id: "misc",
    title: "Misc.",
    place: "",
    year: "",
    cover: "images/photos/photo-29.jpg",
    photos: [
      { src: "images/photos/photo-29.jpg", caption: "2025" },
      { src: "images/photos/photo-30.jpg", caption: "2025" },
      { src: "images/photos/photo-31.jpg", caption: "2025" },
      { src: "images/photos/photo-32.jpg", caption: "2025" },
      { src: "images/photos/photo-115.jpg", caption: "2024" },
      { src: "images/photos/photo-116.jpg", caption: "2024" }
    ]
  }
];

/* ---------------------------------------------------------
   VIDEOS
   Upload to YouTube or Vimeo, then paste the video ID.
   YouTube: youtube.com/watch?v=THIS_PART   -> type: "youtube"
   Vimeo:   vimeo.com/THIS_NUMBER           -> type: "vimeo"
   Or host a file yourself: type: "file", src: "videos/name.mp4"
   Leave id empty ("") to show a "coming soon" card.
    { type: "youtube", id: "", title: "New work",      note: "Coming soon" }
   --------------------------------------------------------- */
const VIDEOS = [
  { type: "youtube", id: "a1xpZyDRGE8", title: "Chamo De La Selva", note: "Microshorts Challenge Finalist Film" },
  { type: "youtube", id: "LUEreOF_obE", title: "PBC Commission", note: "Aired on AJ+, DemocracyNow!, September 2026" },
  { type: "youtube", id: "N4aLidiRlo4", title: "Noura Erakat Interview", note: "Aired on AJ+, DemocracyNow!, September 2026. Footage from the Palm Beach County Commission meeting in September of 2026. " },
  { type: "youtube", id: "vZYZwWNfK2g", title: "Oliver Larkin and Co", note: "Footage from the Palm Beach County Commission meeting in September of 2026. " },
];


/* ---------------------------------------------------------
   HIGHLIGHTS
   The photos shown in each section's preview on the homepage,
   in this order (phones show the first 4). Anything not listed
   here fills in after these.
   --------------------------------------------------------- */
const HIGHLIGHTS = {
  photo: [
    "images/photos/photo-29.jpg",
    "images/photos/photo-46.jpg",
    "images/photos/photo-22.jpg",
    "images/photos/photo-134.jpg",
    "images/photos/photo-114.jpg",
    "images/photos/photo-69.jpg",
    "images/photos/photo-122.jpg",
    "images/photos/photo-119.jpg"
  ],
  film: [
    "images/film/film-46.jpg",
    "images/film/film-51.jpg",
    "images/film/film-40.jpg",
    "images/film/film-58.jpg",
    "images/photos/photo-26.jpg",
    "images/film/film-21.jpg",
    "images/film/film-48.jpg",
    "images/film/film-43.jpg"
  ],
  photojournalism: [
    "images/photojournalism/pj-10.jpg",
    "images/photojournalism/nk-81.jpg",
    "images/photojournalism/pj-08.jpg",
    "images/photojournalism/nk-23.jpg",
    "images/photojournalism/nk-18.jpg",
    "images/photojournalism/nk-73.jpg",
    "images/photojournalism/nk-78.jpg",
    "images/photojournalism/nk-03.jpg"
  ]
};