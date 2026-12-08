import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { PATCHMAN_ADVISORIES_FETCH_URL } from '../../../AppConstants';
import PatchesWidget from '../PatchesWidget';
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

const mockSubtotals = (
  subtotals: Partial<
    Record<'security' | 'bugfix' | 'enhancement', number>
  > = {},
) => {
  mockApi.get = jest.fn(() => Promise.resolve({ meta: { subtotals } }));
};

const renderWidget = () =>
  render(
    <BrowserRouter>
      <IntlProvider locale="en" messages={messages as never}>
        <PatchesWidget />
      </IntlProvider>
    </BrowserRouter>,
  );

describe('PatchesWidget', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseInterceptors.mockReturnValue(mockApi);
    mockUsePermissions.mockReturnValue({
      hasAccess: true,
      isLoading: false,
    });
  });

  it('should fetch advisory subtotals through the platform axios instance', async () => {
    mockSubtotals({ security: 76, bugfix: 1352, enhancement: 490 });
    renderWidget();

    await waitFor(() => expect(screen.getAllByText('76')).not.toHaveLength(0));
    expect(mockApi.get).toHaveBeenCalledWith(PATCHMAN_ADVISORIES_FETCH_URL);
    expect(mockApi.get).toHaveBeenCalledTimes(1);
    // each count and label appears in both the legend and the pie
    // chart's visually-hidden accessibility table
    expect(screen.getAllByText('Security advisories').length).toBeGreaterThan(
      1,
    );
    expect(screen.getAllByText('Bug fixes').length).toBeGreaterThan(1);
    expect(screen.getAllByText('Enhancements').length).toBeGreaterThan(1);
    // the legend formats counts, the a11y table does not
    expect(screen.getByText('1,352')).toBeVisible();
    expect(screen.getAllByText('490')).not.toHaveLength(0);
    expect(screen.getByText('1352')).toBeVisible();
  });

  it('should gate on the patch RBAC permissions', async () => {
    mockSubtotals({ security: 1 });
    renderWidget();

    expect(mockUsePermissions).toHaveBeenCalledWith('patch', [
      'patch:advisories:read',
      'patch:systems:read',
    ]);
    await waitFor(() => expect(screen.getAllByText('1')).not.toHaveLength(0));
  });

  it('should link each legend count to its pre-filtered advisories view', async () => {
    mockSubtotals({ security: 76, bugfix: 3, enhancement: 5 });
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByRole('link', { name: /76 Security advisories/ }),
      ).toHaveAttribute(
        'href',
        expect.stringContaining(
          'patch/advisories?offset=0&filter%5Badvisory_type_name%5D=security',
        ),
      ),
    );
    expect(screen.getByRole('link', { name: /3 Bug fixes/ })).toHaveAttribute(
      'href',
      expect.stringContaining('advisory_type_name%5D=bugfix'),
    );
    expect(
      screen.getByRole('link', { name: /5 Enhancements/ }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('advisory_type_name%5D=enhancement'),
    );
  });

  it('should link the CTA to the patch systems view', async () => {
    mockSubtotals({ security: 76 });
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByRole('link', { name: 'View affected systems' }),
      ).toBeVisible(),
    );
    expect(
      screen.getByRole('link', { name: 'View affected systems' }),
    ).toHaveAttribute(
      'href',
      expect.stringContaining('patch/systems?filter[stale]=false'),
    );
    // "View all" lives in the grid header via the widget config's
    // headerLink — the widget body must not render it
    expect(screen.queryByText('View all')).not.toBeInTheDocument();
  });

  it('should skeleton the pie and each legend line while loading', async () => {
    let resolveFetch: (value: unknown) => void = () => undefined;
    mockApi.get = jest.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );
    renderWidget();

    // the CTA renders immediately; the pie and every legend line
    // (dot, count and label) are skeleton bars
    expect(screen.getByTestId('patches-widget-pie-skeleton')).toBeVisible();
    expect(
      screen.getAllByTestId('patches-widget-legend-skeleton'),
    ).toHaveLength(3);
    expect(screen.queryByText('Security advisories')).not.toBeInTheDocument();
    expect(screen.queryByText('Bug fixes')).not.toBeInTheDocument();
    expect(screen.queryByText('Enhancements')).not.toBeInTheDocument();

    // data lands — skeletons are replaced by the legend and counts
    resolveFetch({ meta: { subtotals: { security: 76 } } });
    await waitFor(() => expect(screen.getAllByText('76')).not.toHaveLength(0));
    // each label appears in both the legend and the pie's a11y table
    expect(screen.getAllByText('Security advisories').length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText('Bug fixes').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Enhancements').length).toBeGreaterThan(0);
    expect(
      screen.queryByTestId('patches-widget-pie-skeleton'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryAllByTestId('patches-widget-legend-skeleton'),
    ).toHaveLength(0);
  });

  it('should show the empty state when every advisory count is zero', async () => {
    mockSubtotals({ security: 0, bugfix: 0, enhancement: 0 });
    renderWidget();

    await waitFor(() => expect(screen.getByText('No Patches')).toBeVisible());
    expect(
      screen.getByText(
        'Security advisories, bug fixes, and enhancements will appear here.',
      ),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Learn more' })).toHaveAttribute(
      'href',
      'https://docs.redhat.com/en/red-hat-insights',
    );
  });

  it('should show the access-denied state without fetching', async () => {
    mockSubtotals({ security: 76 });
    mockUsePermissions.mockReturnValue({
      hasAccess: false,
      isLoading: false,
    });
    renderWidget();

    await waitFor(() =>
      expect(screen.getByText(/Contact your administrator/)).toBeVisible(),
    );
    expect(mockApi.get).not.toHaveBeenCalled();
  });

  it('should show the error state with retry when the fetch fails', async () => {
    mockApi.get = jest.fn(() => Promise.reject(new Error('boom')));
    renderWidget();

    await waitFor(() =>
      expect(screen.getByText('Something went wrong')).toBeVisible(),
    );

    mockSubtotals({ security: 76 });
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
    await waitFor(() => expect(screen.getAllByText('76')).not.toHaveLength(0));
  });
});
