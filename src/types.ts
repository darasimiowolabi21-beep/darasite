export interface Project {
  id: string;
  title: string;
  category: 'web' | 'mobile' | 'design' | 'branding';
  description: string;
  fullDetails: string;
  tools: string[];
  image: string;
  link: string;
  github: string;
  results?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  review: string;
  rating: number;
  image: string;
  videoUrl?: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  date: string;
  time: string;
  name: string;
  email: string;
  serviceType: string;
  description: string;
}
