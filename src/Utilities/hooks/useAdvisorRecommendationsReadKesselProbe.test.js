import { renderHook, waitFor } from '@testing-library/react';
import { useAdvisorRecommendationsReadKesselProbe } from './useAdvisorRecommendationsReadKesselProbe';
import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL } from '../../AppConstants';

jest.mock(
  '@redhat-cloud-services/frontend-components-utilities/interceptors',
  () => ({
    useAxiosWithPlatformInterceptors: jest.fn(),
  }),
);

describe('useAdvisorRecommendationsReadKesselProbe', () => {
  beforeEach(() => {
    useAxiosWithPlatformInterceptors.mockReset();
  });

  it('sets hasAccess true when the probe succeeds (200)', async () => {
    const get = jest.fn().mockResolvedValue({ data: [] });
    useAxiosWithPlatformInterceptors.mockReturnValue({ get });

    const { result } = renderHook(() =>
      useAdvisorRecommendationsReadKesselProbe(),
    );

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(get).toHaveBeenCalledWith(
      ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL,
    );
    expect(result.current.hasAccess).toBe(true);
  });

  it('sets hasAccess false when the probe returns 403', async () => {
    const get = jest.fn().mockRejectedValue({ response: { status: 403 } });
    useAxiosWithPlatformInterceptors.mockReturnValue({ get });

    const { result } = renderHook(() =>
      useAdvisorRecommendationsReadKesselProbe(),
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.hasAccess).toBe(false);
  });

  it('sets hasAccess true on non-403 errors (500)', async () => {
    const get = jest.fn().mockRejectedValue({ response: { status: 500 } });
    useAxiosWithPlatformInterceptors.mockReturnValue({ get });

    const { result } = renderHook(() =>
      useAdvisorRecommendationsReadKesselProbe(),
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.hasAccess).toBe(true);
  });
});
