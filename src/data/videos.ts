// Ad videos. Each plays from /public/videos (compressed 540p copies) until it has
// an `embed` URL (Vimeo / Cloudflare Stream / YouTube), which then takes over.
export type Video = {
  slug: string;
  brand: string;
  title: string;
  format: string;
  aspect: '9/16' | '4/5' | '16/9';
  embed?: string;
  inReel?: boolean; // false keeps it out of the ad reels
};

export const VIDEOS: Video[] = [
  { slug: 'atlas-big-coffee', brand: 'Atlas Coffee Club', title: 'The Big Coffee conspiracy', format: 'Written, shot and edited by me · $650K+ spent across its 3 versions', aspect: '4/5' },
  { slug: 'atlas-roy', brand: 'Atlas Coffee Club', title: 'Big Coffee doesn\'t hand-pick beans', format: 'Written and briefed by me, edited by Nathan · $93K+ spent, 1,191 purchases', aspect: '9/16' },
  { slug: 'atlas-sneaky-husband', brand: 'Atlas Coffee Club', title: 'The sneaky husband', format: 'Written and briefed by me, edited by Nathan · 68.5% thumbstop, 57.9% hold', aspect: '9/16' },
  { slug: 'atlas-how-i-make', brand: 'Atlas Coffee Club', title: 'I dropped $2,000 on a machine', format: 'Written and briefed by me, edited by Nathan · $54K+ spent, 1,229 purchases', aspect: '9/16' },
  { slug: 'atlas-equator', brand: 'Atlas Coffee Club', title: 'The coffee line most people never hear about', format: 'UGC mini VSL · on camera and shot by me, edited by Nathan', aspect: '9/16' },
  { slug: 'prima-isolates', brand: 'Prima Ancestral Protein', title: 'Isolates vs. concentrates', format: 'Education-led UGC', aspect: '9/16' },
  { slug: 'trs-slice', brand: 'TRS Golf', title: '“I was always slicing or pulling”', format: 'Problem/solution UGC', aspect: '9/16' },
  { slug: 'anothersole-travel', brand: 'Anothersole', title: 'The travel flats', format: 'Creator UGC with Ali Haymes · edited by Gustavo', aspect: '9/16' },
  { slug: 'prima-vaca-flip', brand: 'Prima Ancestral Protein', title: 'Whole food, flipped into a bar', format: 'UGC · offer close', aspect: '9/16' },
  { slug: 'anothersole-traveler', brand: 'Anothersole', title: 'One pair for three weeks away', format: 'Audience test: business traveler · edited by Gustavo', aspect: '9/16' },
  { slug: 'anothersole-founder', brand: 'Anothersole', title: 'Women are faced with two bad choices', format: 'Founder-led ad · edited by Gustavo', aspect: '4/5' },
  { slug: 'testimonial-1', brand: 'Client testimonial', title: 'Nick · Expert Publishing', format: 'Video testimonial', aspect: '9/16', inReel: false },
];

export const REEL = VIDEOS.filter((v) => v.inReel !== false);

export const video = (slug: string) => VIDEOS.find((v) => v.slug === slug)!;
