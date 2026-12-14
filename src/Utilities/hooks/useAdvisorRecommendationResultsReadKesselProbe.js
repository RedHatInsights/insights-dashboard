import { useAxiosWithPlatformInterceptors } from '@redhat-cloud-services/frontend-components-utilities/interceptors';
import { useEffect, useState } from 'react';
import { ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL } from '../../AppConstants';

export const useAdvisorRecommendationResultsReadKesselProbe = () => {
  const axios = useAxiosWithPlatformInterceptors();
  const [state, setState] = useState({
    isLoading: true,
    hasAccess: false,
  });

  useEffect(() => {
    const probe = async () => {
      try {
        await axios.get(ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL);
        setState({ hasAccess: true, isLoading: false });
      } catch (err) {
        const status = Number(err?.errors?.[0]?.status);
        setState({
          hasAccess: status === 403 ? false : true,
          isLoading: false,
        });
      }
    };

    probe();
  }, [axios]);

  return state;
};
