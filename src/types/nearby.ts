export type ScreenId =
  | 'home'
  | 'explore'
  | 'create'
  | 'profile'
  | 'shop-profile'
  | 'story-viewer'
  | 'navigation'
  | 'reserve'
  | 'chat'
  | 'top-rated'
  | 'loyalty'
  | 'shop-manager'
  | 'analytics'
  | 'settings'
  | 'login'
  | 'profile-setup';

export type ShopStatus = 'OPEN' | 'BUSY' | 'CLOSED';
export type AccountMode = 'personal' | 'business';
export type ThemeMode = 'light' | 'dark' | 'custom';

export interface ProductItem {
  id: string;
  shopId: string;
  name: string;
  price: number;
  stock: number;
  image: string;
  listed: boolean;
  showPrice: boolean;
  discountBadge?: string;
}

export interface ShopReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  verified: boolean;
  ownerReply?: string;
  createdAt: string;
}

export interface Shop {
  id: string;
  shopName: string;
  handle: string;
  category: string;
  filterCategory: 'food' | 'electronics' | 'kirana' | 'clothes' | 'medical' | 'salon';
  locality: string;
  city: string;
  state: string;
  country: string;
  address: string;
  openingHours: string;
  weeklyOff: string;
  phone: string;
  distanceM: number;
  etaMin: number;
  rating: number;
  reviewCount: number;
  visitsCount: number;
  status: ShopStatus;
  deliveryEnabled: boolean;
  activeOffer?: string;
  offerExpires?: string;
  bannerUrl: string;
  avatarUrl: string;
  bio: string;
  isFollowing: boolean;
  isPromoted?: boolean;
  pinPosition: { top: string; left: string };
  products: ProductItem[];
  reviews: ShopReview[];
}

export interface StoryItem {
  id: string;
  user: string;
  displayName: string;
  shopId?: string;
  time: string;
  song: string;
  type: 'normal' | 'offer';
  badge?: string;
  validTill?: string;
  isBiz: boolean;
  avatar: string;
  media: string;
  caption?: string;
  liked?: boolean;
}

export interface VideoPost {
  id: string;
  format: 'reel' | 'long';
  title: string;
  shopId: string;
  shopName: string;
  handle: string;
  locationLabel: string;
  category: string;
  avatar: string;
  media: string;
  viewsLabel: string;
  duration?: string;
  hasOffer?: boolean;
  offerLabel?: string;
  liked: boolean;
  saved: boolean;
  likesCount: number;
  comments: { id: string; author: string; text: string; time: string }[];
}

export interface OrderReservation {
  id: string;
  shopId: string;
  shopName: string;
  productId: string;
  productName: string;
  customerName: string;
  quantity: number;
  totalAmount: number;
  mode: 'pickup' | 'delivery';
  paymentMethod?: 'UPI' | 'COD';
  deliveryAddress?: string;
  status: 'PENDING' | 'READY' | 'COMPLETED';
  holdUntil: string;
}

export interface ChatMessage {
  id: string;
  shopId: string;
  sender: 'user' | 'shop';
  text: string;
  time: string;
  hasRouteCard?: boolean;
}

export interface OfferAlert {
  id: string;
  shopId: string;
  badge: string;
  time: string;
  shopName: string;
  text: string;
  avatar: string;
}

export interface CouponItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  shopId: string;
  redeemed: boolean;
}

export interface ProfileNote {
  id: string;
  text: string;
  meta: string;
}

export interface UserProfile {
  fullName: string;
  handle: string;
  phone: string;
  email: string;
  address: string;
  bio: string;
  avatarUrl: string;
  bannerUrl: string;
  stickyNote: string;
  videosCount: number;
  followersLabel: string;
  followingCount: number;
  notes: ProfileNote[];
}

export interface ThemeSettings {
  mode: ThemeMode;
  customBg: string;
  customAccent: string;
}

export interface GlassSettings {
  enabled: boolean;
  alpha: number;
  blur: number;
}
