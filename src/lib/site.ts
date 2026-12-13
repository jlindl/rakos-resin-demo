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
  { name: "Jack Murphy", text: "The finish is class and has completely changed the look of the room. The lads were professional from start to finish, paid great attention to detail, and the quality of the work really shows. Everything was left spotless afterwards as well, which was much appreciated." },
  { name: "Julius Juravicius", text: "We contacted Philip to fix a resin floor that failed after previous installers did the job. Philip knew exactly what needed to be done and carried out the work to a high standard. The floor turned out great and we are very happy with the result." },
  { name: "Aaron Byrne", text: "I had Rakos Resin install a resin floor over our old tiled floor and the difference is unbelievable. … Professional, knowledgeable and genuinely committed to delivering a top finish." },
  { name: "Kuba Szubert", text: "Needed a durable floor for my garage as I’m regularly working on cars. I’ve went with the flake system and couldn’t be more pleased with the result. Highly recommend." },
  { name: "vladimir savcenco", text: "The finish is absolutely top quality, really clean and professional, and it completely transformed the space. Phil was reliable, easy to deal with, and clearly takes pride in his work." },
  { name: "Nxt Level Football Academy", text: "From the initial consultation to the finished floor, the team was professional, reliable, and highly skilled. … The team completed the work on time, kept everything clean and tidy, and communicated clearly throughout the project." },
  { name: "debbie kenny", text: "We were looking at floors like this for a long time and I really could never imagine how amazing they would turn out … kept us in the loop at all times, couldn’t recommend him highly enough." },
  { name: "Alice Geoghegan", text: "Philip was great to deal with. Listen to what we wanted and worked efficiently. We are delighted with our new floors and would recommend him to anyone!" },
  { name: "Dan B", text: "I hired Rakos Resin to lay my epoxy resin floor and we couldn’t be happier. Lovely bloke and great at his job. He has transformed our space." },
  { name: "Derek O'Rourke", text: "We couldn’t be happier with the final result. Phillip was a gent to deal with throughout the process." },
  { name: "Rugare Havatitye", text: "Happy to help and go that extra mile and explains everything thoroughly." },
  { name: "Harry Marshall", text: "I didn’t know epoxy flooring was available in Ireland! Thank you Phil!!" },
  { name: "Scott l", text: "Philip was great to deal , great job done , Got a flake system in me garage. Would deal again." },
  { name: "I E", text: "Fast communication and professional throughout the whole process." },
];
