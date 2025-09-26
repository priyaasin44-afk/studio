import type { LucideIcon } from "lucide-react";

export type ServiceCategory = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  href: string;
};

export type Provider = {
  id: string;
  name: string;
  service: string;
  rating: number;
  reviewsCount: number;
  description: string;
  longDescription: string;
  availability: string;
  imageId: string;
  heroImageId: string;
};

export type Review = {
  id: string;
  providerId: string;
  userName: string;
  userImageId: string;
  rating: number;
  comment: string;
  date: string;
};

export type Booking = {
  id: string;
  providerId: string;
  date: string;
  time: string;
  status: 'upcoming' | 'past';
};
