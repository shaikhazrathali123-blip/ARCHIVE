export type PosterCategory = 
  | 'All'
  | 'Cars' 
  | 'Anime'


export type AspectRatio = 'All' | '3:4 Portrait' | '1:1 Square' | '16:9 Cinema';

export type PosterSize = {
  id: string;
  label: string;
  dimensions: string;
  priceDelta: number;
};

export type FrameOption = {
  id: string;
  name: string;
  color: string;
  borderStyle: string;
  price: number;
  description: string;
};

export type PaperFinish = {
  id: string;
  name: string;
  weight: string;
  price: number;
  description: string;
};

export interface Poster {
  id: string;
  title: string;
  category: PosterCategory;
  basePrice: number;
  imageUrl1: string;
  imageUrl2: string;
  imageUrl3: string;
  isNew?: boolean;
  isLimited?: boolean;
}

export interface CartItem {
  id: string; // unique cart item id
  poster: Poster;
  size: PosterSize;
  frame: FrameOption;
  paper: PaperFinish;
  isDigitalOnly: boolean;
  quantity: number;
  totalUnitPrice: number;
}

export interface FilterState {
  category: PosterCategory;
  aspectRatio: AspectRatio;
  maxPrice: number;
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest';
  onlyLimited: boolean;
}

export interface CheckoutDetails {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  paymentMethod: 'apple-pay' | 'card' | 'crypto';
  cardNumber?: string;
  cardExp?: string;
  cardCvc?: string;
  saveInformation: boolean;
  includeDigitalMaster: boolean;
}

export interface OrderConfirmation {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  shippingAddress: string;
  totalAmount: number;
  digitalDownloadKey: string;
  trackingNumber: string;
  estimatedDelivery: string;
}
