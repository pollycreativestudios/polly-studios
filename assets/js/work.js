/* ==========================================================================
   SELECTED WORK — the single source of truth for the portfolio grid.

   To add a photo:
     1. Put a web-sized JPG (≈1400px on the long side) in assets/img/
     2. Add a line to WORK below. Images of the same project should sit
        next to each other — the grid keeps this order.

   Fields:
     video     (optional) mp4 path — the tile plays it muted in a loop; src is then its poster
     src       image path
     category  one of the CATEGORIES ids below (used for the area label)
     client    shown on the left of the caption
     areas     optional — overrides the area label on the right (e.g. "Photography, Styling")
     alt       short description for screen readers
   ========================================================================== */

window.CATEGORIES = [
  { id: "content-creation",  label: "Content Creation" },
  { id: "creative-direction", label: "Creative Direction" },
  { id: "events",            label: "Event Coverage" },
  { id: "photography",       label: "Photography" },
  { id: "social-media",      label: "Social Media Management" },
];

window.WORK = [

  /* ---------- CONTENT CREATION ---------- */
  { src: "assets/img/cc-jonak-1.jpg", category: "content-creation", client: "Jonak Paris", alt: "Black leather ankle boots resting on a factory workbench" },
  { src: "assets/img/cc-jonak-2.jpg", category: "content-creation", client: "Jonak Paris", alt: "Gloved hand finishing a Jonak insole against a spinning wheel" },
  { src: "assets/img/cc-jonak-3.jpg", category: "content-creation", client: "Jonak Paris", alt: "Creator photographing the leather cutting line inside the factory" },
  { video: "assets/video/jonak.mp4", src: "assets/video/jonak.jpg", category: "content-creation", client: "Jonak Paris", alt: "Video: the making of the Délice loafer in the factory" },
  { src: "assets/img/cc-moeza-1.jpg", category: "content-creation", client: "Moeza", areas: "Content Creation, Social Media Management", alt: "Close-up of a croissant cut open to show its honeycomb crumb" },
  { src: "assets/img/cc-moeza-2.jpg", category: "content-creation", client: "Moeza", areas: "Content Creation, Social Media Management", alt: "Tray of pastries on a terracotta chair on asphalt" },
  { video: "assets/video/moeza.mp4", src: "assets/video/moeza.jpg", category: "content-creation", client: "Moeza", areas: "Content Creation, Social Media Management", alt: "Video: bakers shaping and weighing bread dough" },
  { src: "assets/img/cc-pastrami-1.jpg", category: "content-creation", client: "Let's Pastrami", alt: "Pastrami piled high in a silver coupe under raking light" },
  { src: "assets/img/cc-pastrami-2.jpg", category: "content-creation", client: "Let's Pastrami", alt: "Cook in a navy apron holding a sliced loaf of bread" },
  { src: "assets/img/cc-pastrami-3.jpg", category: "content-creation", client: "Let's Pastrami", alt: "Pastrami sandwich on toasted bread on a silver plate over red velvet" },
  { src: "assets/img/cc-westwing-1.jpg", category: "content-creation", client: "Westwing × Carlos Ferra & Isabela Valadeiros", alt: "Couple relaxing on a green bouclé sofa beneath an orange painting" },
  { video: "assets/video/westwing.mp4", src: "assets/video/westwing.jpg", category: "content-creation", client: "Westwing × Carlos Ferra & Isabela Valadeiros", alt: "Video: a couple at home, reading and relaxing on the sofa" },
  { src: "assets/img/cc-lobby-1.jpg", category: "content-creation", client: "Lobby", alt: "Latte with bunny art and a cinnamon bun on a blue table" },
  { src: "assets/img/cc-lobby-2.jpg", category: "content-creation", client: "Lobby", alt: "Glass of orange wine and green olives on a gold surface" },
  { src: "assets/img/cc-fermata-1.jpg", category: "content-creation", client: "Fermata", areas: "Content Creation, Social Media Management", alt: "Breakfast of toast, soft-boiled egg, jam and cheese on a clear folding chair on a painted street" },
  { src: "assets/img/cc-fermata-2.jpg", category: "content-creation", client: "Fermata", areas: "Content Creation, Social Media Management", alt: "Cheese bread and a small dish of red sauce on a steel plate, seen from above" },
  { src: "assets/img/cd-stilllife-1.jpg", category: "content-creation", client: "Still Life", alt: "Soft-boiled egg, tomatoes and cheese on a cobalt blue set" },

  /* ---------- CREATIVE DIRECTION ---------- */
  { src: "assets/img/cd-bobale-1.jpg", category: "creative-direction", client: "Bobalê Bakery", areas: "Creative Direction, Content Creation, Social Media Management", alt: "Festive dinner table with candles, pomegranates and desserts" },
  { video: "assets/video/bobale.mp4", src: "assets/video/bobale.jpg", category: "creative-direction", client: "Bobalê Bakery", areas: "Creative Direction, Social Media Management", alt: "Video: Christmas desserts being made and shared at a candlelit dinner" },

  /* ---------- EVENTS ---------- */
  { src: "assets/img/ev-esquire-1.jpg", category: "events", client: "Esquire Awards × Vitória Mota", alt: "Profile portrait with slicked hair and red lips against a stone wall" },
  { src: "assets/img/ev-esquire-2.jpg", category: "events", client: "Esquire Awards × Vitória Mota", alt: "Black lace jacket on a Saint Laurent hanger in a wooden wardrobe" },
  { src: "assets/img/ev-fortela-1.jpg", category: "events", client: "Fortela × Comporta", alt: "Red Fortela tote bag on sunlit wooden decking" },
  { src: "assets/img/ev-fortela-3.jpg", category: "events", client: "Fortela × Comporta", alt: "Guests talking among clothing rails in a timber-beamed boutique" },
  { src: "assets/img/ev-fortela-4.jpg", category: "events", client: "Fortela × Comporta", alt: "Sunlit boutique corner with a wooden ladder, woven bags and clothing rail" },
  { src: "assets/img/ev-circulo-1.jpg", category: "events", client: "Círculo × La Destilerie", alt: "Three women posing in a stone archway before a candlelit dinner" },
  { src: "assets/img/ev-circulo-3.jpg", category: "events", client: "Círculo × La Destilerie", alt: "Plated dish with gold leaf on a white table among red roses" },
  { src: "assets/img/ev-falstaff-1.jpg", category: "events", client: "Falstaff × Quinta da Comporta", alt: "Guest in a red dirndl dancing in the crowd" },
  { src: "assets/img/ev-falstaff-2.jpg", category: "events", client: "Falstaff × Quinta da Comporta", alt: "Table setting with the Comportafest menu, oranges and candles" },
  { src: "assets/img/ev-falstaff-3.jpg", category: "events", client: "Falstaff × Quinta da Comporta", alt: "Illuminated falstaff sign on a deck at sunset" },
  { src: "assets/img/ev-cayet-1.jpg", category: "events", client: "Cayet × Becode × Quinta do Lago", alt: "Linen garments on mannequins in a softly lit boutique" },
  { src: "assets/img/ev-beatriz-1.jpg", category: "events", client: "Beatriz Sanches × Art Gallery", alt: "Artist with a paint palette seated in her studio beside a painting" },
  { src: "assets/img/ev-seminario-1.jpg", category: "events", client: "Seminário da Mente × Private Event", alt: "Guests chatting under a paper pendant lamp" },
  { src: "assets/img/ev-seminario-2.jpg", category: "events", client: "Seminário da Mente × Private Event", alt: "Christmas buffet with red candles and berries on a velvet table" },
  { src: "assets/img/ev-jncquoi-1.jpg", category: "events", client: "JNcQUOI Club × Private Event", alt: "Guests sharing plates at a candlelit table with tropical flowers" },
  { src: "assets/img/ev-jncquoi-2.jpg", category: "events", client: "JNcQUOI Club × Private Event", alt: "Long dinner table with tapered candles and tropical arrangements" },

  /* ---------- PHOTOGRAPHY ---------- */
  { src: "assets/img/ph-alice-1.jpg", category: "photography", client: "Alice von Sandizell", areas: "Photography, Styling, Creative Direction", alt: "Sepia portrait of a woman with long hair and a silver choker" },
  { src: "assets/img/ph-pomme-1.jpg", category: "photography", client: "Pomme Ceramic", alt: "Hands holding a hand-painted flower mug against a white dress in a field of yellow flowers" },
  { src: "assets/img/ph-apartment11-2.jpg", category: "photography", client: "Apartment 11 × Elle Baltic", alt: "Black-and-white portrait of a woman in a chain-mesh top and cardigan" },
  { src: "assets/img/ph-lfw-1.jpg", category: "photography", client: "Lisbon Fashion Week × Backstage", alt: "Black-and-white portrait of a young man with a mop of dark hair" },
  { src: "assets/img/ph-lfw-2.jpg", category: "photography", client: "Lisbon Fashion Week × Backstage", alt: "Model in a cream slip dress and orange net headscarf backstage" },
  { src: "assets/img/ph-francisca-1.jpg", category: "photography", client: "Francisca Nabinho", alt: "Model in argyle knit and white tights on a pink set" },
];
