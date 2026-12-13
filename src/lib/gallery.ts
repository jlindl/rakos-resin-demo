export type Cat = "homes" | "metallic" | "flake" | "process";

export const CATS: { id: Cat | "all"; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "homes", label: "Homes" },
  { id: "metallic", label: "Metallic" },
  { id: "flake", label: "Garages and flake" },
  { id: "process", label: "On the job" },
];

export const LABEL: Record<Cat, string> = {
  homes: "Home",
  metallic: "Metallic epoxy",
  flake: "Flake system",
  process: "On the job",
};

export const PHOTOS: { src: string; cat: Cat; w: number; h: number; alt: string }[] = [
  { src: "/img/g/home-01.webp", cat: "homes", w: 1400, h: 933, alt: "White resin floor in an open plan kitchen and living room" },
  { src: "/img/g/met-01.webp", cat: "metallic", w: 1052, h: 1400, alt: "Red and black metallic epoxy floor with a deep gloss" },
  { src: "/img/g/flk-01.webp", cat: "flake", w: 1050, h: 1400, alt: "Grey flake floor in a garage with a supercar" },
  { src: "/img/g/home-02.webp", cat: "homes", w: 1400, h: 933, alt: "White resin floor running from a kitchen island to a sofa" },
  { src: "/img/g/met-02.webp", cat: "metallic", w: 1125, h: 921, alt: "Black and gold metallic floor under a lit ceiling" },
  { src: "/img/g/pro-01.webp", cat: "process", w: 1125, h: 830, alt: "Diamond grinders with dust extraction preparing concrete" },
  { src: "/img/g/flk-02.webp", cat: "flake", w: 1125, h: 917, alt: "Dark flake garage floor under hexagon lighting" },
  { src: "/img/g/home-04.webp", cat: "homes", w: 1050, h: 1400, alt: "White resin floor in a dining area" },
  { src: "/img/g/met-06.webp", cat: "metallic", w: 1125, h: 1377, alt: "Grey metallic floor in a garage with a white sports car" },
  { src: "/img/g/home-05.webp", cat: "homes", w: 1125, h: 742, alt: "Cream and gold marbled floor in a large kitchen" },
  { src: "/img/g/flk-03.webp", cat: "flake", w: 1400, h: 1050, alt: "Flake floor in a workshop unit" },
  { src: "/img/g/met-03.webp", cat: "metallic", w: 1050, h: 1400, alt: "Metallic floor in a bathroom with LED lighting" },
  { src: "/img/g/pro-02.webp", cat: "process", w: 1400, h: 936, alt: "Philip working on a freshly laid cream floor" },
  { src: "/img/g/home-03.webp", cat: "homes", w: 1400, h: 933, alt: "Glossy white floor in a living space with garden views" },
  { src: "/img/g/flk-04.webp", cat: "flake", w: 1050, h: 1400, alt: "Purple, white and grey flake floor in a workshop" },
  { src: "/img/g/met-04.webp", cat: "metallic", w: 1364, h: 908, alt: "Grey metallic floor reflecting a large window" },
  { src: "/img/g/home-06.webp", cat: "homes", w: 1075, h: 1400, alt: "Pearl beige gloss floor in a bright room" },
  { src: "/img/g/flk-05.webp", cat: "flake", w: 1050, h: 1400, alt: "Grey floor in a garage corridor with LED strips" },
  { src: "/img/g/met-07.webp", cat: "metallic", w: 1077, h: 1400, alt: "Freshly poured dark metallic floor" },
  { src: "/img/g/pro-03.webp", cat: "process", w: 1400, h: 976, alt: "The Rakos Resin team on site" },
  { src: "/img/g/flk-06.webp", cat: "flake", w: 1125, h: 1392, alt: "Black and white flake floor with a high gloss" },
  { src: "/img/g/met-05.webp", cat: "metallic", w: 1400, h: 933, alt: "Grey metallic floor in a large open room" },
  { src: "/img/g/flk-07.webp", cat: "flake", w: 1050, h: 1400, alt: "Flake finish carried up a step" },
  { src: "/img/g/met-08.webp", cat: "metallic", w: 738, h: 1310, alt: "Silver metallic floor by patio doors" },
  { src: "/img/g/pro-04.webp", cat: "process", w: 1097, h: 843, alt: "A hand holding a fan of flake samples" },
  { src: "/img/g/flk-08.webp", cat: "flake", w: 640, h: 480, alt: "Close up of a flake floor texture" },
];

export const BLENDS = [1, 2, 3, 4, 5, 6].map((n) => `/img/g/blend-${n}.webp`);
