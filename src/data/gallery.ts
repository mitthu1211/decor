/**
 * Curated Unsplash images — each URL is a distinct photo suited to the category.
 * Replace with your own portfolio URLs when ready.
 */
export type GalleryCategory = "Wedding" | "Haldi" | "Mehendi" | "Birthday" | "Corporate";

export const galleryCategoryFilters: Array<"All" | GalleryCategory> = [
  "All",
  "Wedding",
  "Haldi",
  "Mehendi",
  "Birthday",
  "Corporate"
];

function unsplash(photoPath: string, w = 1200) {
  return `https://images.unsplash.com/${photoPath}?auto=format&fit=crop&w=${w}&q=82`;
}

export type GalleryItem = {
  id: number;
  category: GalleryCategory;
  alt: string;
  src: string;
};

/** Masonry gallery: unique image per row, aligned to category filters */
export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "Wedding",
    alt: "Wedding ceremony floral mandap and seating",
    src: unsplash("photo-1519741497674-611481863552", 1000)
  },
  {
    id: 2,
    category: "Wedding",
    alt: "Outdoor wedding celebration with guests",
    src: unsplash("photo-1511795409834-ef04bbd61639", 1000)
  },
  {
    id: 3,
    category: "Wedding",
    alt: "Bridal bouquet and wedding florals",
    src: unsplash("photo-1464366400600-3988dbcc76d1", 900)
  },
  {
    id: 4,
    category: "Haldi",
    alt: "Bright yellow and orange festive florals",
    src: "/haldi.png"
  },
  {
    id: 5,
    category: "Haldi",
    alt: "Festive lights and warm celebration ambience",
    src: unsplash("photo-1566737239400-59a43a9fe99c", 1000)
  },
  {
    id: 6,
    category: "Mehendi",
    alt: "Colorful festive decor and celebration styling",
    src: "/mehendi.png"
  },
  {
    id: 7,
    category: "Mehendi",
    alt: "Floral arch and elegant entrance decor",
    src: unsplash("photo-1519225421980-715cb0215aed", 1000)
  },
  {
    id: 8,
    category: "Mehendi",
    alt: "Soft pastel roses and celebration florals",
    src: unsplash("photo-1518895949258-8e363afffcc8", 900)
  },
  {
    id: 9,
    category: "Birthday",
    alt: "Colourful birthday balloons and party setup",
    src: "/bday_collage.png"
  },
  {
    id: 10,
    category: "Birthday",
    alt: "Tiered celebration cake and dessert styling",
    src: "/bday_family.png"
  },
  {
    id: 11,
    category: "Corporate",
    alt: "Corporate conference and stage lighting",
    src: unsplash("photo-1540575467063-178a50c2df87", 1000)
  },
  {
    id: 12,
    category: "Corporate",
    alt: "Modern meeting room and professional event setup",
    src: unsplash("photo-1497366216548-37526070297c", 1000)
  }
];

/** Hero: wide cinematic wedding / event decor */
export const heroBackgroundImage = unsplash("photo-1519741497674-611481863552", 1920);

/** Service cards: one distinct image per offering */
export const serviceCardImages: Record<string, string> = {
  "Haldi Mehendi": "/haldi.png",
  "Birthday Party": "/bday_collage.png",
  "Wedding Celebration": unsplash("photo-1519741497674-611481863552", 900),
  "Anniversary Night": unsplash("photo-1518895949258-8e363afffcc8", 900),
  "Naming Ceremony": unsplash("photo-1516979187457-637333a918e5", 900),
  "Welcome Celebrations": unsplash("photo-1464366400600-3988dbcc76d1", 900),
  "Engagement Party": unsplash("photo-1515934751635-c81c6bc9a2d8", 900),
  "Corporate Events": unsplash("photo-1540575467063-178a50c2df87", 900)
};

export function getServiceImage(title: string) {
  return serviceCardImages[title] ?? unsplash("photo-1511795409834-ef04bbd61639", 900);
}
