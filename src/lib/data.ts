import { Droplets, PaintRoller, Plug, TreePine, Wrench } from 'lucide-react';
import type { ServiceCategory, Provider, Review, Booking } from './types';

export const serviceCategories: ServiceCategory[] = [
  { id: 'plumbing', name: 'Plumbing', icon: Wrench, description: 'Fix leaks, install pipes, and more.', href: '/providers?service=Plumbing' },
  { id: 'electrical', name: 'Electrical', icon: Plug, description: 'Wiring, outlet installation, and repairs.', href: '/providers?service=Electrical' },
  { id: 'cleaning', name: 'Cleaning', icon: Droplets, description: 'Home, office, and deep cleaning services.', href: '/providers?service=Cleaning' },
  { id: 'painting', name: 'Painting', icon: PaintRoller, description: 'Interior and exterior painting jobs.', href: '/providers?service=Painting' },
  { id: 'landscaping', name: 'Landscaping', icon: TreePine, description: 'Gardening, lawn care, and design.', href: '/providers?service=Landscaping' },
];

export const providers: Provider[] = [
  {
    id: '1',
    name: 'AquaFlow Plumbing',
    service: 'Plumbing',
    rating: 4.8,
    reviewsCount: 125,
    description: '24/7 emergency plumbing services. Fast, reliable, and affordable.',
    longDescription: 'With over 15 years of experience, AquaFlow Plumbing is your go-to for all plumbing needs. From leaky faucets to full-scale pipe installations, our certified plumbers are equipped to handle any challenge. We pride ourselves on transparent pricing and exceptional customer service.',
    availability: 'Monday-Friday 9am-5pm, Saturday 10am-2pm. Emergency services available 24/7.',
    imageId: 'provider-1',
    heroImageId: 'provider-hero-1',
  },
  {
    id: '2',
    name: 'SparkSafe Electricians',
    service: 'Electrical',
    rating: 4.9,
    reviewsCount: 210,
    description: 'Certified electricians for safe and efficient solutions.',
    longDescription: 'SparkSafe Electricians provides comprehensive electrical services for residential and commercial properties. Our team is fully licensed and insured, specializing in modern solutions like smart home installations, energy-efficient lighting, and complete system upgrades. Safety is our top priority.',
    availability: 'Monday-Saturday 8am-6pm. Please call for weekend availability.',
    imageId: 'provider-2',
    heroImageId: 'provider-hero-2',
  },
  {
    id: '3',
    name: 'Gleam & Glisten Cleaners',
    service: 'Cleaning',
    rating: 4.7,
    reviewsCount: 180,
    description: 'Eco-friendly cleaning for a spotless home.',
    longDescription: 'We use only the best eco-friendly products to ensure your home is not just clean, but also healthy. Gleam & Glisten offers weekly, bi-weekly, and one-time deep cleaning services tailored to your needs. Our professional team is vetted and trained to provide a meticulous clean every time.',
    availability: 'Available every day from 8am to 7pm. Book 24 hours in advance.',
    imageId: 'provider-3',
    heroImageId: 'provider-hero-3',
  },
  {
    id: '4',
    name: 'Perfect Finish Painters',
    service: 'Painting',
    rating: 4.8,
    reviewsCount: 95,
    description: 'Transforming spaces with color and precision.',
    longDescription: 'Perfect Finish Painters brings your vision to life with high-quality paints and expert techniques. We handle everything from single accent walls to full exterior paint jobs, including surface preparation and clean-up. Let us add a splash of color to your world.',
    availability: 'Project-based availability. Contact for a free consultation and quote. Generally available Monday-Friday 9am-5pm.',
    imageId: 'provider-4',
    heroImageId: 'provider-hero-4',
  },
  {
    id: '5',
    name: 'Evergreen Landscapes',
    service: 'Landscaping',
    rating: 4.9,
    reviewsCount: 150,
    description: 'Creative and sustainable garden design & maintenance.',
    longDescription: 'From lush lawns to intricate garden designs, Evergreen Landscapes creates beautiful and sustainable outdoor spaces. Our services include regular maintenance, landscape architecture, and hardscaping. We work with native plants to create eco-friendly gardens that thrive in the local climate.',
    availability: 'Seasonal availability. Main season is March-October, Mon-Sat 8am to 5pm.',
    imageId: 'provider-5',
    heroImageId: 'provider-hero-5',
  },
  {
    id: '6',
    name: 'Pipe Dreams Inc.',
    service: 'Plumbing',
    rating: 4.6,
    reviewsCount: 88,
    description: 'Innovative plumbing solutions for modern homes.',
    longDescription: 'Pipe Dreams Inc. specializes in high-tech plumbing solutions, including tankless water heaters and water filtration systems. We offer reliable repairs and installations with a focus on efficiency and long-term value.',
    availability: 'Monday-Friday 8am-6pm.',
    imageId: 'provider-6',
    heroImageId: 'provider-hero-6',
  }
];

export const reviews: Review[] = [
  { id: '1', providerId: '1', userName: 'Alex Johnson', userImageId: 'user-1', rating: 5, comment: 'AquaFlow was a lifesaver! They fixed my burst pipe in the middle of the night. Very professional and quick.', date: '2024-05-15' },
  { id: '2', providerId: '1', userName: 'Maria Garcia', userImageId: 'user-2', rating: 5, comment: 'Installed our new shower system. The work was clean, and the price was fair. Highly recommend.', date: '2024-05-10' },
  { id: '3', providerId: '2', userName: 'James Smith', userImageId: 'user-3', rating: 5, comment: 'SparkSafe upgraded our entire electrical panel. The team was knowledgeable and very thorough. We feel much safer now.', date: '2024-04-22' },
  { id: '4', providerId: '3', userName: 'Emily White', userImageId: 'user-1', rating: 4, comment: 'Good cleaning service. They missed a few spots, but were happy to correct it. I appreciate the eco-friendly products.', date: '2024-05-18' },
  { id: '5', providerId: '4', userName: 'David Brown', userImageId: 'user-2', rating: 5, comment: 'The paint job on our house exterior is flawless. The team was professional and finished ahead of schedule.', date: '2024-03-30' },
  { id: '6', providerId: '5', userName: 'Sarah Wilson', userImageId: 'user-3', rating: 5, comment: 'Our garden has never looked better! Evergreen did an amazing job with the design and planting.', date: '2024-05-02' },
];

export const bookings: Booking[] = [
  { id: '1', providerId: '2', date: '2024-08-15', time: '10:00 AM', status: 'upcoming' },
  { id: '2', providerId: '5', date: '2024-08-22', time: '2:30 PM', status: 'upcoming' },
  { id: '3', providerId: '1', date: '2024-05-20', time: '9:00 AM', status: 'past' },
  { id: '4', providerId: '3', date: '2024-04-12', time: '1:00 PM', status: 'past' },
];
