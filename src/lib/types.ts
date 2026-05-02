export interface NavLink {
  href: string;
  label: string;
}

export interface MetaItem {
  value: string;
  label: string;
}

export interface Chapter {
  num: string;
  title: string;
  subtitle: string;
  desc: string;
}

export interface ReelItem {
  id: number;
  name: string;
  badge: string;
  duration: string;
}

export interface Offer {
  id: number;
  title: string;
  subtitle: string;
  desc: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  isBestValue?: boolean;
  isDuo?: boolean;
}

export interface OrderFormData {
  color: string;
  color2: string;
  fullName: string;
  phone: string;
  city: string;
  address: string;
  offerId: number;
}
