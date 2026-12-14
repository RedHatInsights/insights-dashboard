import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { VULNERABILITIES_FETCH_URL } from '../../../AppConstants';
import { useFeatureFlag } from '../../../Utilities/Hooks';
import { useVulnerabilityResultsReadKesselProbe } from '../../../Utilities/hooks/useVulnerabilityResultsReadKesselProbe';
import CvesSeverityWidget from '../CvesSeverityWidget';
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

jest.mock(
  '../../../Utilities/hooks/useVulnerabilityResultsReadKesselProbe',
  () => ({
    __esModule: true,
    useVulnerabilityResultsReadKesselProbe: jest.fn(),
  }),
);

jest.mock('../../../Utilities/Hooks', () => ({
  __esModule: true,
  useFeatureFlag: jest.fn(),
}));

jest.mock('../../../ChartTemplates/PieChart/PieChartTemplate', () => ({
  __esModule: true,
  PieChart: () => <div data-testid="cves-severity-chart" />,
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
  cves_by_severity?: {
    '8to10'?: { count?: number };
    '4to7.9'?: { count?: number };
    '0to3.9'?: { count?: number };
  };
}) => {
  mockApi.get = jest.fn(() => Promise.resolve(payload));
};

const renderWidget = () =>
  render(
    <BrowserRouter>
      <IntlProvider locale="en" messages={messages as never}>
        <CvesSeverityWidget />
      </IntlProvider>
    </BrowserRouter>,
  );

describe('CvesSeverityWidget', () => {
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
      cves_by_severity: {
        '8to10': { count: 76 },
        '4to7.9': { count: 1352 },
        '0to3.9': { count: 1833 },
      },
    });
    renderWidget();

    await waitFor(() => expect(screen.getByText('76')).toBeVisible());
    expect(mockUseKesselProbe).not.toHaveBeenCalled();
    expect(mockApi.get).toHaveBeenCalledWith(VULNERABILITIES_FETCH_URL);
  });

  it('should render severity buckets with filtered links and the view-all CTA', async () => {
    mockDashboard({
      cves_total: 3261,
      cves_by_severity: {
        '8to10': { count: 76 },
        '4to7.9': { count: 1352 },
        '0to3.9': { count: 1833 },
      },
    });
    renderWidget();

    await waitFor(() =>
      expect(screen.getByTestId('cves-severity-chart')).toBeVisible(),
    );

    expect(screen.getByText('Critical 8.0-10.0')).toBeVisible();
    expect(screen.getByText('Important 4.0-7.9')).toBeVisible();
    expect(screen.getByText('Moderate 0.0-3.9')).toBeVisible();
    expect(screen.getByText('76')).toBeVisible();
    expect(screen.getByText('1,352')).toBeVisible();
    expect(screen.getByText('1,833')).toBeVisible();

    expect(
      screen.getByRole('link', { name: 'Critical 8.0-10.0' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining(
        'cvss_from=8&cvss_to=10&advisory_available=true&affecting=true',
      ),
    );
    expect(screen.getByRole('link', { name: 'View all CVEs' })).toHaveAttribute(
      'href',
      expect.stringContaining('/insights/vulnerability/cves'),
    );
    expect(
      screen.queryByRole('link', { name: 'View all' }),
    ).not.toBeInTheDocument();
  });

  it('should render the empty state when there are no CVEs', async () => {
    mockDashboard({
      cves_total: 0,
      cves_by_severity: {
        '8to10': { count: 0 },
        '4to7.9': { count: 0 },
        '0to3.9': { count: 0 },
      },
    });
    renderWidget();

    await waitFor(() => expect(screen.getByText('No CVEs')).toBeVisible());
    expect(
      screen.getByText(
        'CVEs with severity ratings impacting your connected systems will appear here.',
      ),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Learn more' })).toBeVisible();
    expect(screen.queryByTestId('cves-severity-chart')).not.toBeInTheDocument();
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
    expect(screen.queryByText('View all CVEs')).not.toBeInTheDocument();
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

    expect(screen.queryByText('View all CVEs')).not.toBeInTheDocument();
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
    expect(screen.queryByTestId('cves-severity-chart')).not.toBeInTheDocument();
  });
});
