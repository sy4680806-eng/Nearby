import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { IMAGES } from '../data/seedData';

const METRICS_BY_RANGE = {
  '7d': { views: '18.4K', routes: '642', offers: '184', dms: '96' },
  '30d': { views: '68.9K', routes: '2,410', offers: '712', dms: '348' },
  month: { views: '42.1K', routes: '1,530', offers: '430', dms: '215' },
};

const RADIUS_OPTIONS = [
  { rad: '2 km', reach: '1.2K – 2.0K' },
  { rad: '5 km', reach: '2.5K – 4.2K' },
  { rad: '10 km', reach: '5.0K – 8.5K' },
];

const PLAN_OPTIONS = ['₹99 · 24h', '₹199 · 3d', '₹499 · 7d'];

export const AnalyticsDashboardScreen: React.FC = () => {
  const { shops, activeShopId, launchAdBoost, goBack } = useNearby();
  const shop = shops.find((s) => s.id === activeShopId) || shops[0];

  const [range, setRange] = useState<'7d' | '30d' | 'month'>('7d');
  const [selectedRadius, setSelectedRadius] = useState(RADIUS_OPTIONS[1]);
  const [selectedPlan, setSelectedPlan] = useState(PLAN_OPTIONS[1]);

  const metrics = METRICS_BY_RANGE[range];

  return (
    <AppShell activeNav="profile">
      <NearbyHeader
        variant="task"
        showBack
        onBack={() => goBack('shop-profile')}
        title="Business Insights"
        subtitle={shop.shopName}
        rightSlot={
          <span className="nearby-gradient text-white px-3 py-1 rounded-full font-label text-xs font-semibold">
            Pro Plan
          </span>
        }
      />

      <main className="flex-1 flex flex-col gap-5 p-4 pb-8">
        {/* Timeframe Filter Chips */}
        <section aria-label="Timeframe" className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(
            [
              { key: '7d', label: 'Last 7 Days' },
              { key: '30d', label: 'Last 30 Days' },
              { key: 'month', label: 'This Month' },
            ] as const
          ).map((item) => {
            const active = range === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setRange(item.key)}
                className={`px-3.5 py-1.5 rounded-full font-label text-xs font-semibold shrink-0 transition-colors ${
                  active
                    ? 'nearby-gradient text-white shadow-sm'
                    : 'nearby-card border'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: 2x2 Key Metrics Grid */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <section className="grid grid-cols-2 gap-3 items-stretch">
              <article className="nearby-card border rounded-2xl p-4 flex flex-col justify-between gap-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs opacity-75">Reel Views</span>
                  <Icon
                    name="play_circle"
                    className="text-[18px] text-light-primary dark:text-dark-primary"
                  />
                </div>
                <p className="font-headline text-2xl font-bold tabular-nums">{metrics.views}</p>
                <span className="font-mono text-xs text-verified-teal dark:text-dark-primary tabular-nums">
                  +24% vs prev
                </span>
              </article>

              <article className="nearby-card border rounded-2xl p-4 flex flex-col justify-between gap-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs opacity-75">Route Clicks</span>
                  <Icon
                    name="directions"
                    className="text-[18px] text-light-primary dark:text-dark-primary"
                  />
                </div>
                <p className="font-headline text-2xl font-bold tabular-nums">{metrics.routes}</p>
                <span className="font-mono text-xs text-verified-teal dark:text-dark-primary tabular-nums">
                  +18% vs prev
                </span>
              </article>

              <article className="nearby-card border rounded-2xl p-4 flex flex-col justify-between gap-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs opacity-75">Offer Claims</span>
                  <Icon
                    name="local_offer"
                    className="text-[18px] text-light-secondary dark:text-dark-primary"
                  />
                </div>
                <p className="font-headline text-2xl font-bold tabular-nums">{metrics.offers}</p>
                <span className="font-mono text-xs text-light-secondary dark:text-dark-primary tabular-nums">
                  20% Diwali
                </span>
              </article>

              <article className="nearby-card border rounded-2xl p-4 flex flex-col justify-between gap-2 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs opacity-75">DM Inquiries</span>
                  <Icon
                    name="chat"
                    className="text-[18px] text-light-primary dark:text-dark-primary"
                  />
                </div>
                <p className="font-headline text-2xl font-bold tabular-nums">{metrics.dms}</p>
                <span className="font-mono text-xs text-verified-teal dark:text-dark-primary tabular-nums">
                  ~5m reply
                </span>
              </article>
            </section>

            {/* Top Performing Content */}
            <section className="flex flex-col gap-2.5">
              <h2 className="font-headline text-sm font-semibold text-white dark:text-dark-on-surface px-1">
                Top Performing Content
              </h2>

              <article className="nearby-card border rounded-2xl p-3 flex items-center gap-3 shadow-sm">
                <SafeImage
                  src={IMAGES.mixerProduct}
                  alt="TurboMix 750W Offer"
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-headline text-sm font-semibold truncate">
                    TurboMix 750W Offer
                  </p>
                  <p className="text-xs opacity-75 tabular-nums">
                    11.2K views · 142 route taps
                  </p>
                </div>
                <span className="bg-offer-surface text-on-offer-surface px-2.5 py-0.5 rounded-full font-label text-xs font-semibold shrink-0">
                  Live
                </span>
              </article>

              <article className="nearby-card border rounded-2xl p-3 flex items-center gap-3 shadow-sm">
                <SafeImage
                  src={IMAGES.vermaElectronics}
                  alt="Budget Fans Tour"
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-headline text-sm font-semibold truncate">
                    Budget Fans Tour
                  </p>
                  <p className="text-xs opacity-75 tabular-nums">
                    7.2K views · 64 DM inquiries
                  </p>
                </div>
                <span className="nearby-card-subtle px-2.5 py-0.5 rounded-full font-label text-xs font-semibold shrink-0">
                  Video
                </span>
              </article>
            </section>
          </div>

          {/* Right Column: Instant Ad Boost */}
          <div className="lg:col-span-6">
            <section className="nearby-gradient rounded-2xl p-5 flex flex-col gap-3.5 shadow-md text-white">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <span className="bg-offer-surface text-on-offer-surface px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold w-fit">
                    INSTANT AD BOOST
                  </span>
                  <h2 className="font-headline text-lg font-bold">Pin Your Shop Top on Map</h2>
                </div>
                <Icon name="trending_up" className="text-[24px]" />
              </div>

              <p className="text-xs opacity-90 leading-relaxed">
                Reach <strong className="font-semibold">{selectedRadius.reach}</strong> local
                shoppers within <strong>{selectedRadius.rad}</strong> via UPI.
              </p>

              <div className="grid grid-cols-3 gap-2">
                {RADIUS_OPTIONS.map((opt) => {
                  const active = selectedRadius.rad === opt.rad;
                  return (
                    <button
                      key={opt.rad}
                      type="button"
                      onClick={() => setSelectedRadius(opt)}
                      className={`py-2 rounded-xl font-label text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-offer-surface text-on-offer-surface'
                          : 'bg-white/15 hover:bg-white/25'
                      }`}
                    >
                      {opt.rad}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {PLAN_OPTIONS.map((plan) => {
                  const active = selectedPlan === plan;
                  return (
                    <button
                      key={plan}
                      type="button"
                      onClick={() => setSelectedPlan(plan)}
                      className={`py-2 rounded-xl font-mono text-xs font-semibold tabular-nums transition-colors ${
                        active
                          ? 'bg-offer-surface text-on-offer-surface'
                          : 'bg-white/15 hover:bg-white/25'
                      }`}
                    >
                      {plan}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => launchAdBoost(shop.id, selectedPlan, selectedRadius.rad)}
                className="w-full bg-white text-light-primary-container px-4 py-3 rounded-xl font-label text-sm font-bold shadow-sm hover:opacity-95 transition-opacity"
              >
                {shop.isPromoted
                  ? 'Boost Live on Map! ✓'
                  : `Launch Boost · ${selectedPlan}`}
              </button>
            </section>
          </div>
        </div>
      </main>
    </AppShell>
  );
};
