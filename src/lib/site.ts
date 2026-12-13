export const PHONE_DISPLAY = "+353 85 760 2100";
export const PHONE_TEL = "+353857602100";
export const EMAIL = "Contact@rakosresin.ie";
export const WA_NUMBER = "353857602100";

export function waLink(text = "Hi Philip, I'm interested in a resin floor. Can you help?") {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/rakosresin" },
  { label: "Facebook", href: "https://www.facebook.com/rakosresin" },
  { label: "TikTok", href: "https://www.tiktok.com/@rakosresin" },
];

export const REVIEWS = [
  {
    name: "debbie kenny",
    text: "We were looking at floors like this for a long time and I really could never imagine how amazing they would turn out. From the moment we met him everything was so professional, kept us in the loop at all times.",
  },
  {
    name: "Julius Juravicius",
    text: "We contacted Philip to fix a resin floor that failed after previous installers did the job. Philip knew exactly what needed to be done and carried out the work to a high standard.",
  },
  {
    name: "vladimir savcenco",
    text: "The finish is absolutely top quality, really clean and professional, and it completely transformed the space. Phil was reliable, easy to deal with, and clearly takes pride in his work.",
  },
  {
    name: "Kuba Szubert",
    text: "Needed a durable floor for my garage as I'm regularly working on cars. I went with the flake system and couldn't be more pleased with the result.",
  },
  {
    name: "Alice Geoghegan",
    text: "Philip was great to deal with. Listened to what we wanted and worked efficiently. We are delighted with our new floors and would recommend him to anyone!",
  },
  {
    name: "Dan B",
    text: "Lovely bloke and great at his job. He has transformed our space. Thank you.",
  },
];
