import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  AccountMode,
  ChatMessage,
  CouponItem,
  GlassSettings,
  OfferAlert,
  OrderReservation,
  ProductItem,
  ScreenId,
  Shop,
  ShopStatus,
  StoryItem,
  ThemeSettings,
  UserProfile,
  VideoPost,
} from '../types/nearby';
import {
  IMAGES,
  INITIAL_ALERTS,
  INITIAL_COUPONS,
  INITIAL_MESSAGES,
  INITIAL_ORDERS,
  INITIAL_SHOPS,
  INITIAL_STORIES,
  INITIAL_USER,
  INITIAL_VIDEOS,
} from '../data/seedData';

interface NearbyState {
  screen: ScreenId;
  history: ScreenId[];
  isAuthenticated: boolean;
  pendingSignup: { role: 'personal' | 'shop'; phone?: string; email?: string; password?: string } | null;
  accountMode: AccountMode;
  activeShopId: string;
  selectedProductId: string;
  activeStoryIndex: number;
  selectedLocation: string;
  selectedRange: string;
  searchScope: 'Local' | 'Global';
  user: UserProfile;
  shops: Shop[];
  stories: StoryItem[];
  videos: VideoPost[];
  orders: OrderReservation[];
  messages: ChatMessage[];
  alerts: OfferAlert[];
  coupons: CouponItem[];
  stampsCount: number;
  theme: ThemeSettings;
  glass: GlassSettings;
  offerAlertsEnabled: boolean;
  liveGpsEnabled: boolean;
  appLanguage: string;
  privacyMode: string;
  toastMessage: string | null;
}

const STORAGE_KEY = 'nearby_app_state_v1';

const DEFAULT_STATE: Omit<NearbyState, 'toastMessage'> = {
  screen: 'home',
  history: [],
  isAuthenticated: true,
  pendingSignup: null,
  accountMode: 'personal',
  activeShopId: 'biz_verma_electronics',
  selectedProductId: 'prod_mixer',
  activeStoryIndex: 1,
  selectedLocation: 'Lajpat Nagar',
  selectedRange: '5 km',
  searchScope: 'Local',
  user: INITIAL_USER,
  shops: INITIAL_SHOPS,
  stories: INITIAL_STORIES,
  videos: INITIAL_VIDEOS,
  orders: INITIAL_ORDERS,
  messages: INITIAL_MESSAGES,
  alerts: INITIAL_ALERTS,
  coupons: INITIAL_COUPONS,
  stampsCount: 4,
  theme: { mode: 'light', customBg: '#09321E', customAccent: '#4f9d5e' },
  glass: { enabled: true, alpha: 0.78, blur: 20 },
  offerAlertsEnabled: true,
  liveGpsEnabled: true,
  appLanguage: 'English / Hinglish',
  privacyMode: 'Public · Everyone can view reels',
};

function loadInitialState(): NearbyState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_STATE,
        ...parsed,
        history: [],
        toastMessage: null,
      };
    }
  } catch {
    // ignore storage errors
  }
  return { ...DEFAULT_STATE, toastMessage: null };
}

interface NearbyContextValue extends NearbyState {
  navigate: (screen: ScreenId, opts?: { shopId?: string; productId?: string; storyIndex?: number }) => void;
  goBack: (fallback?: ScreenId) => void;
  showToast: (msg: string) => void;
  setAccountMode: (mode: AccountMode) => void;
  setActiveShopId: (shopId: string) => void;
  setSelectedLocation: (loc: string) => void;
  setSelectedRange: (range: string) => void;
  setSearchScope: (scope: 'Local' | 'Global') => void;
  toggleVideoLike: (videoId: string) => void;
  toggleVideoSave: (videoId: string) => void;
  addVideoComment: (videoId: string, text: string) => void;
  toggleStoryLike: (storyId: string) => void;
  publishPost: (payload: {
    format: 'reel' | 'long' | 'offer';
    title: string;
    caption: string;
    validTill?: string;
    media?: string;
  }) => void;
  updateShopStatus: (shopId: string, status: ShopStatus) => void;
  toggleShopDelivery: (shopId: string) => void;
  toggleShopFollow: (shopId: string) => void;
  addShopProduct: (shopId: string, name: string, price: number) => void;
  toggleProductListed: (shopId: string, productId: string) => void;
  toggleProductPriceVisible: (shopId: string, productId: string) => void;
  addShopReview: (shopId: string, rating: number, comment: string) => void;
  createReservation: (payload: {
    shopId: string;
    productId: string;
    quantity: number;
    mode: 'pickup' | 'delivery';
    paymentMethod?: 'UPI' | 'COD';
    deliveryAddress?: string;
  }) => OrderReservation;
  updateOrderStatus: (orderId: string, status: OrderReservation['status']) => void;
  sendChatMessage: (shopId: string, text: string) => void;
  redeemCoupon: (couponId: string) => void;
  issueRegularCoupons: (rewardTitle: string) => void;
  updateStickyNote: (note: string) => void;
  addProfileNote: (text: string) => void;
  updateUserVisuals: (updates: Partial<Pick<UserProfile, 'avatarUrl' | 'bannerUrl' | 'fullName' | 'handle' | 'bio' | 'address'>>) => void;
  pinNewBusiness: (name: string, category: string, area: string) => Shop;
  launchAdBoost: (shopId: string, plan: string, radius: string) => void;
  setTheme: (theme: Partial<ThemeSettings>) => void;
  setGlass: (glass: Partial<GlassSettings>) => void;
  setOfferAlertsEnabled: (val: boolean) => void;
  setLiveGpsEnabled: (val: boolean) => void;
  cycleLanguage: () => void;
  cyclePrivacy: () => void;
  startSignup: (pending: NearbyState['pendingSignup']) => void;
  completeLogin: () => void;
  completeProfileSetup: (data: { fullName: string; handle: string; address: string; bio: string; avatarUrl: string }) => void;
  logout: () => void;
  resetAllData: () => void;
}

const NearbyContext = createContext<NearbyContextValue | null>(null);

export const NearbyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<NearbyState>(loadInitialState);

  // Sync theme & liquid glass classes onto documentElement
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.theme.mode === 'dark');
    root.classList.toggle('custom-theme', state.theme.mode === 'custom');
    root.classList.toggle('nearby-liquid-glass', state.glass.enabled);
    root.style.setProperty('--glass-alpha', String(state.glass.alpha));
    root.style.setProperty('--glass-blur', `${state.glass.blur}px`);

    if (state.theme.mode === 'custom') {
      root.style.setProperty('--nearby-custom-bg', state.theme.customBg);
      root.style.setProperty('--nearby-custom-accent', state.theme.customAccent);
    } else {
      root.style.removeProperty('--nearby-custom-bg');
      root.style.removeProperty('--nearby-custom-accent');
    }
  }, [state.theme, state.glass]);

  // Persist to localStorage
  useEffect(() => {
    try {
      const { toastMessage: _t, history: _h, ...serializable } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const showToast = (msg: string) => {
    setState((prev) => ({ ...prev, toastMessage: msg }));
    window.setTimeout(() => {
      setState((prev) => (prev.toastMessage === msg ? { ...prev, toastMessage: null } : prev));
    }, 2600);
  };

  const navigate: NearbyContextValue['navigate'] = (screen, opts) => {
    setState((prev) => ({
      ...prev,
      history: prev.screen === screen ? prev.history : [...prev.history.slice(-15), prev.screen],
      screen,
      activeShopId: opts?.shopId ?? prev.activeShopId,
      selectedProductId: opts?.productId ?? prev.selectedProductId,
      activeStoryIndex: opts?.storyIndex ?? prev.activeStoryIndex,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack: NearbyContextValue['goBack'] = (fallback = 'home') => {
    setState((prev) => {
      if (prev.history.length > 0) {
        const nextHistory = [...prev.history];
        const target = nextHistory.pop()!;
        return { ...prev, screen: target, history: nextHistory };
      }
      return { ...prev, screen: fallback };
    });
  };

  const setAccountMode = (accountMode: AccountMode) => {
    setState((prev) => ({ ...prev, accountMode }));
  };

  const setActiveShopId = (activeShopId: string) => {
    setState((prev) => ({ ...prev, activeShopId }));
  };

  const setSelectedLocation = (selectedLocation: string) => {
    setState((prev) => ({ ...prev, selectedLocation }));
  };

  const setSelectedRange = (selectedRange: string) => {
    setState((prev) => ({
      ...prev,
      selectedRange,
      searchScope: selectedRange === 'Global' ? 'Global' : 'Local',
    }));
  };

  const setSearchScope = (searchScope: 'Local' | 'Global') => {
    setState((prev) => ({ ...prev, searchScope }));
  };

  const toggleVideoLike = (videoId: string) => {
    setState((prev) => ({
      ...prev,
      videos: prev.videos.map((v) =>
        v.id === videoId
          ? {
              ...v,
              liked: !v.liked,
              likesCount: v.liked ? Math.max(0, v.likesCount - 1) : v.likesCount + 1,
            }
          : v
      ),
    }));
  };

  const toggleVideoSave = (videoId: string) => {
    setState((prev) => ({
      ...prev,
      videos: prev.videos.map((v) => (v.id === videoId ? { ...v, saved: !v.saved } : v)),
    }));
  };

  const addVideoComment = (videoId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      videos: prev.videos.map((v) =>
        v.id === videoId
          ? {
              ...v,
              comments: [
                ...v.comments,
                { id: `c_${Date.now()}`, author: prev.user.fullName, text: clean, time: 'Just now' },
              ],
            }
          : v
      ),
    }));
  };

  const toggleStoryLike = (storyId: string) => {
    setState((prev) => ({
      ...prev,
      stories: prev.stories.map((s) => (s.id === storyId ? { ...s, liked: !s.liked } : s)),
    }));
  };

  const publishPost: NearbyContextValue['publishPost'] = ({ format, title, caption, validTill, media }) => {
    setState((prev) => {
      const shop = prev.shops.find((s) => s.id === prev.activeShopId) || prev.shops[0];
      const postMedia = media || shop.bannerUrl || IMAGES.vermaElectronics;
      if (format === 'offer') {
        const newStory: StoryItem = {
          id: `story_${Date.now()}`,
          user: shop.handle,
          displayName: shop.shopName.split(' ')[0],
          shopId: shop.id,
          time: 'Just now',
          song: 'Nearby Local Spotlight',
          type: 'offer',
          badge: 'OFFER',
          validTill: validTill || 'Valid 5 days',
          isBiz: true,
          avatar: shop.avatarUrl,
          media: postMedia,
          caption: caption || title,
        };
        const newAlert: OfferAlert = {
          id: `al_${Date.now()}`,
          shopId: shop.id,
          badge: 'NEW OFFER',
          time: 'Just now',
          shopName: shop.shopName,
          text: `posted "${title}": ${caption}`,
          avatar: shop.avatarUrl,
        };
        return {
          ...prev,
          stories: [newStory, ...prev.stories],
          alerts: [newAlert, ...prev.alerts],
          shops: prev.shops.map((s) =>
            s.id === shop.id ? { ...s, activeOffer: `${title}: ${caption}`, offerExpires: validTill || '5d left' } : s
          ),
          screen: 'home',
        };
      }

      const newVideo: VideoPost = {
        id: `vid_${Date.now()}`,
        format,
        title: title || 'New Local Update',
        shopId: shop.id,
        shopName: shop.shopName,
        handle: shop.handle,
        locationLabel: `${shop.locality} · ${shop.category}`,
        category: shop.category,
        avatar: shop.avatarUrl,
        media: postMedia,
        viewsLabel: '12',
        duration: format === 'reel' ? '00:45' : '03:20',
        hasOffer: true,
        offerLabel: 'NEW',
        liked: false,
        saved: false,
        likesCount: 1,
        comments: [],
      };
      return {
        ...prev,
        videos: [newVideo, ...prev.videos],
        screen: 'home',
      };
    });
    showToast(format === 'offer' ? 'Offer Story published to Map & Feed!' : 'Video published to Nearby Feed!');
  };

  const updateShopStatus = (shopId: string, status: ShopStatus) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) => (s.id === shopId ? { ...s, status } : s)),
    }));
    showToast(`Shop status updated to ${status}`);
  };

  const toggleShopDelivery = (shopId: string) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) => (s.id === shopId ? { ...s, deliveryEnabled: !s.deliveryEnabled } : s)),
    }));
  };

  const toggleShopFollow = (shopId: string) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) => (s.id === shopId ? { ...s, isFollowing: !s.isFollowing } : s)),
    }));
  };

  const addShopProduct = (shopId: string, name: string, price: number) => {
    const cleanName = name.trim();
    if (!cleanName || price <= 0) return;
    const newProd: ProductItem = {
      id: `prod_${Date.now()}`,
      shopId,
      name: cleanName,
      price,
      stock: 5,
      image: IMAGES.mixerProduct,
      listed: true,
      showPrice: true,
    };
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) => (s.id === shopId ? { ...s, products: [newProd, ...s.products] } : s)),
    }));
    showToast(`${cleanName} added to shop catalog`);
  };

  const toggleProductListed = (shopId: string, productId: string) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) =>
        s.id === shopId
          ? {
              ...s,
              products: s.products.map((p) => (p.id === productId ? { ...p, listed: !p.listed } : p)),
            }
          : s
      ),
    }));
  };

  const toggleProductPriceVisible = (shopId: string, productId: string) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) =>
        s.id === shopId
          ? {
              ...s,
              products: s.products.map((p) => (p.id === productId ? { ...p, showPrice: !p.showPrice } : p)),
            }
          : s
      ),
    }));
  };

  const addShopReview = (shopId: string, rating: number, comment: string) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) => {
        if (s.id !== shopId) return s;
        const nextCount = s.reviewCount + 1;
        const nextRating = Number(((s.rating * s.reviewCount + rating) / nextCount).toFixed(1));
        return {
          ...s,
          rating: nextRating,
          reviewCount: nextCount,
          reviews: [
            {
              id: `rev_${Date.now()}`,
              author: prev.user.fullName,
              rating,
              comment: comment.trim() || 'Verified local check-in review.',
              verified: true,
              createdAt: 'Just now',
            },
            ...s.reviews,
          ],
        };
      }),
    }));
    showToast(`Submitted ${rating}★ verified review!`);
  };

  const createReservation: NearbyContextValue['createReservation'] = ({
    shopId,
    productId,
    quantity,
    mode,
    paymentMethod,
    deliveryAddress,
  }) => {
    const shop = state.shops.find((s) => s.id === shopId) || state.shops[0];
    const prod = shop.products.find((p) => p.id === productId) || shop.products[0];
    const order: OrderReservation = {
      id: `ord_${Date.now()}`,
      shopId: shop.id,
      shopName: shop.shopName,
      productId: prod?.id || 'custom',
      productName: prod?.name || 'Catalog Item',
      customerName: state.user.fullName.split(' ')[0],
      quantity,
      totalAmount: (prod?.price || 1899) * quantity,
      mode,
      paymentMethod,
      deliveryAddress,
      status: 'PENDING',
      holdUntil: mode === 'pickup' ? 'Hold for 2h' : 'Within 60 min',
    };
    setState((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
      stampsCount: Math.min(5, prev.stampsCount + 1),
    }));
    showToast(mode === 'pickup' ? 'Reserved for 2h pickup!' : 'Local delivery order placed!');
    return order;
  };

  const updateOrderStatus = (orderId: string, status: OrderReservation['status']) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
    showToast(`Order marked ${status.toLowerCase()}`);
  };

  const sendChatMessage = (shopId: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      shopId,
      sender: 'user',
      text: clean,
      time: nowStr,
    };
    setState((prev) => ({ ...prev, messages: [...prev.messages, userMsg] }));

    // Simulated realistic shopkeeper reply
    window.setTimeout(() => {
      const shop = state.shops.find((s) => s.id === shopId);
      const replyText =
        clean.toLowerCase().includes('delivery')
          ? `Yes! ${shop?.shopName || 'Our shop'} delivers within 2 km in 30–45 minutes.`
          : `Thanks for messaging ${shop?.shopName || 'us'}! Item is ready at the counter — tap Start Route to visit.`;
      setState((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          {
            id: `msg_reply_${Date.now()}`,
            shopId,
            sender: 'shop',
            text: replyText,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            hasRouteCard: true,
          },
        ],
      }));
    }, 600);
  };

  const redeemCoupon = (couponId: string) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.map((c) => (c.id === couponId ? { ...c, redeemed: true } : c)),
    }));
    showToast('QR pass ready for counter scan!');
  };

  const issueRegularCoupons = (rewardTitle: string) => {
    const code = `VIP${Math.floor(100 + Math.random() * 899)}`;
    const shop = state.shops.find((s) => s.id === state.activeShopId) || state.shops[0];
    setState((prev) => ({
      ...prev,
      coupons: [
        {
          id: `cp_${Date.now()}`,
          code,
          title: `${rewardTitle} Regular Reward`,
          subtitle: `${shop.shopName} · Sent to 18 regulars`,
          shopId: shop.id,
          redeemed: false,
        },
        ...prev.coupons,
      ],
    }));
    showToast(`Sent ${rewardTitle} coupon (${code}) to 18 regular customers!`);
  };

  const updateStickyNote = (stickyNote: string) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, stickyNote } }));
    showToast('Sticky note pinned to profile');
  };

  const addProfileNote = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        notes: [{ id: `note_${Date.now()}`, text: clean, meta: 'Saved Note · Just now' }, ...prev.user.notes],
      },
    }));
  };

  const updateUserVisuals: NearbyContextValue['updateUserVisuals'] = (updates) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...updates } }));
  };

  const pinNewBusiness = (name: string, category: string, area: string): Shop => {
    const catMap: Record<string, Shop['filterCategory']> = {
      'Food & Chai': 'food',
      Electronics: 'electronics',
      Kirana: 'kirana',
      Clothes: 'clothes',
      Medical: 'medical',
      Salon: 'salon',
    };
    const locality = area.split(',')[0].trim() || area;
    const newShop: Shop = {
      id: `biz_${Date.now()}`,
      shopName: name.trim(),
      handle: name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'localshop',
      category,
      filterCategory: catMap[category] || 'electronics',
      locality,
      city: area.split(',')[1]?.trim() || 'New Delhi',
      state: 'Delhi NCR',
      country: 'India',
      address: area,
      openingHours: '9:30 AM – 9:30 PM',
      weeklyOff: 'None',
      phone: state.user.phone,
      distanceM: 380,
      etaMin: 4,
      rating: 4.8,
      reviewCount: 1,
      visitsCount: 1,
      status: 'OPEN',
      deliveryEnabled: true,
      activeOffer: 'Grand Opening Offer on Nearby!',
      offerExpires: '7d left',
      bannerUrl: IMAGES.vermaElectronics,
      avatarUrl: IMAGES.avatarShopkeeper,
      bio: `${name.trim()} — newly pinned local business in ${area}.`,
      isFollowing: false,
      pinPosition: { top: '42%', left: '54%' },
      products: [
        {
          id: `prod_${Date.now()}`,
          shopId: `biz_${Date.now()}`,
          name: 'Featured Store Item',
          price: 499,
          stock: 10,
          image: IMAGES.fanProduct,
          listed: true,
          showPrice: true,
        },
      ],
      reviews: [],
    };
    setState((prev) => ({
      ...prev,
      shops: [newShop, ...prev.shops],
      activeShopId: newShop.id,
      accountMode: 'business',
    }));
    showToast(`${newShop.shopName} is now live on Nearby Map!`);
    return newShop;
  };

  const launchAdBoost = (shopId: string, plan: string, radius: string) => {
    setState((prev) => ({
      ...prev,
      shops: prev.shops.map((s) => (s.id === shopId ? { ...s, isPromoted: true } : s)),
    }));
    showToast(`Boost live within ${radius} (${plan})!`);
  };

  const setTheme = (partial: Partial<ThemeSettings>) => {
    setState((prev) => ({ ...prev, theme: { ...prev.theme, ...partial } }));
  };

  const setGlass = (partial: Partial<GlassSettings>) => {
    setState((prev) => ({ ...prev, glass: { ...prev.glass, ...partial } }));
  };

  const setOfferAlertsEnabled = (offerAlertsEnabled: boolean) => {
    setState((prev) => ({ ...prev, offerAlertsEnabled }));
  };

  const setLiveGpsEnabled = (liveGpsEnabled: boolean) => {
    setState((prev) => ({ ...prev, liveGpsEnabled }));
  };

  const cycleLanguage = () => {
    const langs = ['English / Hinglish', 'Hindi (हिन्दी)', 'English (India)'];
    setState((prev) => {
      const idx = langs.indexOf(prev.appLanguage);
      return { ...prev, appLanguage: langs[(idx + 1) % langs.length] };
    });
  };

  const cyclePrivacy = () => {
    const modes = [
      'Public · Everyone can view reels',
      'Followers Only · Local friends only',
      'Private · Approved visitors',
    ];
    setState((prev) => {
      const idx = modes.indexOf(prev.privacyMode);
      return { ...prev, privacyMode: modes[(idx + 1) % modes.length] };
    });
  };

  const startSignup: NearbyContextValue['startSignup'] = (pendingSignup) => {
    setState((prev) => ({ ...prev, pendingSignup, screen: 'profile-setup' }));
  };

  const completeLogin = () => {
    setState((prev) => ({ ...prev, isAuthenticated: true, screen: 'explore' }));
    showToast('Welcome back to Nearby!');
  };

  const completeProfileSetup: NearbyContextValue['completeProfileSetup'] = ({
    fullName,
    handle,
    address,
    bio,
    avatarUrl,
  }) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      accountMode: prev.pendingSignup?.role === 'shop' ? 'business' : 'personal',
      user: {
        ...prev.user,
        fullName,
        handle: handle.replace(/^@/, ''),
        address,
        bio: bio || prev.user.bio,
        avatarUrl: avatarUrl || prev.user.avatarUrl,
        phone: prev.pendingSignup?.phone || prev.user.phone,
        email: prev.pendingSignup?.email || prev.user.email,
      },
      pendingSignup: null,
      screen: 'home',
    }));
    showToast('Profile created! Exploring Nearby.');
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false, screen: 'login', history: [] }));
  };

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState({ ...DEFAULT_STATE, isAuthenticated: false, screen: 'login', toastMessage: 'Account deleted & reset.' });
  };

  return (
    <NearbyContext.Provider
      value={{
        ...state,
        navigate,
        goBack,
        showToast,
        setAccountMode,
        setActiveShopId,
        setSelectedLocation,
        setSelectedRange,
        setSearchScope,
        toggleVideoLike,
        toggleVideoSave,
        addVideoComment,
        toggleStoryLike,
        publishPost,
        updateShopStatus,
        toggleShopDelivery,
        toggleShopFollow,
        addShopProduct,
        toggleProductListed,
        toggleProductPriceVisible,
        addShopReview,
        createReservation,
        updateOrderStatus,
        sendChatMessage,
        redeemCoupon,
        issueRegularCoupons,
        updateStickyNote,
        addProfileNote,
        updateUserVisuals,
        pinNewBusiness,
        launchAdBoost,
        setTheme,
        setGlass,
        setOfferAlertsEnabled,
        setLiveGpsEnabled,
        cycleLanguage,
        cyclePrivacy,
        startSignup,
        completeLogin,
        completeProfileSetup,
        logout,
        resetAllData,
      }}
    >
      {children}
    </NearbyContext.Provider>
  );
};

export function useNearby() {
  const ctx = useContext(NearbyContext);
  if (!ctx) throw new Error('useNearby must be used within NearbyProvider');
  return ctx;
}
