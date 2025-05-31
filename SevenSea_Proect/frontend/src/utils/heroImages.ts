// Hero image manager for all main pages
// This provides a single location to manage all hero section images

// Import images for Home page
import homeHero1 from '../assets/hero/home/1.jpg';
import homeHero2 from '../assets/hero/home/2.jpg';
import homeHero3 from '../assets/hero/home/3.jpg';
import homeHero4 from '../assets/hero/home/4.jpg';
import homeHero5 from '../assets/hero/home/5.jpg';

// Import images for other pages
import hotelsHero1 from '../assets/hero/hotels/1.jpg';
import flightsHero1 from '../assets/hero/flights/1.jpg';
import carsHero1 from '../assets/hero/cars/1.avif';
import bikesHero1 from '../assets/hero/bike/1.jpg';
import toursHero1 from '../assets/hero/tours/1.jpg';

// Type for page keys
export type PageKey = 'home' | 'hotels' | 'flights' | 'cars' | 'bikes' | 'tours';

// Hero images for each page
const heroImages: Record<PageKey, string[]> = {
  home: [homeHero1, homeHero2, homeHero3, homeHero4, homeHero5],
  hotels: [hotelsHero1],
  flights: [flightsHero1],
  cars: [carsHero1],
  bikes: [bikesHero1],
  tours: [toursHero1],
};

/**
 * Get hero images for a specific page
 * @param page The page key
 * @returns Array of hero image paths
 */
export const getHeroImages = (page: PageKey): string[] => {
  return heroImages[page] || [];
};

/**
 * Get a single hero image for a page
 * @param page The page key
 * @param index The index of the image (defaults to 0)
 * @returns The hero image path or a fallback
 */
export const getHeroImage = (page: PageKey, index: number = 0): string => {
  const images = heroImages[page];
  
  if (!images || images.length === 0) {
    // Fallback to first home image if no images found
    return heroImages.home[0];
  }
  
  // Handle index out of bounds
  const safeIndex = index % images.length;
  return images[safeIndex];
};

export default heroImages; 