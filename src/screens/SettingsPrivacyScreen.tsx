import React, { useState } from 'react';
import { AppShell, NearbyHeader } from '../components/AppShell';
import { Icon, SafeImage, ToggleSwitch } from '../components/UI';
import { useNearby } from '../context/NearbyContext';

const GLASS_PRESETS = [
  { label: 'Soft', alpha: 0.86, blur: 12 },
  { label: 'Liquid', alpha: 0.72, blur: 20 },
  { label: 'Ultra Clear', alpha: 0.52, blur: 28 },
];

export const SettingsPrivacyScreen: React.FC = () => {
  const {
    user,
    theme,
    glass,
    offerAlertsEnabled,
    liveGpsEnabled,
    appLanguage,
    privacyMode,
    setTheme,
    setGlass,
    setOfferAlertsEnabled,
    setLiveGpsEnabled,
    cycleLanguage,
    cyclePrivacy,
    logout,
    resetAllData,
    navigate,
    goBack,
    showToast,
  } = useNearby();

  const [blockedList, setBlockedList] = useState(['@spam_deals_99', '@fake_electronics_dl']);
  const [showBlockedModal, setShowBlockedModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [helpText, setHelpText] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isDark = theme.mode === 'dark';
  const glassPct = Math.round(glass.alpha * 100);

  return (
    <AppShell activeNav="profile">
      <NearbyHeader
        variant="task"
        showBack
        onBack={() => goBack('profile')}
        title="Settings & Privacy"
      />

      <main className="flex-1 flex flex-col gap-4 p-4 pb-8">
        {/* Identity Block */}
        <section className="nearby-card border rounded-2xl p-4 flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <SafeImage
              src={user.avatarUrl}
              alt={user.fullName}
              className="w-12 h-12 rounded-full object-cover border border-light-primary-container dark:border-dark-primary shrink-0"
            />
            <div className="min-w-0">
              <p className="font-headline text-base font-bold truncate">{user.fullName}</p>
              <p className="text-xs opacity-75 truncate">
                @{user.handle} · {user.phone}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="nearby-card-subtle text-light-primary dark:text-dark-primary px-3.5 py-1.5 rounded-full font-label text-xs font-semibold shrink-0"
          >
            Edit
          </button>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Left Column: App Theme + Liquid Glass */}
          <section className="lg:col-span-6 flex flex-col gap-2">
            <h2 className="font-label text-xs font-semibold text-white/85 dark:text-dark-on-surface-variant px-1">
              App Theme
            </h2>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTheme({ mode: 'light' })}
                className={`rounded-2xl p-3 text-left flex flex-col gap-2 shadow-sm transition-all ${
                  !isDark
                    ? 'border-2 border-brand-orange'
                    : 'border border-white/20 opacity-85'
                }`}
                style={{
                  background: 'linear-gradient(180deg, #09321E 0%, #1F6E3D 50%, #8BD159 100%)',
                }}
              >
                <span className="font-headline text-xs text-white font-semibold">Green theme</span>
                <span className="w-full h-7 rounded-lg bg-white/90 block" />
                <span
                  className="w-full h-5 rounded-full text-[10px] text-white flex items-center justify-center font-label font-semibold"
                  style={{ background: 'linear-gradient(135deg, #08341F, #10492B)' }}
                >
                  {!isDark ? 'Active' : 'Select'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTheme({ mode: 'dark' })}
                className={`rounded-2xl p-3 text-left flex flex-col gap-2 shadow-sm transition-all ${
                  isDark
                    ? 'border-2 border-dark-primary'
                    : 'border border-white/20 opacity-85'
                }`}
                style={{ background: '#0D0D0D' }}
              >
                <span className="font-headline text-xs text-white font-semibold">Black theme</span>
                <span className="w-full h-7 rounded-lg block" style={{ background: '#1C1C1C' }} />
                <span
                  className="w-full h-5 rounded-full text-[10px] font-semibold flex items-center justify-center font-label"
                  style={{
                    background: 'linear-gradient(90deg, #2D7A3E 0%, #68B84E 50%, #A3DC62 100%)',
                    color: '#072112',
                  }}
                >
                  {isDark ? 'Active' : 'Select'}
                </span>
              </button>
            </div>

            <div className="nearby-card border rounded-2xl divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant shadow-sm mt-1">
              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    name="dark_mode"
                    className="text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-headline text-sm font-semibold">Black Theme (Dark Mode)</p>
                    <p className="text-xs opacity-75">
                      {isDark ? 'On · Black theme active' : 'Off · Green theme active'}
                    </p>
                  </div>
                </div>
                <ToggleSwitch
                  checked={isDark}
                  onChange={() => setTheme({ mode: isDark ? 'light' : 'dark' })}
                  ariaLabel="Toggle dark mode"
                />
              </div>

              {/* Liquid Glass Controls */}
              <div className="p-3.5 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      name="blur_on"
                      className="text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-headline text-sm font-semibold">
                        Liquid Glass Transparent
                      </p>
                      <p className="text-xs opacity-75">
                        {glass.enabled
                          ? `On · Liquid Glass (${glassPct}%)`
                          : 'Off · Solid cards'}
                      </p>
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={glass.enabled}
                    onChange={() => setGlass({ enabled: !glass.enabled })}
                    ariaLabel="Toggle liquid glass transparent UI"
                  />
                </div>

                <div
                  className={`flex flex-col gap-2.5 transition-opacity ${
                    glass.enabled ? 'opacity-100' : 'opacity-45 pointer-events-none'
                  }`}
                >
                  <div className="grid grid-cols-3 gap-1.5">
                    {GLASS_PRESETS.map((preset) => {
                      const active = Math.abs(glass.alpha - preset.alpha) < 0.04;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() =>
                            setGlass({ enabled: true, alpha: preset.alpha, blur: preset.blur })
                          }
                          className={`py-1.5 rounded-lg font-label text-xs font-semibold ${
                            active
                              ? 'nearby-gradient text-white'
                              : 'nearby-card-subtle border border-light-outline-variant/50'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold opacity-75">Opacity</span>
                    <input
                      type="range"
                      min={35}
                      max={95}
                      value={glassPct}
                      onChange={(e) =>
                        setGlass({
                          enabled: true,
                          alpha: Number(e.target.value) / 100,
                        })
                      }
                      aria-label="Glass transparency level"
                      className="flex-1 accent-light-primary h-1.5 rounded-full cursor-pointer"
                    />
                    <span className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary tabular-nums">
                      {glassPct}%
                    </span>
                  </div>

                  <div
                    className="relative rounded-xl overflow-hidden p-2.5 border border-light-outline-variant/40"
                    style={{
                      background:
                        'linear-gradient(135deg, #09321E 0%, #1F6E3D 55%, #8BD159 100%)',
                    }}
                  >
                    <div
                      className="rounded-lg p-2.5 flex items-center justify-between border border-white/40"
                      style={{
                        backgroundColor: isDark
                          ? `rgba(28, 28, 28, ${glass.enabled ? glass.alpha : 1})`
                          : `rgba(242, 245, 242, ${glass.enabled ? glass.alpha : 1})`,
                        backdropFilter: glass.enabled ? `blur(${glass.blur}px)` : 'none',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-full nearby-gradient text-white flex items-center justify-center">
                          <Icon name="storefront" className="text-[14px]" />
                        </span>
                        <div>
                          <p className="font-headline text-xs font-semibold leading-tight">
                            Live Glass Preview
                          </p>
                          <p className="text-[11px] opacity-75 leading-tight">
                            Verma Electronics · Open
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-light-primary dark:text-dark-primary">
                        4.7 ★
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={cycleLanguage}
                className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <Icon
                    name="translate"
                    className="text-[20px] text-light-primary dark:text-dark-primary"
                  />
                  <div>
                    <p className="font-headline text-sm font-semibold">App Language</p>
                    <p className="text-xs opacity-75">{appLanguage}</p>
                  </div>
                </div>
                <Icon name="chevron_right" className="text-[18px] opacity-60" />
              </button>
            </div>
          </section>

          {/* Right Column: Alerts, Privacy & Account Actions */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <section className="flex flex-col gap-2">
              <h2 className="font-label text-xs font-semibold text-white/85 dark:text-dark-on-surface-variant px-1">
                Alerts & Location
              </h2>
              <div className="nearby-card border rounded-2xl divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant shadow-sm">
                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Icon name="notifications_active" className="text-[20px] text-brand-orange" />
                    <div>
                      <p className="font-headline text-sm font-semibold">Nearby Offer Alerts</p>
                      <p className="text-xs opacity-75">Notify for local shop deals</p>
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={offerAlertsEnabled}
                    onChange={() => setOfferAlertsEnabled(!offerAlertsEnabled)}
                    ariaLabel="Toggle nearby offer alerts"
                  />
                </div>

                <div className="p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Icon
                      name="my_location"
                      className="text-[20px] text-light-primary dark:text-dark-primary"
                    />
                    <div>
                      <p className="font-headline text-sm font-semibold">Live GPS Location</p>
                      <p className="text-xs opacity-75">For map & route ETA</p>
                    </div>
                  </div>
                  <ToggleSwitch
                    checked={liveGpsEnabled}
                    onChange={() => setLiveGpsEnabled(!liveGpsEnabled)}
                    ariaLabel="Toggle live GPS location"
                  />
                </div>
              </div>
            </section>

            <section className="flex flex-col gap-2">
              <h2 className="font-label text-xs font-semibold text-white/85 dark:text-dark-on-surface-variant px-1">
                Privacy & Safety
              </h2>
              <div className="nearby-card border rounded-2xl divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant shadow-sm">
                <button
                  type="button"
                  onClick={cyclePrivacy}
                  className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      name="lock"
                      className="text-[20px] text-light-primary dark:text-dark-primary"
                    />
                    <div>
                      <p className="font-headline text-sm font-semibold">Account Privacy</p>
                      <p className="text-xs opacity-75">{privacyMode}</p>
                    </div>
                  </div>
                  <Icon name="chevron_right" className="text-[18px] opacity-60" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowBlockedModal(true)}
                  className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      name="block"
                      className="text-[20px] text-light-primary dark:text-dark-primary"
                    />
                    <div>
                      <p className="font-headline text-sm font-semibold">Blocked Accounts</p>
                      <p className="text-xs opacity-75">{blockedList.length} accounts blocked</p>
                    </div>
                  </div>
                  <Icon name="chevron_right" className="text-[18px] opacity-60" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowHelpModal(true)}
                  className="w-full p-3.5 flex items-center justify-between gap-3 text-left"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      name="help"
                      className="text-[20px] text-light-primary dark:text-dark-primary"
                    />
                    <div>
                      <p className="font-headline text-sm font-semibold">Help & Support</p>
                      <p className="text-xs opacity-75">Report a bug or shop issue</p>
                    </div>
                  </div>
                  <Icon name="chevron_right" className="text-[18px] opacity-60" />
                </button>
              </div>
            </section>

            {/* Destructive Actions */}
            <section className="nearby-card border rounded-2xl divide-y divide-light-outline-variant/50 dark:divide-dark-outline-variant shadow-sm">
              <button
                type="button"
                onClick={logout}
                className="w-full p-3.5 flex items-center gap-3 text-left font-label text-sm font-semibold"
              >
                <Icon name="logout" className="text-[20px]" />
                <span>Log Out</span>
              </button>

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="w-full p-3.5 flex items-center gap-3 text-left text-light-error dark:text-red-400 font-label text-sm font-semibold"
                >
                  <Icon name="delete" className="text-[20px]" />
                  <span>Delete Account</span>
                </button>
              ) : (
                <div className="p-3.5 flex items-center justify-between gap-2 bg-light-error-container text-light-on-error-container rounded-b-2xl">
                  <span className="text-xs font-semibold">Reset local account & data?</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="px-2.5 py-1 rounded-lg bg-white/80 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={resetAllData}
                      className="px-2.5 py-1 rounded-lg bg-light-error text-white text-xs font-semibold"
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      {/* Blocked Accounts Modal */}
      {showBlockedModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowBlockedModal(false)}
        >
          <div
            className="w-full max-w-sm nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-base font-bold">Blocked Accounts</h3>
              <button
                type="button"
                onClick={() => setShowBlockedModal(false)}
                className="w-8 h-8 rounded-full nearby-card-subtle flex items-center justify-center"
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            </div>
            {blockedList.length === 0 ? (
              <p className="text-xs opacity-75 py-3 text-center">No blocked accounts.</p>
            ) : (
              blockedList.map((handle) => (
                <div
                  key={handle}
                  className="nearby-card-subtle rounded-xl p-2.5 flex items-center justify-between"
                >
                  <span className="font-mono text-xs font-semibold">{handle}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setBlockedList((prev) => prev.filter((item) => item !== handle));
                      showToast(`Unblocked ${handle}`);
                    }}
                    className="px-2.5 py-1 rounded-lg nearby-gradient text-white text-xs font-semibold"
                  >
                    Unblock
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Help & Support Modal */}
      {showHelpModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowHelpModal(false)}
        >
          <div
            className="w-full max-w-sm nearby-card border rounded-2xl p-4 flex flex-col gap-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-base font-bold">Help & Support</h3>
              <button
                type="button"
                onClick={() => setShowHelpModal(false)}
                className="w-8 h-8 rounded-full nearby-card-subtle flex items-center justify-center"
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            </div>
            <textarea
              rows={3}
              value={helpText}
              onChange={(e) => setHelpText(e.target.value)}
              placeholder="Describe a bug, wrong shop timing, or feature request..."
              className="w-full nearby-card-subtle border border-light-outline-variant rounded-xl p-2.5 text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (!helpText.trim()) return;
                setHelpText('');
                setShowHelpModal(false);
                showToast('Support ticket sent to Nearby team');
              }}
              className="w-full nearby-gradient text-white py-2.5 rounded-xl text-xs font-semibold"
            >
              Submit Report
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
};
