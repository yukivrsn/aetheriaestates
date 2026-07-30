import { Property } from '@/types';

export function generateRealEstateAgentSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Aetheria Estates',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    '@id': 'https://aetheriaestates.com',
    url: 'https://aetheriaestates.com',
    telephone: '+1-800-555-0199',
    priceRange: '$$$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '450 North Rodeo Drive, Suite 900',
      addressLocality: 'Beverly Hills',
      addressRegion: 'CA',
      postalCode: '90210',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.0696,
      longitude: -118.4031,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    sameAs: [
      'https://instagram.com/aetheriaestates',
      'https://linkedin.com/company/aetheriaestates',
      'https://youtube.com/aetheriaestates',
    ],
  };
}

export function generateSingleFamilyResidenceSchema(property: Property) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SingleFamilyResidence',
    name: property.title,
    description: property.description,
    image: property.images,
    numberOfBedrooms: property.specs.beds,
    numberOfBathroomsTotal: property.specs.baths,
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.specs.areaSqFt,
      unitCode: 'FTK',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location.city,
      addressCountry: property.location.country,
    },
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      validFrom: '2026-01-01',
    },
  };
}
