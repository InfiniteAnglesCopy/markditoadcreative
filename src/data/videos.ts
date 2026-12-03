// Ad videos. Each plays from /public/videos (compressed 540p copies) until it has
// an `embed` URL (Vimeo / Cloudflare Stream / YouTube), which then takes over.
export type Video = {
  slug: string;
  brand: string;
  title: string;
  format: string;
  aspect: '9/16' | '4/5' | '16/9';
  embed?: string;
};

export const VIDEOS: Video[] = [
  { slug: 'atlas-big-coffee', brand: 'Atlas Coffee Club', title: 'The Big Coffee conspiracy', format: 'Written, shot and edited by me · $391K+ spent on this one ad', aspect: '4/5' },
  { slug: 'atlas-equator', brand: 'Atlas Coffee Club', title: 'The coffee line most people never hear about', format: 'UGC mini VSL · on camera, shot and edited by me', aspect: '9/16' },
  { slug: 'prima-isolates', brand: 'Prima Ancestral Protein', title: 'Isolates vs. concentrates', format: 'Education-led UGC', aspect: '9/16' },
  { slug: 'trs-slice', brand: 'TRS Golf', title: '“I was always slicing or pulling”', format: 'Problem/solution UGC', aspect: '9/16' },
  { slug: 'anothersole-travel', brand: 'Anothersole', title: 'The travel flats', format: 'Creator UGC with Ali Haymes', aspect: '9/16' },
  { slug: 'prima-vaca-flip', brand: 'Prima Ancestral Protein', title: 'Whole food, flipped into a bar', format: 'UGC · offer close', aspect: '9/16' },
  { slug: 'anothersole-traveler', brand: 'Anothersole', title: 'One pair for three weeks away', format: 'Audience test: business traveler', aspect: '9/16' },
  { slug: 'anothersole-founder', brand: 'Anothersole', title: 'Women are faced with two bad choices', format: 'Founder-led ad', aspect: '4/5' },
];

export const video = (slug: string) => VIDEOS.find((v) => v.slug === slug)!;
