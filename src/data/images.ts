/**
 * Curated photography (Unsplash, free license, no attribution required).
 * `img(id, w, q)` builds a right-sized, compressed URL per placement so we
 * aren't shipping 3000px originals into a product thumbnail.
 */
function img(id: string, w: number, q = 80) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;
}

export const photos = {
  heroBottle: (w = 1000) => img("photo-1589493732575-11a963a7c415", w),
  aboutHands: (w = 900) => img("photo-1590736704728-f4730bb30770", w),
  aboutBottle: (w = 700) => img("photo-1590736701530-f9e57920dd6f", w),
  portraitPetals: (w = 900) => img("photo-1593906265072-24d899dda4b7", w),
  ctaBottle: (w = 1400) => img("photo-1699722909283-6f262d92988b", w),
  bestSellersPanel: (w = 900) => img("photo-1699723018826-f77ad1d78f28", w),
  artBanner: (w = 1400) => img("photo-1590736701530-f9e57920dd6f", w),

  productRoseDivine: (w = 500) => img("photo-1630573133526-8d090e0269af", w),
  productVelvetOud: (w = 500) => img("photo-1590736701530-f9e57920dd6f", w),
  productCitrusLuxe: (w = 500) => img("photo-1699722909283-6f262d92988b", w),
  productAmberRoyale: (w = 500) => img("photo-1759793499819-bf60128a54b4", w),
  productMidnightBloom: (w = 500) => img("photo-1543422655-ac1c6ca993ed", w),
};
