export type UserRole = "guest" | "user" | "admin";

export interface User {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
}

export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  type: string;
  startDate: string;
  endDate?: string;
  tags: string[];
  notes?: string;
}

export interface NewsItem {
  id: string;
  userId: string;
  title: string;
  source: string;
  url: string;
  summary?: string;
  tags: string[];
  createdAt: string;
}

export type MediaSourceType = "instagram" | "youtube" | "astrobin" | "generic";

export interface MediaPreviewMetadata {
  title?: string;
  thumbnailUrl?: string;
  description?: string;
}

export interface MediaComment {
  id: string;
  userId: string;
  text: string;
  createdAt: string;
}

export interface MediaStarRating {
  id: string;
  userId: string;
  stars: number;
  createdAt: string;
}

export interface MediaPost {
  id: string;
  userId: string;
  sourceType: MediaSourceType;
  sourceUrl: string;
  previewMetadata: MediaPreviewMetadata;
  caption?: string;
  createdAt: string;
  comments: MediaComment[];
  starRatings: MediaStarRating[];
}

export interface WeatherSnapshot {
  id: string;
  userId: string;
  locationName: string;
  lat: number;
  lon: number;
  visibilityIndex: number;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  links: string[];
  createdAt: string;
  updatedAt?: string;
}
