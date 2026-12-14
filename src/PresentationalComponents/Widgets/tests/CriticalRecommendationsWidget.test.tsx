import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL } from '../../../AppConstants';
import { useFeatureFlag } from '../../../Utilities/Hooks';
import { useAdvisorRecommendationResultsReadKesselProbe } from '../../../Utilities/hooks/useAdvisorRecommendationResultsReadKesselProbe';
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

jest.mock(
  '../../../Utilities/hooks/useAdvisorRecommendationResultsReadKesselProbe',
  () => ({
    __esModule: true,
    useAdvisorRecommendationResultsReadKesselProbe: jest.fn(),
  }),
);

jest.mock('../../../Utilities/Hooks', () => ({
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
const mockUseKesselProbe =
  useAdvisorRecommendationResultsReadKesselProbe as jest.Mock;
const mockUseFeatureFlag = useFeatureFlag as jest.Mock;

const mockRules = (payload: {
  meta?: { count?: number };
  data?: Array<{
    rule_id?: string;
    description?: string;
    impacted_systems_count?: number;
  }>;
}) => {
  mockApi.get = jest.fn(() => Promise.resolve(payload));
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

  it('should fetch critical advisor recommendations through the platform axios instance', async () => {
    mockRules({
      meta: { count: 2 },
      data: [
        {
          rule_id: 'kernel|INITRAMFS_MISSING',
          description:
            'The system is unable to boot when the default kernel initramfs file does not exist',
          impacted_systems_count: 150,
        },
      ],
    });
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByText(
          'The system is unable to boot when the default kernel initramfs file does not exist',
        ),
      ).toBeVisible(),
    );
    expect(mockUseKesselProbe).not.toHaveBeenCalled();
    expect(mockApi.get).toHaveBeenCalledWith(
      ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL,
    );
  });

  it('should render recommendation links and the view-all CTA', async () => {
    mockRules({
      meta: { count: 2 },
      data: [
        {
          rule_id: 'kernel|INITRAMFS_MISSING',
          description:
            'The system is unable to boot when the default kernel initramfs file does not exist',
          impacted_systems_count: 150,
        },
        {
          rule_id: 'ae_eol|AE_EOL_ERROR',
          description:
            'Red Hat has discontinued technical support services as well as software maintenance services for the End-of-Life Ansible Automation Platform',
          impacted_systems_count: 150,
        },
      ],
    });
    renderWidget();

    await waitFor(() =>
      expect(screen.getAllByText('150 systems impacted')).toHaveLength(2),
    );

    expect(
      screen.getByRole('link', {
        name: 'The system is unable to boot when the default kernel initramfs file does not exist',
      }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining(
        '/insights/advisor/recommendations/kernel|INITRAMFS_MISSING',
      ),
    );
    expect(
      screen.getByRole('link', { name: 'View all recommendations' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining(
        'sort=-total_risk&total_risk=4&reports_shown=true&impacting=true',
      ),
    );
    expect(
      screen.queryByRole('link', { name: 'View all' }),
    ).not.toBeInTheDocument();
  });

  it('should render the empty state when there are no critical recommendations', async () => {
    mockRules({
      meta: { count: 0 },
      data: [],
    });
    renderWidget();

    await waitFor(() =>
      expect(screen.getByText('No Recommendations')).toBeVisible(),
    );
    expect(
      screen.getByText(
        'Advisor recommendations for maintaining the health of your RHEL systems will appear here.',
      ),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Learn more' })).toBeVisible();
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
    expect(
      screen.queryByRole('link', { name: 'View all recommendations' }),
    ).not.toBeInTheDocument();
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

    expect(
      screen.queryByRole('link', { name: 'View all recommendations' }),
    ).not.toBeInTheDocument();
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
  });
});
