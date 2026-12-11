import React, { useEffect, useRef, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Icon, SafeImage } from '../components/UI';
import { useNearby } from '../context/NearbyContext';

export const StoryViewerScreen: React.FC = () => {
  const {
    stories,
    activeStoryIndex,
    toggleStoryLike,
    sendChatMessage,
    navigate,
    goBack,
    showToast,
  } = useNearby();

  const [idx, setIdx] = useState(
    activeStoryIndex >= 0 && activeStoryIndex < stories.length ? activeStoryIndex : 0
  );
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [animClass, setAnimClass] = useState<'anim-slide-down' | 'anim-slide-up'>('anim-slide-down');
  const [hintsVisible, setHintsVisible] = useState(() => {
    try {
      return localStorage.getItem('nearby_story_hints_seen') !== '1';
    } catch {
      return true;
    }
  });
  const [offerOverride, setOfferOverride] = useState<string | null>(null);

  const holdTimer = useRef<number | null>(null);
  const startX = useRef(0);

  const currentStory = stories[idx] || stories[0];

  const dismissHints = () => {
    if (!hintsVisible) return;
    setHintsVisible(false);
    try {
      localStorage.setItem('nearby_story_hints_seen', '1');
    } catch {
      // ignore
    }
  };

  const jumpTo = (newIdx: number, dir: 'up' | 'down' = 'down') => {
    const normalized = ((newIdx % stories.length) + stories.length) % stories.length;
    setIdx(normalized);
    setProgress(0);
    setOfferOverride(null);
    setAnimClass(dir === 'down' ? 'anim-slide-down' : 'anim-slide-up');
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setProgress((p) => {
        if (p + 2 >= 100) {
          jumpTo(idx + 1, 'down');
          return 0;
        }
        return p + 2;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [paused, idx, stories.length]);

  const next1 = (idx + 1) % stories.length;
  const next2 = (idx + 2) % stories.length;
  const prev1 = (idx - 1 + stories.length) % stories.length;

  const openStoryProfile = () => {
    if (currentStory.isBiz && currentStory.shopId) {
      navigate('shop-profile', { shopId: currentStory.shopId });
    } else {
      navigate('profile');
    }
  };

  return (
    <AppShell hideChrome>
      <div className="min-h-screen w-full bg-story-surface flex items-center justify-center">
        <div
          id="story-stage"
          className="relative min-h-screen lg:min-h-[820px] lg:my-6 lg:rounded-3xl w-full max-w-[410px] bg-story-surface overflow-hidden flex flex-col justify-between select-none shadow-2xl border border-white/10"
        >
          {/* Full-Screen Story Media */}
          <SafeImage
            src={currentStory.media}
            alt={currentStory.user}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-story-surface/75 via-transparent to-black/95 pointer-events-none" />

          {/* Top Progress + Offer Badge + Controls */}
          <header className="relative z-20 px-3 pt-3 flex flex-col gap-2.5">
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${stories.length}, minmax(0, 1fr))` }}>
              {stories.map((s, i) => (
                <div key={s.id} className="h-0.5 rounded-full bg-white/25 overflow-hidden">
                  <div
                    className="h-full nearby-progress transition-[width] duration-75"
                    style={{ width: i < idx ? '100%' : i === idx ? `${progress}%` : '0%' }}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between">
              {currentStory.type === 'offer' && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setOfferOverride((o) =>
                        (o || currentStory.badge || 'OFFER') === 'OFFER' ? 'CLOSED' : 'OFFER'
                      )
                    }
                    className="bg-light-primary-container text-white px-2.5 py-1 rounded-full font-label text-[10px] font-semibold tracking-wide shadow-sm"
                  >
                    {offerOverride || currentStory.badge || 'OFFER'}
                  </button>
                  {currentStory.validTill && (
                    <span className="bg-story-surface/80 backdrop-blur-md border border-dark-primary/40 text-dark-primary px-2 py-0.5 rounded-full text-[10px] font-medium">
                      {currentStory.validTill}
                    </span>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  aria-label="Toggle sound"
                  onClick={() => setMuted((m) => !m)}
                  className="w-8 h-8 rounded-full bg-story-surface/70 backdrop-blur-md text-white flex items-center justify-center"
                >
                  <Icon name={muted ? 'volume_off' : 'volume_up'} className="text-[18px]" />
                </button>
                <button
                  type="button"
                  aria-label="More options"
                  onClick={() => openStoryProfile()}
                  className="w-8 h-8 rounded-full bg-story-surface/70 backdrop-blur-md text-white flex items-center justify-center"
                >
                  <Icon name="more_horiz" className="text-[18px]" />
                </button>
                <button
                  type="button"
                  aria-label="Close story"
                  onClick={() => goBack('home')}
                  className="w-8 h-8 rounded-full bg-story-surface/70 backdrop-blur-md text-white flex items-center justify-center"
                >
                  <Icon name="close" className="text-[18px]" />
                </button>
              </div>
            </div>
          </header>

          {/* Touch Area */}
          <div
            className="relative z-10 flex-1 flex items-center justify-between px-3 cursor-pointer"
            onPointerDown={(e) => {
              startX.current = e.clientX;
              holdTimer.current = window.setTimeout(() => setPaused(true), 160);
            }}
            onPointerUp={(e) => {
              if (holdTimer.current) window.clearTimeout(holdTimer.current);
              if (paused) {
                setPaused(false);
                return;
              }
              dismissHints();
              const dx = e.clientX - startX.current;
              if (Math.abs(dx) > 35) {
                jumpTo(dx < 0 ? idx + 1 : idx - 1, dx < 0 ? 'down' : 'up');
              } else {
                const rect = e.currentTarget.getBoundingClientRect();
                const isPrev = e.clientX - rect.left < rect.width / 2;
                jumpTo(isPrev ? idx - 1 : idx + 1, isPrev ? 'up' : 'down');
              }
            }}
          >
            {hintsVisible && (
              <>
                <div className="w-1/3 flex items-center justify-start pointer-events-none">
                  <div className="flex items-center gap-1 bg-story-surface/75 backdrop-blur-sm border border-white/15 rounded-lg px-2 py-1.5">
                    <Icon name="chevron_left" className="text-[16px] text-white/90" />
                    <span className="text-[10px] leading-tight text-white/90">
                      tap or swipe for back story
                    </span>
                  </div>
                </div>
                <div className="w-1/3 flex items-center justify-center pointer-events-none">
                  <div className="bg-story-surface/75 backdrop-blur-sm border border-white/15 rounded-lg px-2.5 py-1.5 text-center">
                    <span className="text-[10px] leading-tight text-white/90">
                      press and hold to pause
                    </span>
                  </div>
                </div>
                <div className="w-1/3 flex items-center justify-end pointer-events-none">
                  <div className="flex items-center gap-1 bg-story-surface/75 backdrop-blur-sm border border-white/15 rounded-lg px-2 py-1.5 text-right">
                    <span className="text-[10px] leading-tight text-white/90">
                      tap or swipe for next story
                    </span>
                    <Icon name="chevron_right" className="text-[16px] text-white/90" />
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Bottom Wheel & Reply */}
          <footer className="relative z-20 px-4 pb-4 pt-8 bg-gradient-to-t from-black via-black/90 to-transparent flex flex-col gap-2.5">
            {currentStory.caption && (
              <p className="text-xs text-white/95 font-medium bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-white/10">
                {currentStory.caption}
              </p>
            )}

            <div
              key={currentStory.id}
              className={`flex flex-col gap-2.5 overflow-hidden ${animClass}`}
            >
              {/* Upcoming */}
              <div className="flex flex-col gap-1 pl-1">
                <button
                  type="button"
                  onClick={() => {
                    dismissHints();
                    jumpTo(next2, 'down');
                  }}
                  className="flex items-center gap-1.5 opacity-85 hover:opacity-100 w-fit"
                >
                  <SafeImage
                    src={stories[next2].avatar}
                    alt={stories[next2].user}
                    className="w-3.5 h-3.5 rounded-full object-cover"
                  />
                  <span className="text-[10px] text-white/90">{stories[next2].user}</span>
                  <span className="text-[10px] font-mono text-white/80">+3</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    dismissHints();
                    jumpTo(next1, 'down');
                  }}
                  className="flex items-center gap-1.5 w-fit"
                >
                  <span className="rounded-full nearby-ring flex items-center justify-center">
                    <SafeImage
                      src={stories[next1].avatar}
                      alt={stories[next1].user}
                      className="w-4 h-4 rounded-full object-cover border border-story-surface"
                    />
                  </span>
                  <span className="text-[11px] font-medium text-dark-primary">
                    {stories[next1].user}
                  </span>
                </button>
              </div>

              {/* Current User Row */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={openStoryProfile}
                  className={`relative shrink-0 rounded-full p-0.5 ${
                    currentStory.type === 'offer'
                      ? 'border-2 border-dashed border-dark-primary'
                      : 'nearby-ring'
                  }`}
                >
                  <SafeImage
                    src={currentStory.avatar}
                    alt={currentStory.user}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  {currentStory.isBiz && (
                    <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full nearby-gradient flex items-center justify-center border border-story-surface">
                      <Icon name="business_center" className="text-[8px]" />
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={openStoryProfile}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="flex items-center gap-1">
                    <span className="font-headline text-[13px] font-semibold text-white truncate">
                      {currentStory.user}
                    </span>
                    <Icon name="verified" filled className="text-[14px] text-dark-primary" />
                    <span className="text-[11px] text-white/80 ml-1">{currentStory.time}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-white/85">
                    <Icon name="music_note" className="text-[13px] text-dark-primary" />
                    <span className="truncate">{currentStory.song}</span>
                  </div>
                </button>
              </div>

              {/* Watched */}
              <div className="flex flex-col gap-1 pl-1">
                <button
                  type="button"
                  onClick={() => {
                    dismissHints();
                    jumpTo(prev1, 'up');
                  }}
                  className="flex items-center gap-1.5 opacity-80 hover:opacity-100 w-fit"
                >
                  <SafeImage
                    src={stories[prev1].avatar}
                    alt={stories[prev1].user}
                    className="w-3.5 h-3.5 rounded-full object-cover"
                  />
                  <span className="text-[10px] text-white/90">{stories[prev1].user}</span>
                  <span className="text-[10px] font-mono text-white/80">+2</span>
                </button>
              </div>
            </div>

            {/* Reply + Heart + Share */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!replyText.trim()) return;
                if (currentStory.shopId) {
                  sendChatMessage(currentStory.shopId, replyText);
                }
                showToast(`Reply sent to ${currentStory.user}`);
                setReplyText('');
              }}
              className="flex items-center gap-2 pt-1"
            >
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Reply to ${currentStory.user}...`}
                aria-label={`Reply to ${currentStory.user}`}
                className="flex-1 bg-transparent border border-white/30 rounded-full px-4 py-2 text-[13px] text-white placeholder:text-white/70 focus:border-dark-primary focus:outline-none"
              />
              <button
                type="button"
                aria-label="Like story"
                onClick={() => toggleStoryLike(currentStory.id)}
                className="w-10 h-10 rounded-full border border-white/20 bg-story-surface/80 text-white flex items-center justify-center shrink-0"
              >
                <Icon
                  name="favorite"
                  filled={Boolean(currentStory.liked)}
                  className={`text-[20px] ${currentStory.liked ? 'text-dark-primary' : ''}`}
                />
              </button>
              <button
                type="button"
                aria-label="Share story"
                onClick={() => showToast(`Shared ${currentStory.user}'s story`)}
                className="w-10 h-10 rounded-full border border-white/20 bg-story-surface/80 text-white flex items-center justify-center shrink-0"
              >
                <Icon name="send" className="text-[20px]" />
              </button>
            </form>

            <p className="text-[10px] text-white/70 text-center leading-tight">
              Tap name for profile · Tap/swipe left/right = prev/next · Hold = pause
            </p>
          </footer>
        </div>
      </div>
    </AppShell>
  );
};
