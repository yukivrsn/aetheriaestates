export interface Property {
  id: string;
  title: string;
  tagline: string;
  price: number;
  formattedPrice: string;
  location: {
    city: string;
    country: string;
    neighborhood: string;
    coordinates: { lat: number; lng: number };
  };
  category: 'Villa' | 'Penthouse' | 'Beach House' | 'Smart Estate';
  specs: {
    beds: number;
    baths: number;
    areaSqFt: number;
    garageCount: number;
    yearBuilt: number;
  };
  features: string[];
  images: string[];
  architect: string;
  isFeatured?: boolean;
  isExclusive?: boolean;
  status: 'For Sale' | 'Under Contract' | 'Private Reserve';
  description: string;
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  summary: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientTitle: string;
  location: string;
  propertyPurchased: string;
  rating: number;
  image: string;
}

export interface FilterState {
  category: string;
  location: string;
  minPrice: number;
  maxPrice: number;
  beds: string;
  searchQuery: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  propertyCategory: string;
  budgetRange: string;
  preferredContact: 'email' | 'phone' | 'whatsapp';
  message: string;
  requestedTourDate?: string;
}
