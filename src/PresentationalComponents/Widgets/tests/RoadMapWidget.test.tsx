import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import {
  INVENTORY_TOTAL_FETCH_URL,
  ROADMAP_LEARN_MORE_URL,
  ROADMAP_UPCOMING_FETCH_URL,
} from '../../../AppConstants';
import RoadMapWidget from '../RoadMapWidget';
import messages from '../../../Messages';

jest.mock(
  '@redhat-cloud-services/frontend-components-utilities/interceptors',
  () => ({
    __esModule: true,
    useAxiosWithPlatformInterceptors: jest.fn(),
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

interface UpcomingChange {
  type: string;
  details?: {
    deployedDate?: string | null;
  };
}

const toLocalDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate(),
  ).padStart(2, '0')}`;

const inWindow = () => ({ details: { deployedDate: toLocalDate(new Date()) } });

const mockResponses = (upcoming: UpcomingChange[], inventoryTotal: number) => {
  mockApi.get = jest.fn((url: string) => {
    if (url === ROADMAP_UPCOMING_FETCH_URL) {
      return Promise.resolve({ data: upcoming });
    }
    if (url === INVENTORY_TOTAL_FETCH_URL) {
      return Promise.resolve({ total: inventoryTotal });
    }
    return Promise.reject(new Error(`unexpected url: ${url}`));
  });
};

const renderWidget = () =>
  render(
    <BrowserRouter>
      <IntlProvider locale="en" messages={messages as never}>
        <RoadMapWidget />
      </IntlProvider>
    </BrowserRouter>,
  );

describe('RoadMapWidget', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseInterceptors.mockReturnValue(mockApi);
  });

  it('should fetch the roadmap counts through the platform axios instance', async () => {
    mockResponses(
      [
        { type: 'deprecation', ...inWindow() },
        { type: 'deprecation', ...inWindow() },
        { type: 'change', ...inWindow() },
        { type: 'addition', ...inWindow() },
        { type: 'addition', ...inWindow() },
        { type: 'addition', ...inWindow() },
      ],
      345,
    );
    renderWidget();

    await waitFor(() => expect(screen.getByText('2')).toBeVisible());
    expect(mockApi.get).toHaveBeenCalledWith(ROADMAP_UPCOMING_FETCH_URL);
    expect(mockApi.get).toHaveBeenCalledWith(INVENTORY_TOTAL_FETCH_URL);
    expect(screen.getByText('Deprecations')).toBeVisible();
    expect(screen.getByText('Changes')).toBeVisible();
    expect(screen.getByText('Additions & enhancements')).toBeVisible();
    expect(screen.getByText('1')).toBeVisible();
    expect(screen.getByText('3')).toBeVisible();
  });

  it('should count only changes deployed within the last month to date', async () => {
    mockResponses(
      [
        { type: 'deprecation', ...inWindow() },
        { type: 'deprecation', ...inWindow() },
        { type: 'deprecation', details: { deployedDate: '2020-01-01' } },
        { type: 'change', details: { deployedDate: null } },
        { type: 'change' },
        {
          type: 'change',
          details: {
            deployedDate: toLocalDate(
              new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
            ),
          },
        },
      ],
      345,
    );
    renderWidget();

    await waitFor(() => expect(screen.getByText('2')).toBeVisible());
    expect(screen.getByText('1')).toBeVisible();
    expect(screen.getByText('0')).toBeVisible();
  });

  it('should fold enhancements into additions', async () => {
    mockResponses(
      [
        { type: 'addition', ...inWindow() },
        { type: 'enhancement', ...inWindow() },
        { type: 'enhancement', ...inWindow() },
      ],
      345,
    );
    renderWidget();

    await waitFor(() => expect(screen.getByText('3')).toBeVisible());
  });

  it('should render zeros in the counts layout when nothing is relevant', async () => {
    mockResponses([], 345);
    renderWidget();

    await waitFor(() => expect(screen.getAllByText('0')).toHaveLength(3));
    expect(screen.getByText('Deprecations')).toBeVisible();
    expect(screen.getByRole('link', { name: 'View roadmap' })).toBeVisible();
    expect(screen.queryByText('No Roadmap')).not.toBeInTheDocument();
  });

  it('should show the Day 0 state when the inventory has no systems', async () => {
    mockResponses([], 0);
    renderWidget();

    await waitFor(() => expect(screen.getByText('No Roadmap')).toBeVisible());
    expect(
      screen.getByText(
        'View the latest updates on upcoming Red Hat Enterprise Linux features, tailored to your systems. Add systems to Inventory to view only upcoming features relevant to your organization.',
      ),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Learn more' })).toHaveAttribute(
      'href',
      ROADMAP_LEARN_MORE_URL,
    );
    expect(screen.queryByText('Deprecations')).not.toBeInTheDocument();
  });

  it('should degrade to the counts layout when the inventory check fails', async () => {
    mockApi.get = jest.fn((url: string) => {
      if (url === ROADMAP_UPCOMING_FETCH_URL) {
        return Promise.resolve({
          data: [{ type: 'deprecation', ...inWindow() }],
        });
      }
      return Promise.reject(new Error('inventory check failed'));
    });
    renderWidget();

    await waitFor(() => expect(screen.getByText('1')).toBeVisible());
    expect(screen.getByText('Deprecations')).toBeVisible();
    expect(screen.queryByText('No Roadmap')).not.toBeInTheDocument();
  });

  it('should render the access-denied state when the roadmap API answers 403', async () => {
    mockApi.get = jest.fn((url: string) => {
      if (url === ROADMAP_UPCOMING_FETCH_URL) {
        return Promise.reject(
          Object.assign(new Error('Forbidden'), {
            response: { status: 403 },
          }),
        );
      }
      return Promise.resolve({ total: 345 });
    });
    renderWidget();

    await waitFor(() =>
      expect(
        screen.getByText('Contact your administrator to access this service'),
      ).toBeVisible(),
    );
    expect(screen.queryByText('Deprecations')).not.toBeInTheDocument();
  });

  it('should render the error state when the fetch fails', async () => {
    mockApi.get = jest.fn(() => Promise.reject(new Error('boom')));
    renderWidget();

    await waitFor(() =>
      expect(screen.getByText('Something went wrong')).toBeVisible(),
    );
    expect(screen.getByRole('link', { name: 'Get help' })).toBeVisible();
  });

  it('should link the CTA to the relevant Roadmap view', async () => {
    mockResponses([{ type: 'deprecation', ...inWindow() }], 345);
    renderWidget();

    await waitFor(() =>
      expect(screen.getByRole('link', { name: 'View roadmap' })).toBeVisible(),
    );
    expect(screen.getByRole('link', { name: 'View roadmap' })).toHaveAttribute(
      'href',
      expect.stringContaining('planning/roadmap?viewFilter=relevant'),
    );
  });

  it('should keep the Visit roadmap link out of the body (the grid renders it in the header)', async () => {
    mockResponses([{ type: 'deprecation', ...inWindow() }], 345);
    renderWidget();

    await waitFor(() => expect(screen.getByText('1')).toBeVisible());
    expect(screen.queryByText('Visit roadmap')).not.toBeInTheDocument();
  });

  it('should render each stat as a single loading bar while loading', async () => {
    let resolveFetch: (value: unknown) => void = () => undefined;
    const pending = new Promise((resolve) => {
      resolveFetch = resolve;
    });
    mockApi.get = jest.fn(() => pending);
    renderWidget();

    expect(screen.getAllByTestId('roadmap-widget-stat-skeleton')).toHaveLength(
      3,
    );
    expect(screen.queryByText('Deprecations')).not.toBeInTheDocument();
    expect(screen.queryByText('Changes')).not.toBeInTheDocument();
    expect(
      screen.queryByText('Additions & enhancements'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('1')).not.toBeInTheDocument();

    resolveFetch({
      data: [{ type: 'deprecation', ...inWindow() }],
      total: 345,
    });
    await waitFor(() => expect(screen.getByText('1')).toBeVisible());
    expect(screen.getByText('Deprecations')).toBeVisible();
    expect(screen.getByText('Changes')).toBeVisible();
    expect(screen.getByText('Additions & enhancements')).toBeVisible();
    expect(
      screen.queryAllByTestId('roadmap-widget-stat-skeleton'),
    ).toHaveLength(0);
  });

  it('should show the reporting window the counts are computed from', async () => {
    mockResponses([{ type: 'deprecation', ...inWindow() }], 345);
    renderWidget();

    const end = new Date();
    const start = new Date(end.getFullYear(), end.getMonth() - 1, 1);
    const expected = `${start.toLocaleString('en', {
      month: 'short',
      day: 'numeric',
    })} - ${end.toLocaleString('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })}`;
    await waitFor(() => expect(screen.getByText(expected)).toBeVisible());
  });
});
