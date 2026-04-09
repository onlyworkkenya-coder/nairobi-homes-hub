export type UserRole = 'proprietor' | 'resident' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Amenity {
  id: string;
  label: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  imageUrl: string;
  status: 'live' | 'occupied';
  proprietorId: string;
  createdAt: string;
}

export const MOCK_LOCATIONS = [
  "Westlands",
  "Dagoretti North",
  "Dagoretti South",
  "Lang'ata",
  "Kibra",
  "Roysambu",
  "Kasarani",
  "Ruaraka",
  "Embakasi South",
  "Embakasi North",
  "Embakasi Central",
  "Embakasi East",
  "Embakasi West",
  "Makadara",
  "Kamukunji",
  "Starehe",
  "Mathare",
];

export const AMENITIES: Amenity[] = [
  { id: 'parking', label: 'Parking' },
  { id: 'wifi', label: 'WiFi' },
  { id: 'pool', label: 'Swimming Pool' },
  { id: 'gym', label: 'Gym' },
  { id: 'security', label: '24/7 Security' },
  { id: 'elevator', label: 'Elevator' },
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Luxury 3-Bedroom Penthouse',
    description: 'Breathtaking views of the Nairobi skyline from Westlands. Modern finishes and top-tier amenities.',
    price: 150000,
    location: 'Westlands',
    bedrooms: 3,
    bathrooms: 3,
    amenities: ['parking', 'wifi', 'pool', 'gym', 'security', 'elevator'],
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4a7365ea-3f49-453d-ab6e-5f726715c86c/westlands-luxury-apartment-f93c0580-1775706490342.webp',
    status: 'live',
    proprietorId: 'prop1',
    createdAt: '2024-03-01',
  },
  {
    id: '2',
    title: 'Modern Studio in Kilimani',
    description: 'Perfect for young professionals, this studio offers convenience and style.',
    price: 45000,
    location: 'Dagoretti North',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['wifi', 'security', 'elevator'],
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4a7365ea-3f49-453d-ab6e-5f726715c86c/kilimani-studio-interior-fb14727c-1775706489301.webp',
    status: 'live',
    proprietorId: 'prop1',
    createdAt: '2024-03-05',
  },
  {
    id: '3',
    title: 'Spacious Family Home',
    description: 'Located in a quiet gated community in Langata, ideal for a growing family.',
    price: 120000,
    location: "Lang'ata",
    bedrooms: 4,
    bathrooms: 3,
    amenities: ['parking', 'security', 'pool'],
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4a7365ea-3f49-453d-ab6e-5f726715c86c/langata-family-home-54185a22-1775706490107.webp',
    status: 'live',
    proprietorId: 'prop2',
    createdAt: '2024-02-28',
  },
  {
    id: '4',
    title: 'Cozy 1-Bedroom Apartment',
    description: 'Affordable living in the heart of Kasarani with easy access to transport.',
    price: 25000,
    location: 'Kasarani',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['parking', 'wifi', 'security'],
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4a7365ea-3f49-453d-ab6e-5f726715c86c/kasarani-modern-apartments-68119dc2-1775706490408.webp',
    status: 'occupied',
    proprietorId: 'prop1',
    createdAt: '2024-03-10',
  },
  {
    id: '5',
    title: 'Starehe Heights Penthouse',
    description: 'Experience luxury at its peak with this stunning penthouse offering panoramic views.',
    price: 200000,
    location: 'Starehe',
    bedrooms: 5,
    bathrooms: 4,
    amenities: ['parking', 'wifi', 'pool', 'gym', 'security', 'elevator'],
    imageUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/4a7365ea-3f49-453d-ab6e-5f726715c86c/nairobi-penthouse-view-a88fe1dd-1775706489733.webp',
    status: 'live',
    proprietorId: 'prop3',
    createdAt: '2024-03-12',
  },
];