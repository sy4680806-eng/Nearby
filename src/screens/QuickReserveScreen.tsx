import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';

export const QuickReserveScreen: React.FC = () => {
  const {
    shops,
    activeShopId,
    selectedProductId,
    user,
    createReservation,
    navigate,
  } = useNearby();

  const shop = shops.find((s) => s.id === activeShopId) || shops[0];
  const product =
    shop.products.find((p) => p.id === selectedProductId) ||
    shop.products[0] || {
      id: 'default',
      shopId: shop.id,
      name: 'TurboMix 750W Grinder',
      price: 1899,
      stock: 4,
      image: shop.bannerUrl,
      listed: true,
      showPrice: true,
      discountBadge: '20% OFF',
    };

  const [mode, setMode] = useState<'pickup' | 'delivery'>('pickup');
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState(user.address || 'B-42, Lajpat Nagar II, New Delhi');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'COD'>('UPI');
  const [confirmed, setConfirmed] = useState(false);

  const totalAmount = product.price * quantity;

  const handleConfirm = () => {
    createReservation({
      shopId: shop.id,
      productId: product.id,
      quantity,
      mode,
      paymentMethod: mode === 'delivery' ? paymentMethod : undefined,
      deliveryAddress: mode === 'delivery' ? address : undefined,
    });
    setConfirmed(true);
  };

  return (
    <AppShell hideBottomNav>
      <NearbyHeader
        variant="task"
        showBack
        title="Quick Reserve"
        subtitle={`${shop.shopName} · ${shop.distanceM} m`}
        rightSlot={
          <span className="bg-offer-surface text-on-offer-surface px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
            {product.stock} in stock
          </span>
        }
      />

      <main className="flex-1 flex flex-col gap-4 p-4 lg:p-6 pb-28">
        {/* Product Summary Card */}
        <article className="nearby-card border rounded-2xl p-4 flex items-center gap-3.5 shadow-sm">
          <SafeImage
            src={product.image}
            alt={product.name}
            className="w-16 h-16 rounded-xl object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h2 className="font-headline text-base font-bold truncate">{product.name}</h2>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="font-headline text-xl font-bold text-light-primary dark:text-dark-primary tabular-nums">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.discountBadge && (
                <span className="bg-offer-surface text-on-offer-surface px-2 py-0.5 rounded-full text-[11px] font-semibold">
                  {product.discountBadge}
                </span>
              )}
            </div>
          </div>
        </article>

        {/* Fulfillment Mode */}
        <section className="flex flex-col gap-2">
          <h2 className="font-headline text-sm font-bold text-white px-1">
            Choose How to Get It
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setMode('pickup')}
              className={`rounded-2xl p-3.5 flex flex-col items-start gap-1 text-left transition-all ${
                mode === 'pickup'
                  ? 'nearby-gradient shadow-md'
                  : 'nearby-card border'
              }`}
            >
              <Icon name="storefront" className="text-[20px]" />
              <span className="font-headline text-sm font-bold">Hold at Shop</span>
              <span className="text-xs opacity-85">2h hold · ₹0 advance</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('delivery')}
              disabled={!shop.deliveryEnabled}
              className={`rounded-2xl p-3.5 flex flex-col items-start gap-1 text-left transition-all ${
                mode === 'delivery'
                  ? 'nearby-gradient shadow-md'
                  : 'nearby-card border'
              } ${!shop.deliveryEnabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Icon name="two_wheeler" className="text-[20px]" />
              <span className="font-headline text-sm font-bold">Local Delivery</span>
              <span className="text-xs opacity-85">
                {shop.deliveryEnabled ? 'Within 60 min · Free' : 'Pickup only'}
              </span>
            </button>
          </div>
        </section>

        {/* Quantity & Total */}
        <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium opacity-80">Quantity</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full nearby-card-subtle border border-light-outline-variant/40 font-headline text-base font-bold"
              >
                -
              </button>
              <span className="font-mono text-sm font-semibold tabular-nums">{quantity}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(product.stock || 5, q + 1))}
                className="w-8 h-8 rounded-full nearby-card-subtle border border-light-outline-variant/40 font-headline text-base font-bold"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40">
            <span className="text-xs opacity-80">
              {mode === 'pickup' ? 'Pay at Shop Counter' : `Total (${paymentMethod})`}
            </span>
            <span className="font-headline text-lg font-bold text-light-primary dark:text-dark-primary tabular-nums">
              ₹{totalAmount.toLocaleString('en-IN')}
            </span>
          </div>
        </section>

        {/* Delivery Address & Payment Selection */}
        {mode === 'delivery' && (
          <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-sm font-bold">Delivery Address &amp; Payment</h2>
              <span className="text-xs font-semibold text-verified-teal dark:text-dark-primary">
                60 min
              </span>
            </div>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              aria-label="Delivery address"
              className="w-full rounded-xl border border-light-outline-variant/60 nearby-card-subtle px-3 py-2 text-xs focus:outline-none"
            />
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setPaymentMethod('UPI')}
                className={`py-2 rounded-xl text-xs font-semibold ${
                  paymentMethod === 'UPI' ? 'nearby-gradient' : 'nearby-card-subtle border'
                }`}
              >
                UPI Now
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('COD')}
                className={`py-2 rounded-xl text-xs font-semibold ${
                  paymentMethod === 'COD' ? 'nearby-gradient' : 'nearby-card-subtle border'
                }`}
              >
                Cash on Delivery
              </button>
            </div>
          </section>
        )}

        {/* Trust Guarantee */}
        <section className="nearby-card border rounded-2xl p-3.5 flex items-center gap-3">
          <Icon
            name="verified_user"
            className="text-[22px] text-verified-teal dark:text-dark-primary shrink-0"
          />
          <p className="text-xs opacity-85">
            Shop confirms your item in 2 min. Cancel anytime with zero fee.
          </p>
        </section>

        {confirmed && (
          <section className="bg-offer-surface text-on-offer-surface border border-verified-teal/30 rounded-2xl p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 font-headline text-sm font-bold">
              <Icon name="check_circle" className="text-[20px] text-verified-teal" />
              <span>
                {mode === 'pickup'
                  ? 'Item Reserved for 2 Hours!'
                  : 'Local Delivery Order Confirmed!'}
              </span>
            </div>
            <p className="text-xs">
              Sent to {shop.shopName}. You earned +1 loyalty stamp on your pass!
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => navigate('navigation', { shopId: shop.id })}
                className="nearby-gradient px-3.5 py-2 rounded-xl text-xs font-semibold"
              >
                Start Route
              </button>
              <button
                type="button"
                onClick={() => navigate('shop-manager', { shopId: shop.id })}
                className="bg-white text-on-offer-surface px-3.5 py-2 rounded-xl text-xs font-semibold border border-on-offer-surface/20"
              >
                View in Shop Orders
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Bottom Sticky Confirm CTA */}
      <footer className="fixed bottom-0 left-1/2 lg:left-[calc(50%+8rem)] -translate-x-1/2 w-full max-w-[430px] lg:max-w-3xl nearby-bottom-nav border-t z-30 px-4 pt-3 pb-2.5 flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={handleConfirm}
          className="w-full inline-flex items-center justify-center gap-2 nearby-gradient px-4 py-3 rounded-xl text-xs font-semibold shadow-md"
        >
          <Icon name="check_circle" className="text-[18px]" />
          <span>
            {mode === 'pickup'
              ? 'Reserve for 2h Pickup · ₹0 Now'
              : `Place ${paymentMethod} Order · ₹${totalAmount.toLocaleString('en-IN')}`}
          </span>
        </button>
        <div className="w-28 h-1 rounded-full bg-light-on-surface/20 lg:hidden" />
      </footer>
    </AppShell>
  );
};
