import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';
import { IMAGES } from '../data/seedData';

export const ProfileSwitcherScreen: React.FC = () => {
  const {
    user,
    shops,
    videos,
    accountMode,
    activeShopId,
    theme,
    setAccountMode,
    updateStickyNote,
    addProfileNote,
    updateUserVisuals,
    pinNewBusiness,
    setTheme,
    navigate,
    showToast,
  } = useNearby();

  const activeShop = shops.find((s) => s.id === activeShopId) || shops[0];
  const isBiz = accountMode === 'business';

  const [editingSticky, setEditingSticky] = useState(false);
  const [stickyDraft, setStickyDraft] = useState(user.stickyNote);
  const [profileTab, setProfileTab] = useState<'map' | 'shorts' | 'longvideo' | 'shopping' | 'notes'>('map');
  const [noteDraft, setNoteDraft] = useState('');

  const [showPinPanel, setShowPinPanel] = useState(false);
  const [pinBizName, setPinBizName] = useState('');
  const [pinBizCat, setPinBizCat] = useState('Food & Chai');
  const [pinBizArea, setPinBizArea] = useState('Lajpat Nagar, Delhi');
  const [pinSuccessMsg, setPinSuccessMsg] = useState(false);

  const [showBannerStudio, setShowBannerStudio] = useState(false);

  const shortVideos = videos.filter((v) => v.format === 'reel').slice(0, 6);
  const longVideos = videos.filter((v) => v.format === 'long').slice(0, 4);
  const shopProducts = activeShop.products.filter((p) => p.listed).slice(0, 4);

  const handleSaveSticky = () => {
    const clean = stickyDraft.trim();
    if (!clean) return;
    updateStickyNote(clean);
    setEditingSticky(false);
  };

  const handleAddNote = () => {
    if (!noteDraft.trim()) return;
    addProfileNote(noteDraft);
    setNoteDraft('');
    showToast('Note saved to profile');
  };

  const handlePinBusiness = () => {
    if (!pinBizName.trim()) {
      showToast('Enter a business name first');
      return;
    }
    pinNewBusiness(pinBizName, pinBizCat, pinBizArea || 'Lajpat Nagar, Delhi');
    setPinBizName('');
    setPinSuccessMsg(true);
  };

  const themeLabel =
    theme.mode === 'dark'
      ? 'Black theme (Dark)'
      : theme.mode === 'custom'
      ? 'Custom theme active'
      : 'Green theme (Light)';

  return (
    <AppShell activeNav="profile">
      <NearbyHeader
        title="Nearby"
        rightSlot={
          <button
            type="button"
            onClick={() => navigate('settings')}
            aria-label="Settings and privacy"
            className="w-9 h-9 rounded-full bg-white/15 border border-white/25 text-white flex items-center justify-center hover:bg-white/25 transition-colors"
          >
            <Icon name="settings" className="text-[18px]" />
          </button>
        }
      />

      <main className="flex-1 flex flex-col gap-4 p-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: Profile Identity, Sticky Note, Account Type, Theme */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Profile Identity + Briefcase Badge */}
            <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3.5 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <SafeImage
                    src={isBiz ? activeShop.avatarUrl : user.avatarUrl}
                    alt={isBiz ? activeShop.shopName : user.fullName}
                    className="w-16 h-16 rounded-full object-cover border-2 border-light-primary-container dark:border-dark-primary"
                  />
                  {isBiz && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full nearby-gradient text-white flex items-center justify-center border-2 border-light-surface-container-lowest shadow-sm">
                      <Icon name="business_center" className="text-[12px]" />
                    </span>
                  )}
                </div>

                <div className="flex-1 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="font-headline text-base font-bold tabular-nums">{user.videosCount}</p>
                    <p className="text-[11px] opacity-75">Videos</p>
                  </div>
                  <div>
                    <p className="font-headline text-base font-bold tabular-nums">{user.followersLabel}</p>
                    <p className="text-[11px] opacity-75">Followers</p>
                  </div>
                  <div>
                    <p className="font-headline text-base font-bold tabular-nums">{user.followingCount}</p>
                    <p className="text-[11px] opacity-75">Following</p>
                  </div>
                </div>
              </div>

              <div>
                <h1 className="font-headline text-xl font-bold">
                  {isBiz ? activeShop.shopName : user.fullName}
                </h1>
                <p className="text-xs font-semibold text-light-primary dark:text-dark-primary">
                  @{isBiz ? activeShop.handle : user.handle} ·{' '}
                  {isBiz ? 'Business Account' : 'Personal Account'}
                </p>
                <p className="text-xs opacity-80 mt-1 leading-relaxed">
                  {isBiz ? activeShop.bio : user.bio}
                </p>
              </div>

              {/* Always-Visible Important Sticky Note */}
              <div className="bg-offer-surface text-on-offer-surface rounded-xl p-3 border border-light-outline-variant/40 flex flex-col gap-1.5 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Icon name="push_pin" filled className="text-[15px]" />
                    <span className="font-label text-xs font-semibold">Important Sticky Note</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStickyDraft(user.stickyNote);
                      setEditingSticky((v) => !v);
                    }}
                    className="font-label text-xs font-semibold underline"
                  >
                    {editingSticky ? 'Cancel' : 'Edit'}
                  </button>
                </div>

                <p className="text-xs leading-relaxed">{user.stickyNote}</p>

                {editingSticky && (
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={stickyDraft}
                      onChange={(e) => setStickyDraft(e.target.value)}
                      placeholder="Write daily or important note..."
                      className="flex-1 bg-white text-light-on-surface border border-light-outline-variant rounded-lg px-2.5 py-1.5 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleSaveSticky}
                      className="nearby-gradient text-white px-3 py-1.5 rounded-lg font-label text-xs font-semibold shrink-0"
                    >
                      Pin
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* Personal / Business Switcher */}
            <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-sm font-semibold">Account Type</h2>
                <button
                  type="button"
                  onClick={() => navigate('login')}
                  className="text-xs font-semibold text-light-primary dark:text-dark-primary underline"
                >
                  Switch / Sign In
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1 nearby-card-subtle p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setAccountMode('personal');
                    showToast('Switched to Personal account');
                  }}
                  className={`py-2 rounded-lg font-label text-xs font-semibold transition-all ${
                    !isBiz ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
                  }`}
                >
                  Personal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAccountMode('business');
                    showToast(`Switched to ${activeShop.shopName}`);
                  }}
                  className={`py-2 rounded-lg font-label text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                    isBiz ? 'nearby-gradient text-white shadow-sm' : 'opacity-75'
                  }`}
                >
                  <Icon name="business_center" className="text-[14px]" />
                  <span>Business</span>
                </button>
              </div>

              <p className="text-xs opacity-75">
                {isBiz
                  ? `Active: Business (${activeShop.shopName}) — Manage stock, live hours & insights.`
                  : 'Active: Personal — Explore local videos, stories, and verified reviews.'}
              </p>
            </section>

            {/* Theme Switcher */}
            <section className="nearby-card border rounded-2xl p-4 flex flex-col items-center gap-3 shadow-sm">
              <div className="inline-flex items-center gap-2 nearby-card-subtle rounded-full p-1 border border-light-outline-variant/40">
                <button
                  type="button"
                  aria-label="Light green theme"
                  onClick={() => setTheme({ mode: 'light' })}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    theme.mode === 'light' ? 'nearby-gradient text-white shadow-sm' : ''
                  }`}
                >
                  <Icon name="light_mode" className="text-[20px]" />
                </button>
                <button
                  type="button"
                  aria-label="Black dark theme"
                  onClick={() => setTheme({ mode: 'dark' })}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    theme.mode === 'dark' ? 'nearby-gradient text-white shadow-sm' : ''
                  }`}
                >
                  <Icon name="dark_mode" className="text-[20px]" />
                </button>
                <button
                  type="button"
                  aria-label="Custom theme"
                  onClick={() => setTheme({ mode: 'custom' })}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    theme.mode === 'custom' ? 'nearby-gradient text-white shadow-sm' : ''
                  }`}
                >
                  <Icon name="palette" className="text-[20px]" />
                </button>
              </div>
              <p className="text-xs font-medium opacity-75">{themeLabel}</p>

              {theme.mode === 'custom' && (
                <div className="w-full grid grid-cols-2 gap-2 pt-2 border-t border-light-outline-variant/40">
                  <label className="flex items-center justify-between nearby-card-subtle rounded-xl px-3 py-2">
                    <span className="text-xs font-semibold">Background</span>
                    <input
                      type="color"
                      value={theme.customBg}
                      onChange={(e) => setTheme({ mode: 'custom', customBg: e.target.value })}
                      className="w-7 h-7 rounded-full border-0 p-0 cursor-pointer bg-transparent"
                    />
                  </label>
                  <label className="flex items-center justify-between nearby-card-subtle rounded-xl px-3 py-2">
                    <span className="text-xs font-semibold">Accent</span>
                    <input
                      type="color"
                      value={theme.customAccent}
                      onChange={(e) => setTheme({ mode: 'custom', customAccent: e.target.value })}
                      className="w-7 h-7 rounded-full border-0 p-0 cursor-pointer bg-transparent"
                    />
                  </label>
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Profile Categories, Quick Links, Pin Business, Banner Studio */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Profile Content Categories */}
            <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3.5 shadow-sm">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {(
                  [
                    { id: 'map', label: 'Map', icon: 'map' },
                    { id: 'shorts', label: 'Shorts', icon: 'play_circle' },
                    { id: 'longvideo', label: 'Long Video', icon: 'smart_display' },
                    { id: 'shopping', label: 'Shopping', icon: 'shopping_bag' },
                    { id: 'notes', label: 'Notes', icon: 'edit_note' },
                  ] as const
                ).map((tab) => {
                  const active = profileTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setProfileTab(tab.id)}
                      className={`px-3 py-1.5 rounded-full font-label text-xs font-semibold flex items-center gap-1 shrink-0 whitespace-nowrap transition-colors ${
                        active ? 'nearby-gradient text-white shadow-sm' : 'nearby-card-subtle opacity-80'
                      }`}
                    >
                      <Icon name={tab.icon} className="text-[15px]" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {profileTab === 'map' && (
                <div className="flex flex-col gap-2.5">
                  <div className="relative h-32 rounded-xl overflow-hidden border border-light-outline-variant/40">
                    <SafeImage
                      src={IMAGES.mapBg}
                      alt="User pinned neighborhood map"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/55 flex items-end justify-between p-3">
                      <span className="font-label text-xs font-semibold text-white">
                        {shops.length} Pinned Places · Lajpat Nagar
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('explore')}
                        className="nearby-gradient text-white px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        Open Map
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {shops.slice(0, 2).map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => navigate('shop-profile', { shopId: s.id })}
                        className="nearby-card-subtle rounded-xl p-2.5 flex flex-col gap-0.5 text-left"
                      >
                        <p className="font-label text-xs font-semibold truncate">{s.shopName}</p>
                        <p className="font-mono text-[11px] opacity-75 tabular-nums">
                          {(s.distanceM / 1000).toFixed(1)} km · Saved
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {profileTab === 'shorts' && (
                <div className="grid grid-cols-3 gap-2">
                  {shortVideos.map((vid) => (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => navigate('home')}
                      className="relative aspect-[9/14] rounded-xl overflow-hidden bg-light-surface-container-low text-left"
                    >
                      <SafeImage src={vid.media} alt={vid.title} className="w-full h-full object-cover" />
                      <span className="absolute bottom-1.5 left-1.5 bg-black/70 text-white px-1.5 py-0.5 rounded font-mono text-[11px] tabular-nums">
                        {vid.viewsLabel}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {profileTab === 'longvideo' && (
                <div className="flex flex-col gap-2">
                  {longVideos.map((vid) => (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => navigate('home')}
                      className="flex items-center gap-3 nearby-card-subtle rounded-xl p-2.5 text-left"
                    >
                      <div className="relative w-24 h-16 rounded-lg overflow-hidden shrink-0">
                        <SafeImage src={vid.media} alt={vid.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 right-1 bg-black/80 text-white px-1 rounded font-mono text-[10px] tabular-nums">
                          {vid.duration || '05:10'}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-label text-xs font-semibold truncate">{vid.title}</p>
                        <p className="text-[11px] opacity-75 tabular-nums">
                          {vid.viewsLabel} views · {vid.shopName}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {profileTab === 'shopping' && (
                <div className="grid grid-cols-2 gap-2.5">
                  {shopProducts.map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() =>
                        navigate('reserve', { shopId: activeShop.id, productId: prod.id })
                      }
                      className="nearby-card-subtle rounded-xl p-2.5 flex flex-col gap-1.5 text-left"
                    >
                      <SafeImage
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-24 rounded-lg object-cover"
                      />
                      <p className="font-label text-xs font-semibold truncate">{prod.name}</p>
                      <p className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                        ₹{prod.price.toLocaleString('en-IN')} · Reserve
                      </p>
                    </button>
                  ))}
                </div>
              )}

              {profileTab === 'notes' && (
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                      placeholder="Write a quick note or shop memo..."
                      className="flex-1 nearby-card-subtle border border-light-outline-variant/50 rounded-xl px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleAddNote}
                      className="nearby-gradient text-white px-3.5 py-2 rounded-xl font-label text-xs font-semibold shrink-0"
                    >
                      Save
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    {user.notes.map((n) => (
                      <div key={n.id} className="nearby-card-subtle rounded-xl p-3 flex flex-col gap-1">
                        <p className="text-xs leading-relaxed">{n.text}</p>
                        <span className="font-mono text-[11px] opacity-65">{n.meta}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Quick Links Row */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <button
                type="button"
                onClick={() => navigate('shop-profile', { shopId: activeShop.id })}
                className="inline-flex items-center gap-1.5 nearby-gradient text-white px-3.5 py-2 rounded-full font-label text-xs font-semibold shrink-0 shadow-sm"
              >
                <Icon name="business_center" className="text-[14px]" />
                <span>Business Page</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('shop-manager', { shopId: activeShop.id })}
                className="inline-flex items-center gap-1.5 nearby-card border px-3.5 py-2 rounded-full font-label text-xs font-semibold shrink-0"
              >
                <Icon name="storefront" className="text-[14px]" />
                <span>Live Stock</span>
              </button>
              <button
                type="button"
                onClick={() => setShowBannerStudio((v) => !v)}
                className="inline-flex items-center gap-1.5 nearby-card border px-3.5 py-2 rounded-full font-label text-xs font-semibold shrink-0"
              >
                <Icon name="wallpaper" className="text-[14px]" />
                <span>Edit Banner</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('analytics', { shopId: activeShop.id })}
                className="inline-flex items-center gap-1.5 nearby-card border px-3.5 py-2 rounded-full font-label text-xs font-semibold shrink-0"
              >
                <Icon name="analytics" className="text-[14px]" />
                <span>Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('loyalty')}
                className="inline-flex items-center gap-1.5 nearby-card border px-3.5 py-2 rounded-full font-label text-xs font-semibold shrink-0"
              >
                <Icon name="loyalty" className="text-[14px]" />
                <span>Loyalty</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPinPanel((v) => !v)}
                className="inline-flex items-center gap-1.5 bg-offer-surface text-on-offer-surface px-3.5 py-2 rounded-full font-label text-xs font-semibold shrink-0"
              >
                <Icon name="add_location_alt" className="text-[14px]" />
                <span>Pin on Map</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('settings')}
                className="inline-flex items-center gap-1.5 nearby-card border px-3.5 py-2 rounded-full font-label text-xs font-semibold shrink-0"
              >
                <Icon name="settings" className="text-[14px]" />
                <span>Settings</span>
              </button>
            </div>

            {/* Pin Business on Google Map Panel */}
            {showPinPanel && (
              <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-sm font-semibold">List Business on Map</h2>
                  <span className="bg-offer-surface text-on-offer-surface px-2.5 py-0.5 rounded-full text-xs font-semibold">
                    Google Map
                  </span>
                </div>
                <input
                  type="text"
                  value={pinBizName}
                  onChange={(e) => setPinBizName(e.target.value)}
                  placeholder="Business Name (e.g. Verma Studio)"
                  className="w-full nearby-card-subtle border border-light-outline-variant/50 rounded-xl px-3 py-2 text-xs"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    aria-label="Business category"
                    value={pinBizCat}
                    onChange={(e) => setPinBizCat(e.target.value)}
                    className="nearby-card-subtle border border-light-outline-variant/50 rounded-xl px-2.5 py-2 text-xs"
                  >
                    <option>Food & Chai</option>
                    <option>Electronics</option>
                    <option>Kirana</option>
                    <option>Clothes</option>
                    <option>Medical</option>
                    <option>Salon</option>
                  </select>
                  <input
                    type="text"
                    value={pinBizArea}
                    onChange={(e) => setPinBizArea(e.target.value)}
                    aria-label="Area or city"
                    className="nearby-card-subtle border border-light-outline-variant/50 rounded-xl px-2.5 py-2 text-xs"
                  />
                </div>
                <button
                  type="button"
                  onClick={handlePinBusiness}
                  className="w-full nearby-gradient text-white py-2.5 rounded-xl font-label text-xs font-semibold shadow-sm"
                >
                  Save & List on Google Map
                </button>
                {pinSuccessMsg && (
                  <p className="text-xs font-semibold text-center text-light-primary dark:text-dark-primary">
                    Listed on Map! Check Explore tab.
                  </p>
                )}
              </section>
            )}

            {/* Banner & DP Studio */}
            {showBannerStudio && (
              <section className="nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-sm font-semibold">Banner & DP Studio</h2>
                  <span className="bg-offer-surface text-on-offer-surface px-2.5 py-0.5 rounded-full text-xs font-semibold">
                    Frosted
                  </span>
                </div>
                <div className="relative h-24 rounded-xl overflow-hidden border border-light-outline-variant/40">
                  <SafeImage
                    src={user.bannerUrl}
                    alt="Banner preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Photo', url: IMAGES.vermaElectronics },
                    { label: 'Video', url: IMAGES.chaiReel },
                    { label: 'Map', url: IMAGES.mapBg },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        updateUserVisuals({ bannerUrl: opt.url });
                        showToast(`Banner updated to ${opt.label}`);
                      }}
                      className={`py-2 rounded-xl font-label text-xs font-semibold ${
                        user.bannerUrl === opt.url
                          ? 'nearby-gradient text-white'
                          : 'nearby-card-subtle'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-light-outline-variant/40">
                  <span className="text-xs opacity-75">Quick DP</span>
                  <div className="flex items-center gap-2">
                    {[
                      { label: 'Personal DP', url: IMAGES.avatarAkash },
                      { label: 'Business DP', url: IMAGES.avatarShopkeeper },
                    ].map((dp) => (
                      <button
                        key={dp.label}
                        type="button"
                        onClick={() => {
                          updateUserVisuals({ avatarUrl: dp.url });
                          showToast(`Profile photo updated (${dp.label})`);
                        }}
                        className={`w-9 h-9 rounded-full overflow-hidden border-2 ${
                          user.avatarUrl === dp.url
                            ? 'border-light-primary-container dark:border-dark-primary'
                            : 'border-light-outline-variant'
                        }`}
                      >
                        <SafeImage src={dp.url} alt={dp.label} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </AppShell>
  );
};
