import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { VULNERABILITIES_FETCH_URL } from '../../AppConstants';
import { useFeatureFlag } from '../../Utilities/Hooks';
import { useVulnerabilityResultsReadKesselProbe } from '../../Utilities/hooks/useVulnerabilityResultsReadKesselProbe';
import CvesWidget from './CvesWidget';
import messages from '../../Messages';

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

jest.mock(
  '../../Utilities/hooks/useVulnerabilityResultsReadKesselProbe',
  () => ({
    __esModule: true,
    useVulnerabilityResultsReadKesselProbe: jest.fn(),
  }),
);

jest.mock('../../Utilities/Hooks', () => ({
  __esModule: true,
  useFeatureFlag: jest.fn(),
}));

jest.mock('@redhat-cloud-services/frontend-components/useChrome', () => ({
  __esModule: true,
  default: () => ({
    isBeta: () => false,
    getBundle: () => 'insights',
    getApplication: () => 'dashboard',
  }),
  useChrome: () => ({
    isBeta: () => false,
    getBundle: () => 'insights',
    getApplication: () => 'dashboard',
  }),
}));

const mockApi = { get: jest.fn() };

const mockUseInterceptors = useAxiosWithPlatformInterceptors as jest.Mock;
const mockUsePermissions = usePermissions as jest.Mock;
const mockUseKesselProbe = useVulnerabilityResultsReadKesselProbe as jest.Mock;
const mockUseFeatureFlag = useFeatureFlag as jest.Mock;

const mockDashboard = (payload: {
  cves_total?: number;
  exploited_cves_count?: number;
  rules_cves_total?: number;
}) => {
  mockApi.get = jest.fn(() => Promise.resolve(payload));
};

const renderWidget = () =>
  render(
    <BrowserRouter>
      <IntlProvider locale="en" messages={messages as never}>
        <CvesWidget />
      </IntlProvider>
    </BrowserRouter>,
  );

describe('CvesWidget', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseInterceptors.mockReturnValue(mockApi);
    mockUseFeatureFlag.mockReturnValue(false);
    mockUsePermissions.mockReturnValue({
      hasAccess: true,
      isLoading: false,
    });
    mockUseKesselProbe.mockReturnValue({
      hasAccess: true,
      isLoading: false,
    });
  });

  it('should fetch the vulnerability dashboard through the platform axios instance', async () => {
    mockDashboard({
      cves_total: 3261,
      exploited_cves_count: 45,
      rules_cves_total: 39,
    });
    renderWidget();

    await waitFor(() => expect(screen.getByText('45')).toBeVisible());
    expect(mockUseKesselProbe).not.toHaveBeenCalled();
    expect(mockApi.get).toHaveBeenCalledWith(VULNERABILITIES_FETCH_URL);
  });

  it('should render the known exploits default state with filtered links', async () => {
    mockDashboard({
      cves_total: 3261,
      exploited_cves_count: 45,
      rules_cves_total: 39,
    });
    renderWidget();

    await waitFor(() => expect(screen.getByText('45')).toBeVisible());
    expect(
      screen.getByText('CVEs with known exploits impacting 1 or more systems'),
    ).toBeVisible();
    expect(screen.getByRole('tab', { name: 'Known exploits' })).toHaveAttribute(
      'aria-selected',
      'true',
    );

    expect(
      screen.getByRole('link', { name: 'Known exploits count' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('known_exploit=true&affecting=true'),
    );
    expect(
      screen.getByRole('link', { name: 'View known exploits' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('known_exploit=true&affecting=true'),
    );
    // View all lives in the grid card header via frontend.yaml headerLink
    expect(
      screen.queryByRole('link', { name: 'View all' }),
    ).not.toBeInTheDocument();
  });

  it('should switch to the security rules tab and update links', async () => {
    mockDashboard({
      cves_total: 3261,
      exploited_cves_count: 45,
      rules_cves_total: 39,
    });
    renderWidget();

    await waitFor(() => expect(screen.getByText('45')).toBeVisible());
    fireEvent.click(screen.getByRole('tab', { name: 'Security rules' }));

    await waitFor(() => expect(screen.getByText('39')).toBeVisible());
    expect(
      screen.getByText('CVEs with security rules impacting 1 or more systems'),
    ).toBeVisible();
    expect(
      screen.getByRole('link', { name: 'Security rules count' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('rule_presence=true&affecting=true'),
    );
    expect(
      screen.getByRole('link', { name: 'View security rules' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('rule_presence=true&affecting=true'),
    );
  });

  it('should render the empty state when there are no CVEs', async () => {
    mockDashboard({
      cves_total: 0,
      exploited_cves_count: 0,
      rules_cves_total: 0,
    });
    renderWidget();

    await waitFor(() => expect(screen.getByText('No CVEs')).toBeVisible());
    expect(
      screen.getByText(/No CVEs with Errata are impacting your systems/),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Learn more' })).toBeVisible();
    expect(screen.getByRole('tab', { name: 'Known exploits' })).toBeVisible();
  });

  it('should render the access-denied state without fetching when RBAC denies access', async () => {
    mockUsePermissions.mockReturnValue({
      hasAccess: false,
      isLoading: false,
    });
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByText('Contact your administrator to access this service'),
      ).toBeVisible(),
    );
    expect(screen.queryByText('View known exploits')).not.toBeInTheDocument();
    expect(mockApi.get).not.toHaveBeenCalled();
  });

  it('should gate on the Kessel probe when the kessel_enabled flag is on', async () => {
    mockUseFeatureFlag.mockImplementation(
      (flag: string) => flag === 'insights-dashboard.kessel_enabled',
    );
    mockUseKesselProbe.mockReturnValue({
      hasAccess: false,
      isLoading: false,
    });
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByText('Contact your administrator to access this service'),
      ).toBeVisible(),
    );
    expect(mockApi.get).not.toHaveBeenCalled();
    expect(mockUsePermissions).not.toHaveBeenCalled();
  });

  it('should not render content or fetch while permissions resolve', async () => {
    mockUsePermissions.mockReturnValue({
      hasAccess: false,
      isLoading: true,
    });
    renderWidget();

    expect(screen.queryByText('View known exploits')).not.toBeInTheDocument();
    expect(
      screen.queryByText('Contact your administrator to access this service'),
    ).not.toBeInTheDocument();
    expect(mockApi.get).not.toHaveBeenCalled();
  });

  it('should render the error state when the fetch fails', async () => {
    mockApi.get = jest.fn(() => Promise.reject(new Error('boom')));
    renderWidget();

    await waitFor(() =>
      expect(screen.getByText('Something went wrong')).toBeVisible(),
    );
    expect(screen.getByRole('link', { name: 'Get help' })).toBeVisible();
    expect(screen.getByRole('tab', { name: 'Known exploits' })).toBeVisible();
  });
});
