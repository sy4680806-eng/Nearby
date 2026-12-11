import React, { useRef, useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { IMAGES } from '../data/seedData';

const MEDIA_PRESETS = [
  { label: 'Shop Offer', url: IMAGES.vermaElectronics },
  { label: 'Chai Reel', url: IMAGES.chaiReel },
  { label: 'Fresh Mart', url: IMAGES.freshMart },
  { label: 'Mixer Deal', url: IMAGES.mixerProduct },
  { label: 'Ceiling Fan', url: IMAGES.fanProduct },
];

export const CreatePostScreen: React.FC = () => {
  const { shops, activeShopId, publishPost, goBack, showToast } = useNearby();
  const activeShop = shops.find((s) => s.id === activeShopId) || shops[0];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [format, setFormat] = useState<'reel' | 'long' | 'offer'>('offer');
  const [mediaIndex, setMediaIndex] = useState(0);
  const [customMedia, setCustomMedia] = useState<string | null>(null);
  const [title, setTitle] = useState('Diwali Flash Sale');
  const [caption, setCaption] = useState(
    'Flat 20% Off on Ceiling Fans & Mixers! Valid for walk-in customers.'
  );
  const [durationMode, setDurationMode] = useState<'date' | 'days'>('date');
  const [endDate, setEndDate] = useState('2026-12-14');
  const [daysCount, setDaysCount] = useState(5);

  const shopProducts = activeShop.products.filter((p) => p.listed);
  const [selectedProdIdx, setSelectedProdIdx] = useState(0);
  const taggedProduct = shopProducts[selectedProdIdx] || activeShop.products[0];

  const currentMedia = customMedia || MEDIA_PRESETS[mediaIndex].url;

  const badgeText =
    format === 'offer'
      ? 'OFFER STORY'
      : format === 'reel'
      ? 'SHORT REEL · 45s'
      : 'LONG VIDEO';

  const autoRemoveText = (() => {
    if (durationMode === 'days') {
      return `Will be removed automatically after ${Math.max(1, daysCount)} days`;
    }
    if (!endDate) return 'Will be removed automatically on 14 Dec';
    const dt = new Date(`${endDate}T00:00:00`);
    const label = Number.isNaN(dt.getTime())
      ? '14 Dec'
      : dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    return `Will be removed automatically on ${label}`;
  })();

  const handleCycleMedia = () => {
    setCustomMedia(null);
    const next = (mediaIndex + 1) % MEDIA_PRESETS.length;
    setMediaIndex(next);
    showToast(`Switched preview to ${MEDIA_PRESETS[next].label}`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === 'string') {
        setCustomMedia(ev.target.result);
        showToast('Custom photo loaded');
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = () => {
    const cleanTitle = title.trim() || 'New Local Update';
    const cleanCaption = caption.trim() || 'Check out this live offer at our neighborhood shop!';
    const validTill =
      durationMode === 'days'
        ? `Valid ${Math.max(1, daysCount)} days`
        : `Until ${endDate || '14 Dec'}`;

    publishPost({
      format,
      title: cleanTitle,
      caption: cleanCaption,
      validTill,
      media: currentMedia,
    });
  };

  return (
    <AppShell activeNav="create" hideBottomNav>
      <NearbyHeader
        variant="task"
        showBack
        onBack={() => goBack('home')}
        title="Create Post"
        subtitle={`Posting as ${activeShop.shopName}`}
        rightSlot={
          <span className="bg-offer-surface text-on-offer-surface px-3 py-1 rounded-full font-label text-xs font-semibold">
            Shop Mode
          </span>
        }
      />

      <main className="flex-1 flex flex-col gap-5 p-4 pb-28 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Format + Media Preview */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <section className="flex flex-col gap-2">
              <h2 className="font-headline text-base font-semibold text-white dark:text-dark-on-surface">
                Post Format
              </h2>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setFormat('reel')}
                  className={`rounded-xl p-3 flex flex-col items-center gap-1 transition-all ${
                    format === 'reel'
                      ? 'nearby-card border-2 border-brand-orange shadow-md'
                      : 'nearby-card border opacity-90 hover:opacity-100'
                  }`}
                >
                  <Icon name="bolt" className="text-[22px] text-light-primary dark:text-dark-primary" />
                  <span className="font-label text-xs font-semibold">Short Reel</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormat('long')}
                  className={`rounded-xl p-3 flex flex-col items-center gap-1 transition-all ${
                    format === 'long'
                      ? 'nearby-card border-2 border-brand-orange shadow-md'
                      : 'nearby-card border opacity-90 hover:opacity-100'
                  }`}
                >
                  <Icon
                    name="play_circle"
                    className="text-[22px] text-light-primary dark:text-dark-primary"
                  />
                  <span className="font-label text-xs font-semibold">Long Video</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFormat('offer')}
                  className={`rounded-xl p-3 flex flex-col items-center gap-1 transition-all ${
                    format === 'offer'
                      ? 'bg-offer-surface text-on-offer-surface border-2 border-brand-orange shadow-md'
                      : 'nearby-card border opacity-90 hover:opacity-100'
                  }`}
                >
                  <Icon name="local_offer" className="text-[22px]" />
                  <span className="font-label text-xs font-semibold">Offer Story</span>
                </button>
              </div>
            </section>

            {/* Media Preview Card */}
            <section className="relative w-full h-56 lg:h-64 rounded-2xl overflow-hidden border border-white/25 bg-light-surface-container shadow-md">
              <SafeImage
                src={currentMedia}
                alt="Selected shop offer media"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="nearby-gradient text-white px-3 py-1 rounded-full font-label text-xs font-semibold shadow-sm">
                  {badgeText}
                </span>
              </div>
              <div className="absolute bottom-3 right-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 nearby-card px-3 py-1.5 rounded-full border text-xs font-semibold shadow-sm"
                >
                  <Icon name="upload" className="text-[15px]" />
                  <span>Upload</span>
                </button>
                <button
                  type="button"
                  onClick={handleCycleMedia}
                  className="inline-flex items-center gap-1.5 nearby-card px-3 py-1.5 rounded-full border text-xs font-semibold shadow-sm"
                >
                  <Icon name="photo_camera" className="text-[15px]" />
                  <span>Change Media</span>
                </button>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </section>
          </div>

          {/* Right Column: Fields, Duration Picker, Tags */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
              <div className="flex flex-col gap-1">
                <label htmlFor="offer-title" className="font-headline text-sm font-semibold">
                  {format === 'offer' ? 'Story Title' : 'Video Title'}
                </label>
                <input
                  id="offer-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a catchy headline..."
                  className="w-full nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant rounded-xl px-3.5 py-2.5 text-sm focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="post-caption" className="font-headline text-sm font-semibold">
                  {format === 'offer' ? 'Offer / Closure Text' : 'Caption & Details'}
                </label>
                <textarea
                  id="post-caption"
                  rows={3}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Share offer details, timings, or stock updates..."
                  className="w-full nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
              </div>
            </section>

            {/* 2-Type Story Duration Picker */}
            {format === 'offer' && (
              <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-sm font-semibold">Duration Picker</h2>
                  <span className="font-label text-xs font-semibold text-light-primary dark:text-dark-primary">
                    Offer / Closure
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDurationMode('date')}
                    className={`px-3 py-2 rounded-full font-label text-xs font-semibold transition-colors ${
                      durationMode === 'date'
                        ? 'nearby-gradient text-white shadow-sm'
                        : 'nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    Until offer ends
                  </button>
                  <button
                    type="button"
                    onClick={() => setDurationMode('days')}
                    className={`px-3 py-2 rounded-full font-label text-xs font-semibold transition-colors ${
                      durationMode === 'days'
                        ? 'nearby-gradient text-white shadow-sm'
                        : 'nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    Number of days
                  </button>
                </div>

                {durationMode === 'date' ? (
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <label htmlFor="end-date-input" className="text-xs opacity-80">
                      End Date
                    </label>
                    <input
                      id="end-date-input"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant rounded-lg px-2.5 py-1.5 text-xs font-mono"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 pt-1">
                    <label htmlFor="days-count-input" className="text-xs opacity-80">
                      Days
                    </label>
                    <input
                      id="days-count-input"
                      type="number"
                      min={1}
                      max={30}
                      value={daysCount}
                      onChange={(e) => setDaysCount(Number(e.target.value) || 1)}
                      className="w-24 nearby-card-subtle border border-light-outline-variant dark:border-dark-outline-variant rounded-lg px-2.5 py-1.5 text-xs font-mono tabular-nums"
                    />
                  </div>
                )}

                <p className="text-xs font-medium text-light-primary dark:text-dark-primary">
                  {autoRemoveText}
                </p>
              </section>
            )}

            {/* Location Tag + Catalog Product Link */}
            <section className="nearby-card border rounded-2xl divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant shadow-sm">
              <div className="p-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    name="location_on"
                    className="text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-sm font-semibold">Location Tag</p>
                    <p className="text-xs opacity-75 truncate">{activeShop.address}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-verified-teal dark:text-dark-primary shrink-0">
                  Pinned
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (shopProducts.length > 1) {
                    setSelectedProdIdx((prev) => (prev + 1) % shopProducts.length);
                  }
                }}
                className="w-full p-3.5 flex items-center justify-between gap-2 text-left hover:opacity-90"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    name="shopping_bag"
                    className="text-[20px] text-light-secondary dark:text-dark-primary shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-sm font-semibold">Tag Catalog Product</p>
                    <p className="text-xs opacity-75 truncate tabular-nums">
                      {taggedProduct
                        ? `${taggedProduct.name} · ₹${taggedProduct.price.toLocaleString('en-IN')}`
                        : 'Tap to cycle shop catalog'}
                    </p>
                  </div>
                </div>
                <Icon name="chevron_right" className="text-[18px] opacity-60 shrink-0" />
              </button>
            </section>

            {/* Desktop Inline Publish CTA */}
            <div className="hidden lg:block pt-2">
              <button
                type="button"
                onClick={handlePublish}
                className="w-full inline-flex items-center justify-center gap-2 nearby-gradient text-white px-5 py-3.5 rounded-xl font-label text-sm font-semibold shadow-md"
              >
                <Icon name="publish" className="text-[18px]" />
                <span>Publish to Map & Feed</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Fixed Bottom Publish Bar */}
      <footer className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] nearby-bottom-nav border-t z-30 p-4">
        <button
          type="button"
          onClick={handlePublish}
          className="w-full inline-flex items-center justify-center gap-2 nearby-gradient text-white px-4 py-3 rounded-xl font-label text-sm font-semibold shadow-md"
        >
          <Icon name="publish" className="text-[18px]" />
          <span>Publish to Map & Feed</span>
        </button>
      </footer>
    </AppShell>
  );
};
