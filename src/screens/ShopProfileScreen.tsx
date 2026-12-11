import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';

export const ShopProfileScreen: React.FC = () => {
  const {
    shops,
    activeShopId,
    toggleShopFollow,
    addShopReview,
    navigate,
    showToast,
  } = useNearby();

  const shop = shops.find((s) => s.id === activeShopId) || shops[0];
  const [activeTab, setActiveTab] = useState<'catalog' | 'reviews'>('catalog');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  const listedProducts = shop.products.filter((p) => p.listed);

  const statusBadgeStyle =
    shop.status === 'CLOSED'
      ? 'bg-light-error-container text-light-on-error-container'
      : shop.status === 'BUSY'
      ? 'bg-amber-100 text-amber-900'
      : 'bg-verified-teal text-white';

  return (
    <AppShell activeNav="profile">
      <NearbyHeader showBack title="Nearby" />

      <main className="flex-1 flex flex-col gap-4 pb-6">
        {/* Cover Banner + Identity Card */}
        <section className="relative">
          <div className="h-40 lg:h-52 w-full overflow-hidden bg-light-surface-container relative lg:rounded-b-2xl">
            <SafeImage
              src={shop.bannerUrl}
              alt={shop.shopName}
              className="w-full h-full object-cover"
            />
            <div
              className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full shadow-md border border-white/30 ${statusBadgeStyle}`}
            >
              <Icon name="storefront" className="text-[14px]" />
              <span className="font-label text-xs font-semibold tracking-wide">
                {shop.status}
              </span>
            </div>
          </div>

          <div className="px-4 -mt-8 relative z-10">
            <div className="nearby-card border rounded-2xl p-4 shadow-md flex flex-col gap-3.5">
              <div className="flex items-start gap-3">
                <div className="relative shrink-0">
                  <SafeImage
                    src={shop.avatarUrl}
                    alt={shop.shopName}
                    className="w-16 h-16 rounded-full object-cover border-2 border-light-primary-container dark:border-dark-primary"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full nearby-gradient flex items-center justify-center border-2 border-white">
                    <Icon name="business_center" className="text-[12px]" />
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1 min-w-0">
                      <h1 className="font-headline text-[20px] font-bold truncate">
                        {shop.shopName}
                      </h1>
                      <Icon
                        name="verified"
                        filled
                        className="text-[16px] text-light-primary dark:text-dark-primary shrink-0"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleShopFollow(shop.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                          shop.isFollowing
                            ? 'nearby-gradient border-transparent'
                            : 'nearby-card-subtle border-light-outline-variant/60'
                        }`}
                      >
                        {shop.isFollowing ? 'Following ✓' : 'Follow'}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('shop-manager', { shopId: shop.id })}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg nearby-card-subtle text-light-primary dark:text-dark-primary text-xs font-semibold border border-light-outline-variant/50"
                      >
                        <Icon name="tune" className="text-[14px]" />
                        <span>Manage</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                    {shop.category} · {shop.locality}
                  </p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                      {shop.rating.toFixed(1)} ★ ({shop.reviewCount})
                    </span>
                    <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {shop.distanceM} m away
                    </span>
                  </div>
                </div>
              </div>

              {/* Timings & Weekly Off */}
              <div className="flex items-center justify-between text-xs nearby-card-subtle rounded-xl px-3 py-2">
                <span className="text-light-primary dark:text-dark-primary font-semibold">
                  {shop.status === 'CLOSED' ? 'Closed' : 'Open'} · {shop.openingHours}
                </span>
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant font-medium">
                  Weekly Off: {shop.weeklyOff}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('navigation', { shopId: shop.id })}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 nearby-gradient px-3 py-2.5 rounded-xl text-xs font-semibold shadow-sm"
                >
                  <Icon name="directions" className="text-[16px]" />
                  <span>Get directions · {shop.etaMin} min</span>
                </button>
                <a
                  href={`tel:${shop.phone}`}
                  aria-label="Call business"
                  className="w-10 h-10 rounded-xl nearby-card-subtle flex items-center justify-center"
                >
                  <Icon name="call" className="text-[18px]" />
                </a>
                <button
                  type="button"
                  aria-label="Message business"
                  onClick={() => navigate('chat', { shopId: shop.id })}
                  className="w-10 h-10 rounded-xl nearby-card-subtle flex items-center justify-center"
                >
                  <Icon name="chat" className="text-[18px]" />
                </button>
                <button
                  type="button"
                  aria-label="Share business"
                  onClick={() => showToast(`Shared ${shop.shopName} profile`)}
                  className="w-10 h-10 rounded-xl nearby-card-subtle flex items-center justify-center"
                >
                  <Icon name="share" className="text-[18px]" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Active Offer Banner */}
        {shop.activeOffer && (
          <section className="px-4">
            <div className="nearby-gradient rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-sm">
              <div className="flex items-center gap-2">
                <Icon name="local_offer" className="text-[18px]" />
                <span className="text-xs font-semibold">{shop.activeOffer}</span>
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums shrink-0">
                {shop.offerExpires || 'Active'}
              </span>
            </div>
          </section>
        )}

        {/* Catalog & Reviews Tabs */}
        <section className="px-4 flex flex-col gap-3">
          <div
            role="tablist"
            aria-label="Business sections"
            className="grid grid-cols-2 gap-1 nearby-card-subtle p-1 rounded-xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'catalog'}
              onClick={() => setActiveTab('catalog')}
              className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'catalog'
                  ? 'nearby-gradient shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Catalog ({listedProducts.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'reviews'}
              onClick={() => setActiveTab('reviews')}
              className={`py-2 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'reviews'
                  ? 'nearby-gradient shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Reviews ({shop.reviewCount})
            </button>
          </div>

          {activeTab === 'catalog' ? (
            <div className="flex flex-col gap-3">
              {shop.deliveryEnabled && (
                <div className="flex items-center justify-between nearby-card-subtle rounded-xl px-3.5 py-2 border border-light-outline-variant/40">
                  <div className="flex items-center gap-1.5 text-light-primary dark:text-dark-primary">
                    <Icon name="local_shipping" className="text-[16px]" />
                    <span className="text-xs font-semibold">
                      Home Delivery Available · 30 min
                    </span>
                  </div>
                  <span className="text-xs opacity-80 font-medium">Buy Now ON</span>
                </div>
              )}

              {listedProducts.length === 0 ? (
                <div className="nearby-card border rounded-2xl p-6 text-center text-xs opacity-80">
                  No catalog products currently listed. Visit Shop Live Manager to add items.
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {listedProducts.map((prod) => (
                    <article
                      key={prod.id}
                      className="nearby-card border rounded-2xl overflow-hidden shadow-sm flex flex-col"
                    >
                      <SafeImage
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-28 lg:h-36 object-cover"
                      />
                      <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                        <div>
                          <p className="font-headline text-sm font-bold truncate">{prod.name}</p>
                          <p className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary tabular-nums mt-0.5">
                            {prod.showPrice
                              ? `₹${prod.price.toLocaleString('en-IN')}`
                              : 'Ask in Chat'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            navigate('reserve', { shopId: shop.id, productId: prod.id })
                          }
                          className="w-full inline-flex items-center justify-center gap-1 nearby-gradient py-2 rounded-lg text-xs font-semibold"
                        >
                          <Icon name="shopping_bag" className="text-[14px]" />
                          <span>{shop.deliveryEnabled ? 'Buy Now' : 'Reserve'}</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between nearby-card-subtle rounded-xl px-3.5 py-2">
                <span className="text-xs font-semibold text-light-primary dark:text-dark-primary">
                  Verified Visitors Only
                </span>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((v) => !v)}
                  className="text-xs font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline"
                >
                  + Add Review
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addShopReview(shop.id, reviewRating, reviewText);
                    setReviewText('');
                    setShowReviewForm(false);
                  }}
                  className="nearby-card border rounded-2xl p-4 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className={
                          star <= reviewRating ? 'text-brand-orange' : 'opacity-35'
                        }
                      >
                        <Icon name="star" filled={star <= reviewRating} className="text-[24px]" />
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={2}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Share your experience at this shop..."
                    className="w-full nearby-card-subtle rounded-xl p-2.5 text-xs border border-light-outline-variant/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="nearby-gradient py-2 rounded-xl text-xs font-semibold"
                  >
                    Submit Verified Review
                  </button>
                </form>
              )}

              {shop.reviews.length === 0 ? (
                <div className="nearby-card border rounded-2xl p-5 text-center text-xs opacity-75">
                  No visitor reviews yet. Check in and leave the first review!
                </div>
              ) : (
                shop.reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="nearby-card border rounded-2xl p-4 flex flex-col gap-2 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-headline text-sm font-bold">{rev.author}</span>
                        {rev.verified && (
                          <span className="nearby-gradient px-2 py-0.5 rounded-full text-[10px] font-semibold">
                            Verified Visit
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        aria-label="Report review"
                        onClick={() => showToast('Review flagged for moderation')}
                        className="opacity-60 hover:opacity-100"
                      >
                        <Icon name="flag" className="text-[16px]" />
                      </button>
                    </div>
                    <p className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                      {rev.rating.toFixed(1)} ★ · {rev.createdAt}
                    </p>
                    <p className="text-xs opacity-85">{rev.comment}</p>
                    {rev.ownerReply && (
                      <div className="nearby-card-subtle rounded-xl p-2.5 mt-1">
                        <p className="text-[11px] font-semibold text-light-primary dark:text-dark-primary">
                          Owner Reply · {shop.shopName}
                        </p>
                        <p className="text-xs opacity-85 mt-0.5">{rev.ownerReply}</p>
                      </div>
                    )}
                  </article>
                ))
              )}
            </div>
          )}
        </section>
      </main>
    </AppShell>
  );
};
