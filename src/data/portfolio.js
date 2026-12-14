import { art } from './site'

// DEMO CONTENT — illustrations used to show the layout. These are not
// Sunshine Cast & Celeb projects. Replace with the agency's own work.
export const portfolioCategories = ['All', 'Photoshoots', 'Fashion', 'Events', 'Behind the Scenes']

export const portfolio = [
  { title: 'Runway Moments', category: 'Fashion', image: art('runway.svg'), size: 'tall' },
  { title: 'Live on Stage', category: 'Events', image: art('stage.svg'), size: 'wide' },
  { title: 'Studio Camera', category: 'Photoshoots', image: art('camera.svg'), size: 'square' },
  { title: 'Scene One, Take Three', category: 'Behind the Scenes', image: art('clapper.svg'), size: 'square' },
  { title: 'Wardrobe Edit', category: 'Fashion', image: art('wardrobe.svg'), size: 'tall' },
  { title: 'Ring Light Ready', category: 'Photoshoots', image: art('ringlight.svg'), size: 'square' },
  { title: 'Reel Highlights', category: 'Behind the Scenes', image: art('filmstrip.svg'), size: 'wide' },
  { title: 'Mic Check', category: 'Events', image: art('mic.svg'), size: 'square' },
  { title: 'In the Spotlight', category: 'Events', image: art('stage-tall.svg'), size: 'tall' },
]

// Static, Instagram-inspired showcase (not a live feed).
export const instagramTiles = [
  art('talent-5.svg'),
  art('star.svg'),
  art('clapper.svg'),
  art('talent-4.svg'),
  art('ringlight.svg'),
  art('talent-7.svg'),
]
