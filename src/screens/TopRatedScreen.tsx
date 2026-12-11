import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';

export const TopRatedScreen: React.FC = () => {
  const { shops, addShopReview, navigate } = useNearby();

  const [locScope, setLocScope] = useState<'city' | 'state' | 'country' | 'global'>('city');
  const [category, setCategory] = useState<string>('all');
  const [selectedStars, setSelectedStars] = useState(4);
  const [reviewComment, setReviewComment] = useState('');

  const scopeLabels = {
    city: 'City · New Delhi',
    state: 'State · Delhi NCR',
    country: 'Country · India',
    global: 'Global · Top Picks',
  };

  const scopeSpotlights = {
    city: { name: 'Sharma Chai & Snacks', meta: '300 m · New Delhi · Open till 11 PM', rating: '4.9 ★', visits: '312 visits' },
    state: { name: "Haldiram's Chandni Chowk", meta: 'Delhi NCR · Famous Sweets & Food', rating: '4.9 ★', visits: '2.4K visits' },
    country: { name: 'MTR 1924 Heritage Tiffin', meta: 'India #1 Food · Bengaluru', rating: '4.9 ★', visits: '8.9K visits' },
    global: { name: 'Tsukiji Ramen House', meta: 'Global #1 Food · Tokyo, Japan', rating: '4.9 ★', visits: '14K visits' },
  };

  const rankedShops = [...shops]
    .sort((a, b) => b.rating - a.rating)
    .filter((s) => {
      if (category === 'all') return true;
      if (category === 'offers') return Boolean(s.activeOffer);
      return s.filterCategory === category;
    });

  const spotlight = scopeSpotlights[locScope];

  const categories = [
    { id: 'all', label: 'All Businesses' },
    { id: 'offers', label: 'Live Offers Only', icon: 'local_offer' },
    { id: 'food', label: 'Food & Chai' },
    { id: 'electronics', label: 'Electronics' },
    { id: 'kirana', label: 'Kirana' },
    { id: 'clothes', label: 'Clothes' },
    { id: 'medical', label: 'Medical' },
    { id: 'salon', label: 'Salon' },
  ];

  return (
    <AppShell hideBottomNav>
      <NearbyHeader
        variant="task"
        showBack
        title="Best Rated Stores"
        subtitle="Lajpat Nagar · Verified Visits"
        rightSlot={
          <span className="bg-offer-surface text-on-offer-surface px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            Verified
          </span>
        }
      />

      <main className="flex-1 flex flex-col gap-4 p-4 lg:p-6">
        {/* Location Scope Picker */}
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white/80">Best Rated In</span>
            <span className="text-xs font-semibold text-white">{scopeLabels[locScope]}</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {(['city', 'state', 'country', 'global'] as const).map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => setLocScope(sc)}
                className={`py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${
                  locScope === sc ? 'nearby-gradient shadow-sm' : 'nearby-card border'
                }`}
              >
                {sc}
              </button>
            ))}
          </div>
        </section>

        {/* Category Chips */}
        <section className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                category === cat.id ? 'nearby-gradient shadow-sm' : 'nearby-card border'
              }`}
            >
              {cat.icon && <Icon name={cat.icon} className="text-[14px]" />}
              <span>{cat.label}</span>
            </button>
          ))}
        </section>

        {/* #1 Best Store Spotlight */}
        <section className="nearby-card border-2 border-light-primary-container/70 rounded-2xl p-4 flex flex-col gap-3.5 shadow-md">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              <SafeImage
                src={shops[1]?.bannerUrl || shops[0].bannerUrl}
                alt={spotlight.name}
                className="w-14 h-14 rounded-xl object-cover border border-light-outline-variant/40 shrink-0"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="bg-light-secondary text-white px-2 py-0.5 rounded-full text-[11px] font-semibold">
                    #1 BEST
                  </span>
                  <Icon
                    name="verified"
                    filled
                    className="text-[16px] text-verified-teal dark:text-dark-primary"
                  />
                </div>
                <h2 className="font-headline text-base font-bold mt-1">{spotlight.name}</h2>
                <p className="text-xs opacity-75">{spotlight.meta}</p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="font-headline text-xl font-bold text-verified-teal dark:text-dark-primary tabular-nums">
                {spotlight.rating}
              </p>
              <p className="font-mono text-xs opacity-75 tabular-nums">{spotlight.visits}</p>
            </div>
          </div>

          <div className="nearby-card-subtle rounded-xl p-3 flex flex-col gap-1.5">
            {[
              { label: '5★', pct: '88%', width: 'w-11/12' },
              { label: '4★', pct: '10%', width: 'w-2/12' },
              { label: '3★', pct: '2%', width: 'w-1/12' },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-2">
                <span className="font-mono text-xs w-6 tabular-nums">{row.label}</span>
                <div className="flex-1 h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                  <div className={`h-full ${row.width} nearby-gradient rounded-full`} />
                </div>
                <span className="font-mono text-xs opacity-75 tabular-nums">{row.pct}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Ranked Stores List */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
          {rankedShops.map((shop, idx) => (
            <button
              key={shop.id}
              type="button"
              onClick={() => navigate('shop-profile', { shopId: shop.id })}
              className="nearby-card border rounded-2xl p-3.5 flex items-center justify-between gap-3 text-left hover:scale-[1.01] transition-transform"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs font-bold text-light-primary dark:text-dark-primary tabular-nums">
                  #{idx + 1}
                </span>
                <SafeImage
                  src={shop.bannerUrl}
                  alt={shop.shopName}
                  className="w-12 h-12 rounded-xl object-cover border border-light-outline-variant/40 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-headline text-sm font-bold truncate">{shop.shopName}</p>
                  <p className="text-xs opacity-75 truncate tabular-nums">
                    {shop.distanceM} m · {shop.reviewCount} verified reviews
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-bold text-verified-teal dark:text-dark-primary tabular-nums shrink-0">
                {shop.rating.toFixed(1)} ★
              </span>
            </button>
          ))}
        </section>

        {/* Rate a Visited Store */}
        <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-base font-bold">Rate Your Recent Visit</h2>
            <span className="nearby-card-subtle text-verified-teal dark:text-dark-primary px-2.5 py-0.5 rounded-full text-xs font-semibold">
              Checked In
            </span>
          </div>
          <p className="text-xs opacity-80">Checked in at Verma Electronics today.</p>

          <div className="flex items-center gap-2" role="radiogroup" aria-label="Star rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`${star} stars`}
                onClick={() => setSelectedStars(star)}
                className={star <= selectedStars ? 'text-brand-orange' : 'opacity-30'}
              >
                <Icon name="star" filled={star <= selectedStars} className="text-[28px]" />
              </button>
            ))}
          </div>

          <input
            type="text"
            value={reviewComment}
            onChange={(e) => setReviewComment(e.target.value)}
            placeholder="Optional short note about your visit..."
            className="w-full nearby-card-subtle rounded-xl px-3 py-2 text-xs border border-light-outline-variant/40 focus:outline-none"
          />

          <button
            type="button"
            onClick={() => {
              addShopReview('biz_verma_electronics', selectedStars, reviewComment);
              setReviewComment('');
            }}
            className="w-full nearby-gradient py-2.5 rounded-xl text-xs font-semibold shadow-sm"
          >
            Submit {selectedStars}★ Verified Review
          </button>
        </section>
      </main>
    </AppShell>
  );
};
