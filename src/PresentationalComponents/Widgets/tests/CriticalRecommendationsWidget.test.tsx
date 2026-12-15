import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL } from '../../../AppConstants';
import { useFeatureFlag } from '../../../Utilities/Hooks';
import CriticalRecommendationsWidget from '../CriticalRecommendationsWidget';
import messages from '../../../Messages';

jest.mock(
  '@redhat-cloud-services/frontend-components-utilities/interceptors',
  () => ({
    __esModule: true,
    useAxiosWithPlatformInterceptors: jest.fn(),
  }),
);

jest.mock(
  '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook',
  () => ({
    __esModule: true,
    usePermissions: jest.fn(),
  }),
);

jest.mock('../../../Utilities/Hooks', () => ({
  __esModule: true,
  useFeatureFlag: jest.fn(() => false),
}));

jest.mock('@redhat-cloud-services/frontend-components/useChrome', () => {
  const chrome = {
    isBeta: () => false,
    getBundle: () => 'insights',
    getApplication: () => 'dashboard',
  };
  return { __esModule: true, default: () => chrome, useChrome: () => chrome };
});

const mockApi = { get: jest.fn() };
const mockUseInterceptors = useAxiosWithPlatformInterceptors as jest.Mock;
const mockUsePermissions = usePermissions as jest.Mock;

const RULE = {
  rule_id: 'kernel|INITRAMFS_MISSING',
  description: 'Missing initramfs',
};

const renderWidget = () =>
  render(
    <BrowserRouter>
      <IntlProvider locale="en" messages={messages as never}>
        <CriticalRecommendationsWidget />
      </IntlProvider>
    </BrowserRouter>,
  );

describe('CriticalRecommendationsWidget', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useFeatureFlag as jest.Mock).mockReturnValue(false);
    mockUseInterceptors.mockReturnValue(mockApi);
    mockUsePermissions.mockReturnValue({ hasAccess: true, isLoading: false });
  });

  it('fetches critical rules and links to the recommendation and filtered view-all', async () => {
    mockApi.get = jest.fn(() =>
      Promise.resolve({ data: [RULE], meta: { count: 1 } }),
    );
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByRole('link', { name: RULE.description }),
      ).toBeVisible(),
    );

    expect(mockApi.get).toHaveBeenCalledWith(
      ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL,
    );
    expect(
      screen.getByRole('link', { name: RULE.description }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent(RULE.rule_id)),
    );
    expect(
      screen.getByRole('link', { name: 'View all recommendations' }),
    ).toHaveAttribute('href', expect.stringContaining('total_risk=4'));
  });

  it('does not fetch when access is denied', async () => {
    mockUsePermissions.mockReturnValue({ hasAccess: false, isLoading: false });
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByText('Contact your administrator to access this service'),
      ).toBeVisible(),
    );
    expect(mockApi.get).not.toHaveBeenCalled();
  });
});
