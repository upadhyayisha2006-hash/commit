import heroVilla from "@/assets/hero-villa.jpg";
import p1 from "@/assets/property-1.jpg";
import p2 from "@/assets/property-2.jpg";
import p3 from "@/assets/property-3.jpg";
import p4 from "@/assets/property-4.jpg";
import p5 from "@/assets/property-5.jpg";
import p6 from "@/assets/property-6.jpg";
import locRajpur from "@/assets/locality-rajpur.jpg";
import locSahastradhara from "@/assets/locality-sahastradhara.jpg";
import locMussoorie from "@/assets/locality-mussoorie.jpg";
import locDalanwala from "@/assets/locality-dalanwala.jpg";
import broker1 from "@/assets/broker-1.jpg";
import broker2 from "@/assets/broker-2.jpg";
import broker3 from "@/assets/broker-3.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";

export { heroVilla };

export type PropertyType = "Villa" | "Apartment" | "Bungalow" | "Plot" | "Commercial";
export type Listing = "Buy" | "Rent";

export interface Property {
  slug: string;
  title: string;
  locality: string;
  city: string;
  priceCr: number; // price in crores INR
  rentMonthly?: number; // in INR per month
  bhk: number;
  bathrooms: number;
  areaSqft: number;
  type: PropertyType;
  listing: Listing;
  image: string;
  gallery: string[];
  badge?: "Premium" | "New Launch" | "Verified" | "Trending";
  description: string;
  amenities: string[];
  furnished: "Furnished" | "Semi-Furnished" | "Unfurnished";
  parking: number;
  ageYears: number;
  lat: number;
  lng: number;
}

export const properties: Property[] = [
  {
    slug: "the-cedar-estate-rajpur",
    title: "The Cedar Estate",
    locality: "Rajpur Road",
    city: "Dehradun",
    priceCr: 8.5,
    bhk: 4,
    bathrooms: 5,
    areaSqft: 5200,
    type: "Villa",
    listing: "Buy",
    image: p1,
    gallery: [p1, p2, p3],
    badge: "Premium",
    description:
      "A signature stone-and-glass residence set on a quiet ridge along Rajpur Road. Four oversized bedroom suites, a double-height living pavilion, and a private deck framing the Mussoorie skyline.",
    amenities: ["Private Garden", "Infinity Pool", "Home Theatre", "Smart Home", "Concierge", "Power Backup"],
    furnished: "Semi-Furnished",
    parking: 3,
    ageYears: 2,
    lat: 30.3753,
    lng: 78.0697,
  },
  {
    slug: "pinecrest-manor-mussoorie",
    title: "Pinecrest Manor",
    locality: "Mussoorie Road",
    city: "Dehradun",
    priceCr: 12.2,
    bhk: 5,
    bathrooms: 6,
    areaSqft: 7800,
    type: "Villa",
    listing: "Buy",
    image: p2,
    gallery: [p2, p6, p1],
    badge: "Trending",
    description:
      "A penthouse-style manor with double-height great rooms, expansive glass walls, and uninterrupted valley views. Curated interiors in walnut, marble, and brushed brass.",
    amenities: ["Valley View", "Private Lift", "Wine Cellar", "Heated Floors", "Staff Quarters", "EV Charging"],
    furnished: "Furnished",
    parking: 4,
    ageYears: 1,
    lat: 30.4023,
    lng: 78.0511,
  },
  {
    slug: "mist-valley-villa-old-rajpur",
    title: "Mist Valley Villa",
    locality: "Old Rajpur",
    city: "Dehradun",
    priceCr: 5.75,
    bhk: 3,
    bathrooms: 4,
    areaSqft: 3200,
    type: "Bungalow",
    listing: "Buy",
    image: p3,
    gallery: [p3, p5, p1],
    badge: "Verified",
    description:
      "An intimate Himalayan retreat tucked beneath mature pine cover. Slate roofing, hand-carved deodar beams, and a wraparound garden designed by a Mussoorie landscape studio.",
    amenities: ["Forest Setting", "Fireplace", "Organic Garden", "Library", "Outdoor Deck"],
    furnished: "Furnished",
    parking: 2,
    ageYears: 5,
    lat: 30.3947,
    lng: 78.0823,
  },
  {
    slug: "skyline-residences-sahastradhara",
    title: "Skyline Residences",
    locality: "Sahastradhara Road",
    city: "Dehradun",
    priceCr: 2.1,
    rentMonthly: 75000,
    bhk: 3,
    bathrooms: 3,
    areaSqft: 1850,
    type: "Apartment",
    listing: "Buy",
    image: p4,
    gallery: [p4, p2, p6],
    badge: "New Launch",
    description:
      "Modern high-rise apartments with mountain-facing balconies, a 15,000 sqft amenity deck, and concierge-managed services. Move-in ready by Q3 2026.",
    amenities: ["Clubhouse", "Gym", "Swimming Pool", "Kids' Play", "Lift", "24/7 Security"],
    furnished: "Semi-Furnished",
    parking: 2,
    ageYears: 0,
    lat: 30.3886,
    lng: 78.1248,
  },
  {
    slug: "heritage-rose-house-dalanwala",
    title: "Heritage Rose House",
    locality: "Dalanwala",
    city: "Dehradun",
    priceCr: 4.8,
    bhk: 4,
    bathrooms: 4,
    areaSqft: 4100,
    type: "Bungalow",
    listing: "Buy",
    image: p5,
    gallery: [p5, p3, p1],
    description:
      "Restored colonial-era bungalow with a rose garden, original Burma teak floors, and three working fireplaces. Walking distance to Astley Hall and the Clock Tower.",
    amenities: ["Heritage Listed", "Rose Garden", "Fireplaces", "Staff Quarters", "Servant Lift"],
    furnished: "Unfurnished",
    parking: 2,
    ageYears: 45,
    lat: 30.3247,
    lng: 78.0414,
  },
  {
    slug: "concrete-canopy-malsi",
    title: "Concrete Canopy",
    locality: "Malsi",
    city: "Dehradun",
    priceCr: 9.2,
    bhk: 4,
    bathrooms: 5,
    areaSqft: 4800,
    type: "Villa",
    listing: "Buy",
    image: p6,
    gallery: [p6, p2, p4],
    badge: "Premium",
    description:
      "An architectural statement of board-formed concrete suspended over the valley. Infinity pool, sunken lounge, and a meditation pavilion at the cantilever's edge.",
    amenities: ["Infinity Pool", "Cantilever Deck", "Meditation Pavilion", "Cinema Room", "Wine Cellar"],
    furnished: "Furnished",
    parking: 3,
    ageYears: 1,
    lat: 30.4127,
    lng: 78.0832,
  },
];

export function findProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export interface Locality {
  slug: string;
  name: string;
  image: string;
  count: number;
  blurb: string;
}

export const localities: Locality[] = [
  { slug: "rajpur-road", name: "Rajpur Road", image: locRajpur, count: 42, blurb: "Tree-canopied boulevards and the most coveted address in the valley." },
  { slug: "sahastradhara-road", name: "Sahastradhara Road", image: locSahastradhara, count: 31, blurb: "Where Dehradun's new wealth builds — open vistas and modern infrastructure." },
  { slug: "mussoorie-road", name: "Mussoorie Road", image: locMussoorie, count: 28, blurb: "Hillside estates with panoramic views toward the queen of the hills." },
  { slug: "dalanwala", name: "Dalanwala", image: locDalanwala, count: 15, blurb: "Old-world charm, leafy lanes, and heritage bungalows near the city core." },
];

export interface Broker {
  slug: string;
  name: string;
  specialty: string;
  experienceYears: number;
  rating: number;
  reviews: number;
  locality: string;
  image: string;
  bio: string;
}

export const brokers: Broker[] = [
  {
    slug: "vikram-singh",
    name: "Vikram Singh",
    specialty: "Luxury Land & Estates",
    experienceYears: 14,
    rating: 4.9,
    reviews: 86,
    locality: "Rajpur Road",
    image: broker1,
    bio: "Vikram has placed over 200 estates across the Doon Valley, with a particular fluency in restored colonial properties and ridge-line plots.",
  },
  {
    slug: "ananya-rawat",
    name: "Ananya Rawat",
    specialty: "Residential Apartments",
    experienceYears: 9,
    rating: 4.8,
    reviews: 64,
    locality: "Sahastradhara Road",
    image: broker2,
    bio: "Ananya specializes in new-construction apartments and family relocations, with deep relationships across leading Dehradun developers.",
  },
  {
    slug: "rajiv-thapliyal",
    name: "Rajiv Thapliyal",
    specialty: "Commercial & Investment",
    experienceYears: 18,
    rating: 4.9,
    reviews: 112,
    locality: "Dalanwala",
    image: broker3,
    bio: "Rajiv advises HNI investors on yield-focused commercial assets and mixed-use developments across Uttarakhand.",
  },
];

export interface Project {
  slug: string;
  name: string;
  builder: string;
  locality: string;
  status: "Under Construction" | "Ready to Move" | "New Launch";
  possession: string;
  priceFromCr: number;
  unitTypes: string;
  image: string;
  blurb: string;
  amenities: string[];
}

export const projects: Project[] = [
  {
    slug: "highland-estates",
    name: "Highland Estates",
    builder: "Himalaya Buildcon",
    locality: "Mussoorie Road",
    status: "Under Construction",
    possession: "Dec 2026",
    priceFromCr: 4.5,
    unitTypes: "3 & 4 BHK Villas",
    image: project1,
    blurb:
      "Twenty-two private signature villas integrated into the mountain contour, with private orchards and a clubhouse perched on the ridge.",
    amenities: ["40% Green Cover", "Solar Infrastructure", "24/7 Concierge", "Private Orchards", "Clubhouse"],
  },
  {
    slug: "green-terraces",
    name: "Green Terraces",
    builder: "Doon Valley Developers",
    locality: "Sahastradhara Road",
    status: "New Launch",
    possession: "Mar 2027",
    priceFromCr: 1.8,
    unitTypes: "2, 3 & 4 BHK Apartments",
    image: project2,
    blurb:
      "Stepped eco-residences with vegetated terraces on every floor, an organic farm, and a wellness pavilion overlooking the valley.",
    amenities: ["Vegetated Terraces", "Wellness Pavilion", "Organic Farm", "EV Charging", "Rainwater Harvesting"],
  },
];

export const testimonials = [
  {
    quote:
      "Dehradun Property Hub didn't just find us a house — they introduced us to a way of life. The level of local insight and discretion was extraordinary.",
    name: "Vikram Mehta",
    role: "Founder, Ridge & River Capital",
  },
  {
    quote:
      "We relocated from Mumbai and the team handled everything — from school visits to interior contractors. Truly white-glove service.",
    name: "Priya Sharma",
    role: "Creative Director",
  },
  {
    quote:
      "Their understanding of the Mussoorie Road corridor is unmatched. We closed on the right plot in three weeks.",
    name: "Arjun Kapoor",
    role: "Angel Investor",
  },
];

export const faqs = [
  {
    q: "Can buyers from outside Uttarakhand purchase property here?",
    a: "Yes. Indian citizens from any state may purchase residential and commercial property in Uttarakhand. Agricultural land has restrictions — we'll walk you through them during advisory.",
  },
  {
    q: "What are the typical stamp duty and registration charges?",
    a: "In Dehradun, stamp duty is approximately 5% for male buyers and 3.75% for female buyers, plus 1% registration. Our team handles end-to-end documentation.",
  },
  {
    q: "How long does luxury villa registration typically take?",
    a: "From token to registry, a clean transaction completes in 30–45 days. Heritage properties or those with multiple owners can take 60–90 days.",
  },
  {
    q: "Do you assist with home loans and EMI structuring?",
    a: "Yes. We have relationships with private and public sector lenders offering preferential rates on premium properties above ₹2 Cr.",
  },
  {
    q: "Are your listings verified?",
    a: "Every featured listing is physically inspected and title-verified before going live. Look for the 'Verified' badge on individual properties.",
  },
];
