export const themes = [
  { id: 1, name: 'Midnight Purple', price: 1.99, preview: 'from-purple-900 to-indigo-900', owned: false },
  { id: 2, name: 'Ocean Breeze', price: 1.99, preview: 'from-blue-500 to-teal-500', owned: false },
  { id: 3, name: 'Sunset Glow', price: 2.99, preview: 'from-orange-500 to-pink-500', owned: false },
  { id: 4, name: 'Forest Zen', price: 1.99, preview: 'from-green-600 to-emerald-600', owned: true },
  { id: 5, name: 'Neon Night', price: 2.99, preview: 'from-pink-500 via-purple-500 to-blue-500', owned: false },
  { id: 6, name: 'Minimalist White', price: 0.99, preview: 'from-gray-100 to-gray-200', owned: false },
]

export const avatarPacks = [
  { id: 1, name: 'Geometric Shapes', count: 10, price: 1.99, preview: '🔷', owned: false },
  { id: 2, name: 'Animals Pack', count: 12, price: 1.99, preview: '🦊', owned: false },
  { id: 3, name: 'Space Pack', count: 10, price: 2.99, preview: '🚀', owned: true },
  { id: 4, name: 'Abstract Art', count: 15, price: 4.99, preview: '🎨', owned: false },
]

export const effectPacks = [
  { id: 1, name: 'Victory Celebrations', items: ['Fireworks', 'Confetti', 'Trophy'], price: 2.99, owned: false },
  { id: 2, name: 'Answer Feedback', items: ['Particles', 'Glow', 'Shake'], price: 1.99, owned: false },
  { id: 3, name: 'Number Styles', items: ['Typewriter', 'Fade', 'Zoom'], price: 1.99, owned: true },
]

export const soundPacks = [
  { id: 1, name: 'Classic Sounds', price: 1.99, owned: false },
  { id: 2, name: 'Piano Notes', price: 1.99, owned: true },
  { id: 3, name: 'Arcade Sounds', price: 1.99, owned: false },
  { id: 4, name: 'Nature Sounds', price: 1.99, owned: false },
]

export const bundles = [
  { 
    id: 1, 
    name: 'Starter Bundle', 
    items: ['1 Theme', '1 Avatar Pack', '1 Effect Pack'],
    price: 4.99,
    originalPrice: 7.97,
    discount: 38
  },
  { 
    id: 2, 
    name: 'Deluxe Bundle', 
    items: ['3 Themes', '2 Avatar Packs', '2 Effect Packs', 'Ad Removal'],
    price: 9.99,
    originalPrice: 16.93,
    discount: 41
  },
  { 
    id: 3, 
    name: 'Ultimate Bundle', 
    items: ['All Themes', 'All Avatars', 'All Effects', 'All Sounds', 'Ad Removal'],
    price: 14.99,
    originalPrice: 29.99,
    discount: 50
  },
]