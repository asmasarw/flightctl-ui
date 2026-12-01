import * as React from 'react';
import { Content, Spinner, Stack, StackItem } from '@patternfly/react-core';

import { useAppContext } from '../../hooks/useAppContext';
import { ROUTE } from '../../hooks/useNavigate';
import { useTranslation } from '../../hooks/useTranslation';
import ListPage from '../ListPage/ListPage';
import DevicesTopTabs from '../Device/DevicesPage/DevicesTopTabs';
import DeviceOnboardingTabs from './DeviceOnboardingTabs';
import { useDeviceOnboardingAccess } from './useDeviceOnboardingAccess';

type DeviceOnboardingLayoutProps = {
  children: React.ReactNode;
};

const DeviceOnboardingLayout = ({ children }: DeviceOnboardingLayoutProps) => {
  const { t } = useTranslation();
  const {
    router: { appRoutes, Navigate },
  } = useAppContext();
  const { loading, canAccessOnboarding, firstAllowedRoute } = useDeviceOnboardingAccess();

  const description = t(
    'A device is approved automatically when its certificate is valid, exactly one approval policy matches, and all checks pass. Otherwise, its onboarding request needs review.',
  );
  const onboardingHref = firstAllowedRoute || appRoutes[ROUTE.ENROLLMENT_REQUESTS];

  if (loading) {
    return <Spinner size="lg" />;
  }

  if (!canAccessOnboarding) {
    return <Navigate to={appRoutes[ROUTE.DEVICES]} replace />;
  }

  return (
    <ListPage title={t('Devices')}>
      <DevicesTopTabs activeTab="onboarding" canAccessOnboarding onboardingHref={onboardingHref}>
        <Stack hasGutter>
          <StackItem>
            <Content component="p" data-testid="device-onboarding-description">
              {description}
            </Content>
          </StackItem>
          <StackItem>
            <DeviceOnboardingTabs />
          </StackItem>
          <StackItem>{children}</StackItem>
        </Stack>
      </DevicesTopTabs>
    </ListPage>
  );
};

export default DeviceOnboardingLayout;
