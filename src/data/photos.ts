/** Field photographs supplied for this website, sharpened and exported up to 4K. */
export type Photo = {
  alt: string
  width: number
  height: number
  jpg: string
  srcSet: { avif: string; webp: string; jpg: string }
}

export const photos = {
  "distribution-hotstick": {
    alt: "Two electricians at a timber distribution pole in dry grassland. One holds a long insulated operating rod up toward an overhead line and a street light.",
    width: 2880,
    height: 3840,
    jpg: "/photos/distribution-hotstick-4k.jpg",
    srcSet: {
      avif: "/photos/distribution-hotstick-1280.avif 1280w, /photos/distribution-hotstick-2560.avif 2560w, /photos/distribution-hotstick-4k.avif 2880w",
      webp: "/photos/distribution-hotstick-1280.webp 1280w, /photos/distribution-hotstick-2560.webp 2560w, /photos/distribution-hotstick-4k.webp 2880w",
      jpg: "/photos/distribution-hotstick-1280.jpg 1280w, /photos/distribution-hotstick-2560.jpg 2560w, /photos/distribution-hotstick-4k.jpg 2880w",
    },
  },
  "transformer-crew": {
    alt: "A crew installing a distribution transformer on a steel platform between timber poles, with a truck-mounted crane and lifting slings.",
    width: 2160,
    height: 3840,
    jpg: "/photos/transformer-crew-4k.jpg",
    srcSet: {
      avif: "/photos/transformer-crew-1280.avif 1280w, /photos/transformer-crew-2560.avif 2160w",
      webp: "/photos/transformer-crew-1280.webp 1280w, /photos/transformer-crew-2560.webp 2160w",
      jpg: "/photos/transformer-crew-1280.jpg 1280w, /photos/transformer-crew-2560.jpg 2160w",
    },
  },
  "line-construction": {
    alt: "Line construction beside a truck-mounted crane, with distribution poles, a transformer on the truck bed, and a coil of green conductor in the foreground.",
    width: 2880,
    height: 3840,
    jpg: "/photos/line-construction-4k.jpg",
    srcSet: {
      avif: "/photos/line-construction-1280.avif 1280w, /photos/line-construction-2560.avif 2560w, /photos/line-construction-4k.avif 2880w",
      webp: "/photos/line-construction-1280.webp 1280w, /photos/line-construction-2560.webp 2560w, /photos/line-construction-4k.webp 2880w",
      jpg: "/photos/line-construction-1280.jpg 1280w, /photos/line-construction-2560.jpg 2560w, /photos/line-construction-4k.jpg 2880w",
    },
  },
  "transformer-lift": {
    alt: "A truck-mounted crane lifting a distribution transformer while two electricians on the pole hardware guide it onto the platform.",
    width: 2160,
    height: 3840,
    jpg: "/photos/transformer-lift-4k.jpg",
    srcSet: {
      avif: "/photos/transformer-lift-1280.avif 1280w, /photos/transformer-lift-2560.avif 2160w",
      webp: "/photos/transformer-lift-1280.webp 1280w, /photos/transformer-lift-2560.webp 2160w",
      jpg: "/photos/transformer-lift-1280.jpg 1280w, /photos/transformer-lift-2560.jpg 2160w",
    },
  },
  "transformer-lift-alt": {
    alt: "A truck-mounted crane lifting a distribution transformer while two electricians guide the unit between timber poles.",
    width: 2160,
    height: 3840,
    jpg: "/photos/transformer-lift-alt-4k.jpg",
    srcSet: {
      avif: "/photos/transformer-lift-alt-1280.avif 1280w, /photos/transformer-lift-alt-2560.avif 2160w",
      webp: "/photos/transformer-lift-alt-1280.webp 1280w, /photos/transformer-lift-alt-2560.webp 2160w",
      jpg: "/photos/transformer-lift-alt-1280.jpg 1280w, /photos/transformer-lift-alt-2560.jpg 2160w",
    },
  },
  "distribution-boards": {
    alt: "An electrician wearing a hard hat and high-visibility vest inspecting a stack of enclosed distribution boards indoors.",
    width: 2880,
    height: 3840,
    jpg: "/photos/distribution-boards-4k.jpg",
    srcSet: {
      avif: "/photos/distribution-boards-1280.avif 1280w, /photos/distribution-boards-2560.avif 2560w, /photos/distribution-boards-4k.avif 2880w",
      webp: "/photos/distribution-boards-1280.webp 1280w, /photos/distribution-boards-2560.webp 2560w, /photos/distribution-boards-4k.webp 2880w",
      jpg: "/photos/distribution-boards-1280.jpg 1280w, /photos/distribution-boards-2560.jpg 2560w, /photos/distribution-boards-4k.jpg 2880w",
    },
  },
  "trench-works": {
    alt: "Electrical crew during pole and trench works, with one person working in an excavation and a crane truck carrying a transformer behind them.",
    width: 2880,
    height: 3840,
    jpg: "/photos/trench-works-4k.jpg",
    srcSet: {
      avif: "/photos/trench-works-1280.avif 1280w, /photos/trench-works-2560.avif 2560w, /photos/trench-works-4k.avif 2880w",
      webp: "/photos/trench-works-1280.webp 1280w, /photos/trench-works-2560.webp 2560w, /photos/trench-works-4k.webp 2880w",
      jpg: "/photos/trench-works-1280.jpg 1280w, /photos/trench-works-2560.jpg 2560w, /photos/trench-works-4k.jpg 2880w",
    },
  },
  "switchgear-room": {
    alt: "Engineers in high-visibility clothing beside a row of floor-standing electrical switchgear panels in a plant room.",
    width: 3840,
    height: 2880,
    jpg: "/photos/switchgear-room-4k.jpg",
    srcSet: {
      avif: "/photos/switchgear-room-1280.avif 1280w, /photos/switchgear-room-2560.avif 2560w, /photos/switchgear-room-4k.avif 3840w",
      webp: "/photos/switchgear-room-1280.webp 1280w, /photos/switchgear-room-2560.webp 2560w, /photos/switchgear-room-4k.webp 3840w",
      jpg: "/photos/switchgear-room-1280.jpg 1280w, /photos/switchgear-room-2560.jpg 2560w, /photos/switchgear-room-4k.jpg 3840w",
    },
  },
  "panel-wiring": {
    alt: "An electrician in a hard hat and high-visibility vest terminating conductors inside a wall-mounted distribution board.",
    width: 2884,
    height: 3840,
    jpg: "/photos/panel-wiring-4k.jpg",
    srcSet: {
      avif: "/photos/panel-wiring-1280.avif 1280w, /photos/panel-wiring-2560.avif 2560w, /photos/panel-wiring-4k.avif 2884w",
      webp: "/photos/panel-wiring-1280.webp 1280w, /photos/panel-wiring-2560.webp 2560w, /photos/panel-wiring-4k.webp 2884w",
      jpg: "/photos/panel-wiring-1280.jpg 1280w, /photos/panel-wiring-2560.jpg 2560w, /photos/panel-wiring-4k.jpg 2884w",
    },
  },
  "switchgear-interior": {
    alt: "An open electrical cabinet during installation, showing a drive unit, control wiring, and a ventilation fan.",
    width: 2880,
    height: 3840,
    jpg: "/photos/switchgear-interior-4k.jpg",
    srcSet: {
      avif: "/photos/switchgear-interior-1280.avif 1280w, /photos/switchgear-interior-2560.avif 2560w, /photos/switchgear-interior-4k.avif 2880w",
      webp: "/photos/switchgear-interior-1280.webp 1280w, /photos/switchgear-interior-2560.webp 2560w, /photos/switchgear-interior-4k.webp 2880w",
      jpg: "/photos/switchgear-interior-1280.jpg 1280w, /photos/switchgear-interior-2560.jpg 2560w, /photos/switchgear-interior-4k.jpg 2880w",
    },
  },
  "conductor-stringing": {
    alt: "Electricians working at a pole-mounted transformer installation, one of them handling an overhead conductor from the pole.",
    width: 2880,
    height: 3840,
    jpg: "/photos/conductor-stringing-4k.jpg",
    srcSet: {
      avif: "/photos/conductor-stringing-1280.avif 1280w, /photos/conductor-stringing-2560.avif 2560w, /photos/conductor-stringing-4k.avif 2880w",
      webp: "/photos/conductor-stringing-1280.webp 1280w, /photos/conductor-stringing-2560.webp 2560w, /photos/conductor-stringing-4k.webp 2880w",
      jpg: "/photos/conductor-stringing-1280.jpg 1280w, /photos/conductor-stringing-2560.jpg 2560w, /photos/conductor-stringing-4k.jpg 2880w",
    },
  },
  "site-briefing": {
    alt: "A site team in hard hats and high-visibility vests gathered for a briefing beside a building under construction.",
    width: 3840,
    height: 2880,
    jpg: "/photos/site-briefing-4k.jpg",
    srcSet: {
      avif: "/photos/site-briefing-1280.avif 1280w, /photos/site-briefing-2560.avif 2560w, /photos/site-briefing-4k.avif 3840w",
      webp: "/photos/site-briefing-1280.webp 1280w, /photos/site-briefing-2560.webp 2560w, /photos/site-briefing-4k.webp 3840w",
      jpg: "/photos/site-briefing-1280.jpg 1280w, /photos/site-briefing-2560.jpg 2560w, /photos/site-briefing-4k.jpg 3840w",
    },
  }
} as const satisfies Record<string, Photo>

export type PhotoId = keyof typeof photos
