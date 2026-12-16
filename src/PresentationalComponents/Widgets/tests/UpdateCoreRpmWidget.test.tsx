import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { PATCH_INSIGHTS_CORE_PACKAGE_FETCH_URL } from '../../../AppConstants';
import UpdateCoreRpmWidget from '../UpdateCoreRpmWidget';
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
  () => ({ __esModule: true, usePermissions: jest.fn() }),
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
const mockUsePermissions = usePermissions as jest.Mock;

const renderWidget = () =>
  render(
    <BrowserRouter>
      <IntlProvider locale="en" messages={messages as never}>
        <UpdateCoreRpmWidget />
      </IntlProvider>
    </BrowserRouter>,
  );

describe('UpdateCoreRpmWidget', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useAxiosWithPlatformInterceptors as jest.Mock).mockReturnValue(mockApi);
    mockUsePermissions.mockReturnValue({ hasAccess: true, isLoading: false });
  });

  it('fetches insights-core and links to the package page', async () => {
    mockApi.get = jest.fn(() =>
      Promise.resolve({ data: { systems_applicable: 150 } }),
    );
    renderWidget();

    await waitFor(() =>
      expect(screen.getByText('150 systems impacted')).toBeVisible(),
    );
    expect(mockApi.get).toHaveBeenCalledWith(
      PATCH_INSIGHTS_CORE_PACKAGE_FETCH_URL,
    );
    expect(
      screen.getByRole('link', { name: 'View affected systems' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('/packages/insights-core'),
    );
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
