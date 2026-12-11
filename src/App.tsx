/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { NearbyProvider, useNearby } from './context/NearbyContext';
import { AnalyticsDashboardScreen } from './screens/AnalyticsDashboardScreen';
import { CreatePostScreen } from './screens/CreatePostScreen';
import { ExploreMapScreen } from './screens/ExploreMapScreen';
import { HomeFeedScreen } from './screens/HomeFeedScreen';
import { LoginOnboardingScreen } from './screens/LoginOnboardingScreen';
import { LoyaltyCouponsScreen } from './screens/LoyaltyCouponsScreen';
import { NavigationScreen } from './screens/NavigationScreen';
import { ProfileSetupScreen } from './screens/ProfileSetupScreen';
import { ProfileSwitcherScreen } from './screens/ProfileSwitcherScreen';
import { QuickReserveScreen } from './screens/QuickReserveScreen';
import { SettingsPrivacyScreen } from './screens/SettingsPrivacyScreen';
import { ShopChatScreen } from './screens/ShopChatScreen';
import { ShopLiveManagerScreen } from './screens/ShopLiveManagerScreen';
import { ShopProfileScreen } from './screens/ShopProfileScreen';
import { StoryViewerScreen } from './screens/StoryViewerScreen';
import { TopRatedScreen } from './screens/TopRatedScreen';

const NearbyRouter: React.FC = () => {
  const { screen } = useNearby();

  switch (screen) {
    case 'home':
      return <HomeFeedScreen />;
    case 'explore':
      return <ExploreMapScreen />;
    case 'create':
      return <CreatePostScreen />;
    case 'profile':
      return <ProfileSwitcherScreen />;
    case 'shop-profile':
      return <ShopProfileScreen />;
    case 'story-viewer':
      return <StoryViewerScreen />;
    case 'navigation':
      return <NavigationScreen />;
    case 'reserve':
      return <QuickReserveScreen />;
    case 'chat':
      return <ShopChatScreen />;
    case 'top-rated':
      return <TopRatedScreen />;
    case 'loyalty':
      return <LoyaltyCouponsScreen />;
    case 'shop-manager':
      return <ShopLiveManagerScreen />;
    case 'analytics':
      return <AnalyticsDashboardScreen />;
    case 'settings':
      return <SettingsPrivacyScreen />;
    case 'login':
      return <LoginOnboardingScreen />;
    case 'profile-setup':
      return <ProfileSetupScreen />;
    default:
      return <HomeFeedScreen />;
  }
};

export default function App() {
  return (
    <NearbyProvider>
      <NearbyRouter />
    </NearbyProvider>
  );
}
