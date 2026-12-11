import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { CouponItem } from '../types/nearby';

const REWARD_OPTIONS = ['₹150 Off', '10% VIP', 'Free Gift'];

export const LoyaltyCouponsScreen: React.FC = () => {
  const {
    shops,
    activeShopId,
    coupons,
    stampsCount,
    redeemCoupon,
    issueRegularCoupons,
    goBack,
  } = useNearby();

  const shop = shops.find((s) => s.id === activeShopId) || shops[0];
  const [mode, setMode] = useState<'customer' | 'shopkeeper'>('customer');
  const [selectedReward, setSelectedReward] = useState(REWARD_OPTIONS[0]);
  const [qrModalCoupon, setQrModalCoupon] = useState<CouponItem | null>(null);

  const handleUseQr = (coupon: CouponItem) => {
    if (!coupon.redeemed) {
      redeemCoupon(coupon.id);
    }
    setQrModalCoupon(coupon);
  };

  return (
    <AppShell activeNav="profile">
      <NearbyHeader
        variant="task"
        showBack
        onBack={() => goBack('profile')}
        title="Loyalty & Coupons"
        subtitle="Rewards for regular visits"
        rightSlot={
          <span className="bg-offer-surface text-on-offer-surface px-3 py-1 rounded-full font-label text-xs font-semibold">
            VIP Pass
          </span>
        }
      />

      <main className="flex-1 flex flex-col gap-5 p-4 pb-8">
        {/* Mode Switcher */}
        <div className="nearby-card border grid grid-cols-2 gap-1 p-1 rounded-2xl shadow-sm">
          <button
            type="button"
            onClick={() => setMode('customer')}
            className={`py-2.5 rounded-xl font-label text-xs font-semibold transition-all ${
              mode === 'customer' ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
            }`}
          >
            My Business Pass
          </button>
          <button
            type="button"
            onClick={() => setMode('shopkeeper')}
            className={`py-2.5 rounded-xl font-label text-xs font-semibold transition-all ${
              mode === 'shopkeeper' ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
            }`}
          >
            Issue to Regulars
          </button>
        </div>

        {mode === 'customer' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Digital VIP Stamp Card */}
            <article className="lg:col-span-5 nearby-gradient rounded-2xl p-5 flex flex-col gap-4 border border-white/20 shadow-md text-white">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <SafeImage
                    src={shop.avatarUrl}
                    alt={shop.shopName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-brand-orange shrink-0"
                  />
                  <div className="min-w-0">
                    <h2 className="font-headline text-base font-bold truncate">
                      {shop.shopName}
                    </h2>
                    <p className="text-xs opacity-80">Regular Pass</p>
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold bg-white/15 px-2.5 py-1 rounded-full tabular-nums shrink-0">
                  {stampsCount}/5
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((slot) => {
                  const earned = slot <= stampsCount;
                  return (
                    <div
                      key={slot}
                      className={`h-11 rounded-xl flex items-center justify-center shadow-sm ${
                        earned
                          ? 'bg-white text-light-primary-container'
                          : 'bg-white/15 border border-white/40 text-white'
                      }`}
                    >
                      <Icon name={earned ? 'check' : 'card_giftcard'} className="text-[20px]" />
                    </div>
                  );
                })}
              </div>

              <p className="text-xs opacity-90">
                {stampsCount >= 5
                  ? 'Reward unlocked! Show this pass at checkout for ₹300 off.'
                  : `${5 - stampsCount} more visit${5 - stampsCount === 1 ? '' : 's'} to unlock ₹300 off on your next purchase!`}
              </p>
            </article>

            {/* Active Shop Coupons */}
            <section className="lg:col-span-7 flex flex-col gap-3">
              <h2 className="font-headline text-sm font-semibold text-white dark:text-dark-on-surface px-1">
                Your Shop Coupons ({coupons.length})
              </h2>

              {coupons.map((cp) => (
                <article
                  key={cp.id}
                  className="nearby-card border rounded-2xl p-4 flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="bg-offer-surface text-on-offer-surface px-2.5 py-0.5 rounded-full font-mono text-xs font-semibold w-fit">
                      {cp.code}
                    </span>
                    <p className="font-headline text-sm font-bold truncate">{cp.title}</p>
                    <p className="text-xs opacity-75 truncate">{cp.subtitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUseQr(cp)}
                    className={`px-3.5 py-2 rounded-xl font-label text-xs font-semibold shrink-0 shadow-sm ${
                      cp.redeemed
                        ? 'bg-offer-surface text-on-offer-surface'
                        : 'nearby-gradient text-white'
                    }`}
                  >
                    {cp.redeemed ? 'QR Ready ✓' : 'Use QR'}
                  </button>
                </article>
              ))}
            </section>
          </div>
        ) : (
          <section className="flex flex-col gap-4 max-w-lg w-full mx-auto">
            <div className="nearby-card border rounded-2xl p-4 flex items-center justify-between shadow-sm">
              <div>
                <p className="font-headline text-base font-bold">18 Regular Customers</p>
                <p className="text-xs opacity-75">Visited 3+ times in last 30 days</p>
              </div>
              <Icon
                name="loyalty"
                className="text-[24px] text-light-primary dark:text-dark-primary"
              />
            </div>

            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-sm font-semibold text-white dark:text-dark-on-surface px-1">
                Choose Reward to Send
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {REWARD_OPTIONS.map((rw) => {
                  const active = selectedReward === rw;
                  return (
                    <button
                      key={rw}
                      type="button"
                      onClick={() => setSelectedReward(rw)}
                      className={`rounded-xl p-3 font-mono text-xs font-semibold tabular-nums transition-all ${
                        active ? 'nearby-gradient text-white shadow-sm' : 'nearby-card border'
                      }`}
                    >
                      {rw}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => issueRegularCoupons(selectedReward)}
              className="w-full nearby-gradient text-white px-4 py-3 rounded-xl font-label text-sm font-semibold shadow-md"
            >
              Send Coupon to 18 Regulars
            </button>
          </section>
        )}
      </main>

      {/* QR Pass Modal */}
      {qrModalCoupon && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQrModalCoupon(null)}
        >
          <div
            className="w-full max-w-xs nearby-card border rounded-2xl p-5 flex flex-col items-center gap-3 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between">
              <span className="bg-offer-surface text-on-offer-surface px-2.5 py-0.5 rounded-full font-mono text-xs font-bold">
                {qrModalCoupon.code}
              </span>
              <button
                type="button"
                onClick={() => setQrModalCoupon(null)}
                aria-label="Close QR pass"
                className="w-8 h-8 rounded-full nearby-card-subtle flex items-center justify-center"
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            </div>

            <div className="w-40 h-40 rounded-2xl bg-white p-3 border border-light-outline-variant flex flex-col items-center justify-center gap-2 text-light-primary-container">
              <Icon name="qr_code_2" className="text-[108px]" />
            </div>

            <div>
              <p className="font-headline text-base font-bold">{qrModalCoupon.title}</p>
              <p className="text-xs opacity-75 mt-0.5">{qrModalCoupon.subtitle}</p>
            </div>

            <p className="text-[11px] font-medium text-verified-teal dark:text-dark-primary">
              Show this QR code at the shop counter to claim.
            </p>
          </div>
        </div>
      )}
    </AppShell>
  );
};
