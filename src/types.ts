export type Language = 'fr' | 'ar';

export interface TranslationSet {
  nav: {
    home: string;
    services: string;
    gallery: string;
    booking: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  services: {
    title: string;
    subtitle: string;
    hair: { title: string; desc: string; price: string };
    facial: { title: string; desc: string; price: string };
    massage: { title: string; desc: string; price: string };
    nails: { title: string; desc: string; price: string };
  };
  booking: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    phone: string;
    service: string;
    date: string;
    time: string;
    submit: string;
    success: string;
    details: string;
    reset: string;
    error: string;
  };
  contact: {
    title: string;
    address: string;
    phone: string;
    whatsapp: string;
    hours: string;
    follow: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    list: Array<{
      name: string;
      text: string;
      rating: number;
    }>;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
}
