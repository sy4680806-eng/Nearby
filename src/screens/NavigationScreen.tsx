import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { IMAGES } from '../data/seedData';

export const NavigationScreen: React.FC = () => {
  const { shops, activeShopId, goBack } = useNearby();
  const shop = shops.find((s) => s.id === activeShopId) || shops[0];

  const [mode, setMode] = useState<'walk' | 'bike' | 'car'>('walk');
  const [gmapActive, setGmapActive] = useState(false);

  const etaByMode = {
    walk: { eta: `${shop.etaMin} min`, dist: `${shop.distanceM} m` },
    bike: { eta: `${Math.max(1, Math.round(shop.etaMin / 2))} min`, dist: `${shop.distanceM + 70} m` },
    car: { eta: `${Math.max(2, Math.round(shop.etaMin * 0.75))} min`, dist: `${shop.distanceM + 200} m` },
  }[mode];

  return (
    <AppShell hideChrome>
      <div className="min-h-screen w-full max-w-[430px] lg:max-w-3xl mx-auto flex flex-col justify-between bg-light-surface dark:bg-dark-surface lg:my-4 lg:rounded-3xl lg:overflow-hidden lg:shadow-2xl border border-white/15">
        {/* Turn-by-Turn Top Instruction Banner */}
        <header className="sticky top-0 z-30 nearby-gradient p-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Icon name="turn_right" className="text-[28px]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-mono text-xs font-semibold opacity-90 tabular-nums">120 m</p>
            <h1 className="font-headline text-base font-bold truncate">
              Turn right onto {shop.address.split(',')[0]}
            </h1>
          </div>
        </header>

        {/* Map Route Stage */}
        <main className="flex-1 relative min-h-[500px] bg-light-surface-container overflow-hidden">
          {!gmapActive ? (
            <>
              <SafeImage
                src={IMAGES.mapBg}
                alt={`Live route map to ${shop.shopName}`}
                className="w-full h-full min-h-[500px] object-cover"
              />
              <svg
                viewBox="0 0 390 540"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M 195 430 L 195 250 L 295 250 L 295 140"
                  fill="none"
                  stroke="#0F5132"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 195 430 L 195 250 L 295 250 L 295 140"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Current Position */}
              <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full nearby-gradient border-2 border-white flex items-center justify-center shadow-lg">
                <Icon name="navigation" className="text-[16px]" />
              </div>

              {/* Destination Shop Pin */}
              <div className="absolute top-24 right-12 inline-flex items-center gap-1.5 bg-light-secondary text-white px-3 py-1.5 rounded-full border-2 border-white text-xs font-semibold shadow-lg">
                <Icon name="storefront" className="text-[14px]" />
                <span>{shop.shopName.split(' ')[0]}</span>
              </div>
            </>
          ) : (
            <iframe
              title="Google Maps Route"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                shop.address
              )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full min-h-[500px] border-0"
            />
          )}

          {/* Travel Mode Switcher */}
          <div className="absolute top-4 left-4 z-10 flex items-center gap-1 nearby-card border rounded-full p-1 shadow-md">
            {(
              [
                { id: 'walk', label: 'Walk', icon: 'directions_walk' },
                { id: 'bike', label: 'Bike', icon: 'two_wheeler' },
                { id: 'car', label: 'Car', icon: 'directions_car' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
                  mode === m.id ? 'nearby-gradient' : ''
                }`}
              >
                <Icon name={m.icon} className="text-[14px]" />
                <span>{m.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setGmapActive((v) => !v)}
            className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-1.5 nearby-card border px-3 py-1.5 rounded-full text-xs font-semibold shadow-md"
          >
            <Icon name="map" className="text-[16px] text-light-primary dark:text-dark-primary" />
            <span>{gmapActive ? 'Route View' : 'Google Map'}</span>
          </button>
        </main>

        {/* Bottom Live ETA & Controls */}
        <footer className="sticky bottom-0 z-30 nearby-card border-t p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-headline text-2xl font-bold text-light-primary dark:text-dark-primary tabular-nums">
                  {etaByMode.eta}
                </span>
                <span className="font-mono text-xs opacity-75 tabular-nums">
                  {etaByMode.dist}
                </span>
              </div>
              <p className="text-xs opacity-80">
                {shop.shopName} · Open till {shop.openingHours.split('–')[1]?.trim() || '9:30 PM'}
              </p>
            </div>
            {shop.activeOffer && (
              <span className="bg-offer-surface text-on-offer-surface px-2.5 py-1 rounded-full text-xs font-semibold shrink-0">
                20% OFF
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${shop.phone}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 nearby-card-subtle border border-light-outline-variant/40 px-3 py-2.5 rounded-xl text-xs font-semibold"
            >
              <Icon name="call" className="text-[18px]" />
              <span>Call Business</span>
            </a>
            <button
              type="button"
              onClick={() => goBack('explore')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-light-error text-white px-3 py-2.5 rounded-xl text-xs font-semibold"
            >
              <Icon name="close" className="text-[18px]" />
              <span>End Route</span>
            </button>
          </div>
        </footer>
      </div>
    </AppShell>
  );
};
