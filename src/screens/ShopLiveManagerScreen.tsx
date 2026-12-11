import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage, ToggleSwitch } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { ShopStatus } from '../types/nearby';

export const ShopLiveManagerScreen: React.FC = () => {
  const {
    shops,
    activeShopId,
    orders,
    updateShopStatus,
    toggleShopDelivery,
    addShopProduct,
    toggleProductListed,
    toggleProductPriceVisible,
    updateOrderStatus,
    goBack,
  } = useNearby();

  const shop = shops.find((s) => s.id === activeShopId) || shops[0];
  const shopOrders = orders.filter((o) => o.shopId === shop.id);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(newPrice);
    if (!newName.trim() || !parsedPrice || parsedPrice <= 0) return;
    addShopProduct(shop.id, newName, parsedPrice);
    setNewName('');
    setNewPrice('');
    setShowAddForm(false);
  };

  const statusPillClass =
    shop.status === 'CLOSED'
      ? 'bg-light-error-container text-light-on-error-container'
      : shop.status === 'BUSY'
      ? 'bg-amber-100 text-amber-900'
      : 'bg-verified-teal text-white';

  return (
    <AppShell activeNav="profile">
      <NearbyHeader
        variant="task"
        showBack
        onBack={() => goBack('shop-profile')}
        title="Shop Live Manager"
        subtitle={shop.shopName}
        rightSlot={
          <span
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-label text-xs font-semibold ${statusPillClass}`}
          >
            <Icon name="storefront" className="text-[14px]" />
            <span>{shop.status}</span>
          </span>
        }
      />

      <main className="flex-1 flex flex-col gap-5 p-4 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Live Status, Delivery Toggle, Pickup & Orders */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* 1-Tap Live Shop Status Control */}
            <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-headline text-sm font-semibold">Shop Open / Close Status</h2>
                <span className="text-[11px] opacity-70">Syncs to map & profile</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { key: 'OPEN', label: 'Open Now' },
                    { key: 'BUSY', label: 'Rush / Busy' },
                    { key: 'CLOSED', label: 'Closed' },
                  ] as { key: ShopStatus; label: string }[]
                ).map((item) => {
                  const active = shop.status === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => updateShopStatus(shop.id, item.key)}
                      className={`py-2.5 rounded-xl font-label text-xs font-semibold transition-all ${
                        active
                          ? 'nearby-gradient text-white shadow-sm'
                          : 'nearby-card-subtle border border-light-outline-variant/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Owner Toggle: Home Delivery & Buy Now */}
            <section className="nearby-card border rounded-2xl p-4 flex items-center justify-between gap-3 shadow-sm">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-xl bg-light-primary-container/15 dark:bg-dark-primary/20 text-light-primary dark:text-dark-primary flex items-center justify-center shrink-0">
                  <Icon name="local_shipping" className="text-[20px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-headline text-sm font-semibold truncate">
                    Home Delivery & Buy Now
                  </p>
                  <p className="text-xs opacity-75">
                    {shop.deliveryEnabled
                      ? 'Enabled on Shop Profile'
                      : 'Hidden (Pickup Only)'}
                  </p>
                </div>
              </div>
              <ToggleSwitch
                checked={shop.deliveryEnabled}
                onChange={() => toggleShopDelivery(shop.id)}
                ariaLabel="Toggle Home Delivery and Buy Now"
              />
            </section>

            {/* Pending Customer Reservations & Orders */}
            <section className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between px-1">
                <h2 className="font-headline text-sm font-semibold text-white dark:text-dark-on-surface">
                  Pickup & Orders ({shopOrders.length})
                </h2>
                <span className="text-xs font-semibold text-offer-surface dark:text-dark-primary">
                  {shopOrders.some((o) => o.status === 'PENDING') ? 'Action needed' : 'All updated'}
                </span>
              </div>

              {shopOrders.length === 0 ? (
                <div className="nearby-card border rounded-2xl p-4 text-xs opacity-75 text-center">
                  No active pickup holds or delivery orders right now.
                </div>
              ) : (
                shopOrders.map((ord) => (
                  <article
                    key={ord.id}
                    className="nearby-card border rounded-2xl p-3.5 flex flex-col gap-2.5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="bg-offer-surface text-on-offer-surface px-2.5 py-0.5 rounded-full font-label text-[11px] font-semibold">
                        {ord.mode === 'pickup' ? 'PICKUP HOLD' : 'LOCAL DELIVERY'}
                      </span>
                      <span className="font-mono text-xs opacity-75 tabular-nums">
                        {ord.holdUntil}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-headline text-sm font-semibold truncate">
                          {ord.customerName} · {ord.productName}
                        </p>
                        <p className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                          Qty {ord.quantity} · ₹{ord.totalAmount.toLocaleString('en-IN')}
                        </p>
                      </div>

                      {ord.status === 'PENDING' && (
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(ord.id, 'READY')}
                          className="nearby-gradient text-white px-3 py-1.5 rounded-lg font-label text-xs font-semibold shrink-0"
                        >
                          Mark Ready
                        </button>
                      )}
                      {ord.status === 'READY' && (
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(ord.id, 'COMPLETED')}
                          className="bg-offer-surface text-on-offer-surface px-3 py-1.5 rounded-lg font-label text-xs font-semibold shrink-0"
                        >
                          Complete
                        </button>
                      )}
                      {ord.status === 'COMPLETED' && (
                        <span className="text-xs font-semibold text-verified-teal dark:text-dark-primary shrink-0">
                          Completed ✓
                        </span>
                      )}
                    </div>
                  </article>
                ))
              )}
            </section>
          </div>

          {/* Right Column: Product List & Price Controls */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="font-headline text-sm font-semibold text-white dark:text-dark-on-surface">
                Product List & Price ({shop.products.length})
              </h2>
              <button
                type="button"
                onClick={() => setShowAddForm((v) => !v)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg nearby-gradient text-white font-label text-xs font-semibold shadow-sm"
              >
                <Icon name={showAddForm ? 'close' : 'add'} className="text-[15px]" />
                <span>{showAddForm ? 'Cancel' : 'Add Item'}</span>
              </button>
            </div>

            {showAddForm && (
              <form
                onSubmit={handleAddProduct}
                className="nearby-card border rounded-2xl p-4 flex flex-col gap-2.5 shadow-sm"
              >
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Product name (e.g. Steam Iron)"
                  required
                  className="w-full rounded-xl border border-light-outline-variant dark:border-dark-outline-variant nearby-card-subtle px-3 py-2 text-xs"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="Price (₹)"
                    required
                    className="flex-1 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant nearby-card-subtle px-3 py-2 text-xs tabular-nums"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl nearby-gradient text-white font-label text-xs font-semibold"
                  >
                    Save
                  </button>
                </div>
              </form>
            )}

            <div className="nearby-card border rounded-2xl divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant shadow-sm">
              {shop.products.map((prod) => (
                <div key={prod.id} className="p-3.5 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <SafeImage
                        src={prod.image}
                        alt={prod.name}
                        className="w-12 h-12 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-headline text-sm font-semibold truncate">{prod.name}</p>
                        <p className="font-mono text-xs opacity-75 tabular-nums">
                          ₹{prod.price.toLocaleString('en-IN')} · {prod.stock} left
                        </p>
                      </div>
                    </div>
                    <ToggleSwitch
                      checked={prod.listed}
                      onChange={() => toggleProductListed(shop.id, prod.id)}
                      ariaLabel={`List ${prod.name}`}
                    />
                  </div>

                  <div className="flex items-center justify-between pl-15">
                    <span
                      className={`text-xs font-semibold ${
                        prod.listed
                          ? 'text-verified-teal dark:text-dark-primary'
                          : 'opacity-60'
                      }`}
                    >
                      {prod.listed ? 'Listed on Shop' : 'Unlisted from Shop'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleProductPriceVisible(shop.id, prod.id)}
                      className="px-3 py-1 rounded-full nearby-card-subtle border border-light-outline-variant/60 dark:border-dark-outline-variant text-xs font-semibold"
                    >
                      {prod.showPrice ? 'Price: Listed' : 'Price: Hidden'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </AppShell>
  );
};
