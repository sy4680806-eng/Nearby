import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';

export const ExploreMapScreen: React.FC = () => {
  const {
    shops,
    stories,
    activeShopId,
    setActiveShopId,
    selectedLocation,
    setSelectedLocation,
    selectedRange,
    setSelectedRange,
    searchScope,
    setSearchScope,
    navigate,
    showToast,
  } = useNearby();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [locSearch, setLocSearch] = useState('');
  const [localArea, setLocalArea] = useState('Nearby');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapFilter, setMapFilter] = useState<'all' | 'offers' | 'open' | 'reels'>('all');
  const [mapView, setMapView] = useState<'pins' | 'gmap'>('pins');

  const selectedShop = shops.find((s) => s.id === activeShopId) || shops[0];

  const filteredShops = shops.filter((s) => {
    if (mapFilter === 'offers') return Boolean(s.activeOffer);
    if (mapFilter === 'open') return s.status === 'OPEN';
    if (mapFilter === 'reels') return s.filterCategory === 'food' || s.filterCategory === 'electronics';
    return true;
  });

  const searchMatches = searchQuery.trim()
    ? shops.filter((s) => {
        const q = searchQuery.trim().toLowerCase();
        return (
          s.shopName.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          s.locality.toLowerCase().includes(q) ||
          s.city.toLowerCase().includes(q)
        );
      })
    : [];

  const presetLocations = [
    { key: 'Lajpat Nagar', label: 'Home · Lajpat Nagar, New Delhi' },
    { key: 'Connaught Place', label: 'Connaught Place · Central Delhi' },
    { key: 'Indiranagar', label: 'Indiranagar · Bengaluru' },
  ].filter((l) => !locSearch.trim() || l.label.toLowerCase().includes(locSearch.toLowerCase()));

  return (
    <AppShell activeNav="explore">
      <NearbyHeader />

      {/* Inline Liquid Glass Change Location & Discovery Range Drawer */}
      {drawerOpen && (
        <section
          aria-label="Change location and discovery range"
          className="mx-4 mt-3 nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[16px] font-bold">Change Location &amp; Range</h2>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="text-xs font-semibold text-light-primary dark:text-dark-primary"
            >
              Done
            </button>
          </div>
          <div className="flex items-center gap-2 nearby-card-subtle rounded-full px-3 py-1.5">
            <Icon name="my_location" className="text-[18px] text-light-primary dark:text-dark-primary" />
            <input
              type="search"
              value={locSearch}
              onChange={(e) => setLocSearch(e.target.value)}
              placeholder="Search area, city, or pincode..."
              aria-label="Search area or city"
              className="w-full bg-transparent border-0 p-0 text-xs focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {['2 km', '5 km', '10 km', 'Global'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setSelectedRange(r)}
                className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                  selectedRange === r
                    ? 'nearby-gradient'
                    : 'nearby-card-subtle text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="flex flex-col divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40">
            {presetLocations.map((loc) => (
              <button
                key={loc.key}
                type="button"
                onClick={() => {
                  setSelectedLocation(loc.key);
                  setDrawerOpen(false);
                  showToast(`Discovery moved to ${loc.key}`);
                }}
                className="py-2.5 flex items-center justify-between text-left"
              >
                <span className="text-xs font-medium">{loc.label}</span>
                {selectedLocation === loc.key ? (
                  <span className="text-xs font-semibold text-verified-teal dark:text-dark-primary">
                    Active
                  </span>
                ) : (
                  <Icon name="chevron_right" className="text-[16px] opacity-60" />
                )}
              </button>
            ))}
          </div>
        </section>
      )}

      <main className="flex-1 flex flex-col gap-4 p-4 lg:p-6">
        {/* Location Picker + Best Rated + Search */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-expanded={drawerOpen}
              className="inline-flex items-center gap-1.5 nearby-card-subtle px-3 py-1.5 rounded-full text-xs font-semibold"
            >
              <Icon name="location_on" className="text-[14px] text-light-primary dark:text-dark-primary" />
              <span>{selectedLocation}</span>
              <span className="opacity-65">· {selectedRange}</span>
              <Icon name="expand_more" className="text-[14px] opacity-70" />
            </button>

            <button
              type="button"
              onClick={() => navigate('top-rated')}
              className="inline-flex items-center gap-1 bg-offer-surface text-on-offer-surface px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
            >
              <Icon name="star" className="text-[14px]" />
              <span>Best Rated</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <form
              role="search"
              onSubmit={(e) => e.preventDefault()}
              className="flex-1 flex items-center gap-2 nearby-card border rounded-full px-4 py-2 shadow-sm"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search shop name in local area or global"
                placeholder={
                  searchScope === 'Global'
                    ? 'Search any shop name globally...'
                    : `Search shop name in ${localArea === 'Nearby' ? selectedLocation : localArea}...`
                }
                className="w-full bg-transparent border-0 p-0 text-xs focus:outline-none"
              />
              <Icon name="search" className="text-[18px] text-light-primary dark:text-dark-primary" />
            </form>

            <button
              type="button"
              onClick={() => setSearchScope(searchScope === 'Local' ? 'Global' : 'Local')}
              className="inline-flex items-center gap-1 nearby-gradient px-3.5 py-2 rounded-full text-xs font-semibold shrink-0 shadow-sm"
            >
              <Icon name="my_location" className="text-[15px]" />
              <span>{searchScope}</span>
            </button>
          </div>

          {searchScope === 'Local' && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {['Nearby', 'Market / Village', 'City', 'State', 'Country'].map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => setLocalArea(area)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 transition-colors ${
                    localArea === area
                      ? 'nearby-gradient'
                      : 'nearby-card border'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          )}

          {searchQuery.trim() && (
            <div className="nearby-card border rounded-xl divide-y divide-light-outline-variant/40 dark:divide-dark-outline-variant/40 shadow-md">
              {searchMatches.length === 0 ? (
                <p className="px-3.5 py-2.5 text-xs opacity-75">
                  No registered shops found matching "{searchQuery}"
                </p>
              ) : (
                searchMatches.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveShopId(s.id);
                      setSearchQuery('');
                    }}
                    className="w-full px-3.5 py-2.5 flex items-center justify-between text-left hover:bg-black/5 dark:hover:bg-white/5"
                  >
                    <div>
                      <p className="font-headline text-xs font-bold">{s.shopName}</p>
                      <p className="text-[11px] opacity-75">
                        {s.locality}, {s.city} · {(s.distanceM / 1000).toFixed(2)} km
                      </p>
                    </div>
                    <span className="font-mono text-xs text-verified-teal dark:text-dark-primary">
                      {s.rating.toFixed(1)} ★
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </section>

        {/* 2-Type Stories Strip */}
        <section aria-label="Nearby stories" className="flex items-start gap-3 overflow-x-auto pb-1 no-scrollbar">
          {stories.slice(0, 5).map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => navigate('story-viewer', { storyIndex: idx })}
              className="flex flex-col items-center gap-1 shrink-0"
            >
              <div
                className={`relative w-14 h-14 rounded-full p-0.5 border-2 bg-white dark:bg-dark-surface ${
                  story.type === 'offer' ? 'border-brand-orange' : 'border-light-primary-container dark:border-dark-primary'
                }`}
              >
                <SafeImage
                  src={story.avatar}
                  alt={story.displayName}
                  className="w-full h-full object-cover rounded-full"
                />
                {story.type === 'offer' && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-light-secondary text-white px-1.5 rounded-sm font-label text-[10px] font-semibold leading-tight">
                    OFFER
                  </span>
                )}
              </div>
              <span className="text-[11px] text-white font-medium">{story.displayName}</span>
            </button>
          ))}
        </section>

        {/* Filter Chips & Shortcuts */}
        <section aria-label="Map filters" className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'all', label: 'All Nearby' },
              { id: 'offers', label: 'Live Offers', icon: 'local_offer' },
              { id: 'open', label: 'Open Now' },
              { id: 'reels', label: 'Reels' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setMapFilter(f.id)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 transition-colors ${
                mapFilter === f.id
                  ? 'nearby-gradient shadow-sm'
                  : 'nearby-card border'
              }`}
            >
              {'icon' in f && f.icon && <Icon name={f.icon} className="text-[14px]" />}
              <span>{f.label}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => navigate('top-rated')}
            className="inline-flex items-center gap-1 nearby-card border px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
          >
            <Icon name="star" className="text-[14px]" />
            <span>Top Rated</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('loyalty')}
            className="inline-flex items-center gap-1 nearby-card border px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
          >
            <Icon name="loyalty" className="text-[14px]" />
            <span>Loyalty</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('reserve', { shopId: selectedShop.id })}
            className="inline-flex items-center gap-1 nearby-card border px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
          >
            <Icon name="shopping_bag" className="text-[14px]" />
            <span>Reserve</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('create')}
            className="inline-flex items-center gap-1 bg-offer-surface text-on-offer-surface px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
          >
            <Icon name="add_circle" className="text-[14px]" />
            <span>Post Reel</span>
          </button>
        </section>

        {/* Map + Selected Shop Split Grid on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Interactive Map Stage */}
          <section className="lg:col-span-7 relative w-full h-72 lg:h-[420px] rounded-2xl border border-white/25 overflow-hidden bg-light-surface-container shadow-md">
            {mapView === 'pins' ? (
              <>
                <SafeImage
                  src={shops[0].bannerUrl ? 'https://lh3.googleusercontent.com/aida/ALJJyrA2zsdIBRW22iOuiRO5YxQKanuuK9z5Wz5LkvxN8DQ5URghhJPwDutSrtepO4lKrjfe39Gfk7QTQZSnbQefmB2eEyzPIssIZXPIgsxBqO6dJcvgSEGGBAhzMHOj58_4cs603-FlsMvVlqaA34ji5on1OpYxBoQiALQhocrwwV7VHJNhGZHR0XfUzA7wqubZGt0znZdEbqt8C9rThdFW3PMVNJYXkTkFDg_AY7qa-GCpiX3Ta69pJD5bm_zr_tA' : ''}
                  alt={`${selectedLocation} neighborhood map`}
                  className="w-full h-full object-cover"
                />
                {/* Current User Location */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-light-primary-container border-2 border-white flex items-center justify-center shadow-md">
                  <div className="w-2 h-2 rounded-full bg-dark-primary" />
                </div>

                {/* Shop Map Pins */}
                {filteredShops.map((shop) => {
                  const isSelected = shop.id === selectedShop.id;
                  return (
                    <button
                      key={shop.id}
                      type="button"
                      onClick={() => setActiveShopId(shop.id)}
                      style={{ top: shop.pinPosition.top, left: shop.pinPosition.left }}
                      className={`absolute inline-flex items-center gap-1 px-2.5 py-1 rounded-full border-2 border-white font-label text-xs font-semibold shadow-md transition-transform ${
                        isSelected
                          ? 'bg-light-secondary text-white scale-110 z-10'
                          : 'nearby-card text-light-on-surface dark:text-dark-on-surface hover:scale-105'
                      }`}
                    >
                      <Icon
                        name={
                          shop.filterCategory === 'food'
                            ? 'play_circle'
                            : shop.filterCategory === 'kirana'
                            ? 'shopping_basket'
                            : 'storefront'
                        }
                        className="text-[14px]"
                      />
                      <span>
                        {shop.id === 'biz_verma_electronics' && shop.activeOffer
                          ? '20% OFF'
                          : shop.shopName.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </>
            ) : (
              <iframe
                title="Google Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  selectedLocation + ', India'
                )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full border-0"
              />
            )}

            {/* Map Mode Toggle */}
            <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 nearby-card border rounded-full p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setMapView('pins')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                  mapView === 'pins' ? 'nearby-gradient' : ''
                }`}
              >
                Nearby Pins
              </button>
              <button
                type="button"
                onClick={() => setMapView('gmap')}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                  mapView === 'gmap' ? 'nearby-gradient' : ''
                }`}
              >
                Google Map
              </button>
            </div>

            <button
              type="button"
              aria-label="Center map on location"
              onClick={() => showToast(`Centered on ${selectedLocation}`)}
              className="absolute bottom-3 right-3 z-10 w-9 h-9 nearby-card border rounded-full flex items-center justify-center shadow-sm"
            >
              <Icon name="my_location" className="text-[18px]" />
            </button>
          </section>

          {/* Selected Shop Quick Card */}
          <article className="lg:col-span-5 w-full nearby-card border rounded-2xl p-4 flex flex-col gap-3.5 shadow-md">
            <header className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <SafeImage
                  src={selectedShop.bannerUrl}
                  alt={selectedShop.shopName}
                  className="w-14 h-14 rounded-xl object-cover border border-light-outline-variant/40 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h2 className="font-headline text-[16px] font-bold">{selectedShop.shopName}</h2>
                    <Icon
                      name="verified"
                      filled
                      className="text-[16px] text-verified-teal dark:text-dark-primary"
                    />
                  </div>
                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {selectedShop.status} · {selectedShop.openingHours} · {selectedShop.distanceM} m
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs font-semibold text-verified-teal dark:text-dark-primary tabular-nums shrink-0">
                {selectedShop.rating.toFixed(1)} ★
              </span>
            </header>

            {selectedShop.activeOffer && (
              <div className="flex items-center justify-between gap-2 bg-offer-surface text-on-offer-surface px-3 py-2 rounded-xl">
                <span className="text-xs font-semibold">{selectedShop.activeOffer}</span>
                <span className="font-mono text-xs font-semibold tabular-nums shrink-0">
                  {selectedShop.offerExpires || 'Active'}
                </span>
              </div>
            )}

            <footer className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate('navigation', { shopId: selectedShop.id })}
                className="flex-1 inline-flex items-center justify-center gap-1.5 nearby-gradient px-3 py-2.5 rounded-xl text-xs font-semibold shadow-sm"
              >
                <Icon name="directions" className="text-[18px]" />
                <span className="tabular-nums">Route · {selectedShop.etaMin} min</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('shop-profile', { shopId: selectedShop.id })}
                className="inline-flex items-center justify-center nearby-card-subtle border border-light-outline-variant/40 px-4 py-2.5 rounded-xl text-xs font-semibold"
              >
                Visit Business
              </button>
            </footer>

            {/* Desktop Quick Shop Selector List */}
            <div className="hidden lg:flex flex-col gap-1.5 pt-2 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
              <p className="text-[11px] font-semibold opacity-70">More Nearby Shops</p>
              <div className="grid grid-cols-1 gap-1.5 max-h-40 overflow-y-auto">
                {filteredShops
                  .filter((s) => s.id !== selectedShop.id)
                  .slice(0, 3)
                  .map((shop) => (
                    <button
                      key={shop.id}
                      type="button"
                      onClick={() => setActiveShopId(shop.id)}
                      className="flex items-center justify-between p-2 rounded-lg nearby-card-subtle text-left hover:opacity-90"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold truncate">{shop.shopName}</p>
                        <p className="text-[11px] opacity-75 truncate">
                          {shop.category} · {shop.distanceM} m
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-verified-teal dark:text-dark-primary">
                        {shop.rating.toFixed(1)} ★
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          </article>
        </div>
      </main>
    </AppShell>
  );
};
