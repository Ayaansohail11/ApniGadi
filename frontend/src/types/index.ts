export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  state?: string;
  favorites: string[];
}

export interface Listing {
  _id: string;
  title: string;
  vehicleType: 'Car' | 'Bike';
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  description: string;
  images: string[];
  location: string;
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  isHotDeal: boolean;
  badges: string[];
  createdBy: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface FilterState {
  vehicleType: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  minMileage: number;
  maxMileage: number;
  sort: string;
}