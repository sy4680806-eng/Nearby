import React, { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';

export const ShopChatScreen: React.FC = () => {
  const {
    shops,
    activeShopId,
    messages,
    alerts,
    sendChatMessage,
    navigate,
    goBack,
  } = useNearby();

  const shop = shops.find((s) => s.id === activeShopId) || shops[0];
  const [tab, setTab] = useState<'chat' | 'alerts'>('chat');
  const [draft, setDraft] = useState('');

  const shopMessages = messages.filter((m) => m.shopId === shop.id);
  const featuredProduct = shop.products[0];

  const handleSend = (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content) return;
    sendChatMessage(shop.id, content);
    if (!textToSend) setDraft('');
  };

  return (
    <AppShell hideBottomNav>
      {/* Task Header with Shop Identity & Inbox Switcher */}
      <header className="sticky top-0 z-30 nearby-card border-b px-4 py-3 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => goBack('shop-profile')}
              aria-label="Back to shop"
              className="w-9 h-9 rounded-full nearby-card-subtle border border-light-outline-variant/40 flex items-center justify-center shrink-0"
            >
              <Icon name="chevron_left" className="text-[22px]" />
            </button>

            <div className="flex items-center gap-2.5 min-w-0">
              <SafeImage
                src={shop.avatarUrl}
                alt={shop.shopName}
                className="w-9 h-9 rounded-full object-cover border border-light-primary-container shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <h1 className="font-headline text-sm font-bold truncate">{shop.shopName}</h1>
                  <Icon
                    name="verified"
                    filled
                    className="text-[14px] text-verified-teal dark:text-dark-primary shrink-0"
                  />
                </div>
                <p className="text-[11px] text-verified-teal dark:text-dark-primary font-medium truncate">
                  {shop.status === 'OPEN' ? 'Open Now' : shop.status} · Replies in ~5 min
                </p>
              </div>
            </div>
          </div>

          <a
            href={`tel:${shop.phone}`}
            aria-label="Call shop"
            className="w-9 h-9 rounded-full nearby-card-subtle border border-light-outline-variant/40 flex items-center justify-center shrink-0"
          >
            <Icon name="call" className="text-[18px]" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-1 nearby-card-subtle p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setTab('chat')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'chat' ? 'nearby-card shadow-sm' : 'opacity-70'
            }`}
          >
            Business Chat
          </button>
          <button
            type="button"
            onClick={() => setTab('alerts')}
            className={`py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              tab === 'alerts' ? 'nearby-card shadow-sm' : 'opacity-70'
            }`}
          >
            Offer Alerts ({alerts.length})
          </button>
        </div>
      </header>

      {tab === 'chat' ? (
        <>
          <main className="flex-1 flex flex-col gap-3.5 p-4 pb-24">
            <div className="flex justify-center">
              <span className="nearby-card-subtle px-3 py-1 rounded-full text-[11px] font-semibold">
                Today
              </span>
            </div>

            {featuredProduct && (
              <article className="nearby-card border rounded-2xl p-3 flex items-center gap-3 shadow-sm">
                <SafeImage
                  src={featuredProduct.image}
                  alt={featuredProduct.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-headline text-sm font-bold truncate">
                    {featuredProduct.name}
                  </p>
                  <p className="font-mono text-xs text-light-primary dark:text-dark-primary tabular-nums">
                    ₹{featuredProduct.price.toLocaleString('en-IN')} ·{' '}
                    {featuredProduct.discountBadge || 'Available'}
                  </p>
                </div>
                <span className="bg-offer-surface text-on-offer-surface px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0">
                  In Stock
                </span>
              </article>
            )}

            {shopMessages.length === 0 ? (
              <div className="nearby-card border rounded-2xl p-5 text-center text-xs opacity-80">
                Start a quick inquiry with {shop.shopName} about stock, price, or home delivery.
              </div>
            ) : (
              shopMessages.map((msg) =>
                msg.sender === 'user' ? (
                  <div key={msg.id} className="flex flex-col items-end gap-1">
                    <div className="max-w-[82%] nearby-gradient rounded-2xl rounded-br-sm px-4 py-2.5 shadow-sm">
                      <p className="text-xs leading-relaxed">{msg.text}</p>
                    </div>
                    <span className="font-mono text-[10px] text-white/75 tabular-nums">
                      {msg.time}
                    </span>
                  </div>
                ) : (
                  <div key={msg.id} className="flex flex-col items-start gap-1">
                    <div className="max-w-[84%] nearby-card border rounded-2xl rounded-bl-sm px-4 py-3 flex flex-col gap-2.5 shadow-sm">
                      <p className="text-xs leading-relaxed">{msg.text}</p>
                      {msg.hasRouteCard && (
                        <div className="nearby-card-subtle rounded-xl p-2.5 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1">
                            <Icon
                              name="location_on"
                              className="text-[16px] text-light-primary dark:text-dark-primary"
                            />
                            <span className="text-xs font-semibold">
                              {shop.distanceM} m · {shop.etaMin} min away
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => navigate('navigation', { shopId: shop.id })}
                            className="nearby-gradient px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0"
                          >
                            Start Route
                          </button>
                        </div>
                      )}
                    </div>
                    <span className="font-mono text-[10px] text-white/75 tabular-nums">
                      {msg.time}
                    </span>
                  </div>
                )
              )
            )}

            {/* Quick Reply Chips */}
            <section aria-label="Quick replies" className="flex flex-wrap items-center gap-2 pt-2">
              {['Hold 1 piece for me', 'Home delivery possible?', 'Is the offer valid today?'].map(
                (qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => handleSend(qr)}
                    className="nearby-card border px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm hover:scale-[1.02] transition-transform"
                  >
                    {qr}
                  </button>
                )
              )}
            </section>
          </main>

          <footer className="fixed bottom-0 left-1/2 lg:left-[calc(50%+8rem)] -translate-x-1/2 w-full max-w-[430px] lg:max-w-3xl nearby-bottom-nav border-t z-30 p-3 flex items-center gap-2">
            <button
              type="button"
              aria-label="Reserve product"
              onClick={() => navigate('reserve', { shopId: shop.id })}
              className="w-9 h-9 rounded-full nearby-card-subtle flex items-center justify-center shrink-0"
            >
              <Icon name="add" className="text-[20px]" />
            </button>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex-1 flex items-center gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                aria-label="Write a message"
                placeholder="Ask about price, stock, timing..."
                className="flex-1 nearby-card-subtle border border-light-outline-variant/40 rounded-full px-4 py-2 text-xs focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full nearby-gradient flex items-center justify-center shrink-0 shadow-sm"
              >
                <Icon name="send" className="text-[18px]" />
              </button>
            </form>
          </footer>
        </>
      ) : (
        <section className="flex-1 flex flex-col gap-3 p-4">
          {alerts.map((al) => (
            <button
              key={al.id}
              type="button"
              onClick={() => navigate('shop-profile', { shopId: al.shopId })}
              className="nearby-card border rounded-2xl p-3.5 flex items-start gap-3 shadow-sm text-left hover:opacity-95"
            >
              <SafeImage
                src={al.avatar}
                alt={al.shopName}
                className="w-11 h-11 rounded-full object-cover border-2 border-brand-orange shrink-0"
              />
              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-offer-surface text-on-offer-surface px-2 py-0.5 rounded-full text-[10px] font-semibold">
                    {al.badge}
                  </span>
                  <span className="font-mono text-[11px] opacity-70 tabular-nums">{al.time}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  <strong>{al.shopName}</strong> {al.text}
                </p>
              </div>
            </button>
          ))}
        </section>
      )}
    </AppShell>
  );
};
