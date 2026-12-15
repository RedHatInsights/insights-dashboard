import React from 'react';
import { useIntl } from 'react-intl';
import InsightsLink from '@redhat-cloud-services/frontend-components/InsightsLink/InsightsLink';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { Button } from '@patternfly/react-core/dist/esm/components/Button';
import { Flex, FlexItem } from '@patternfly/react-core/dist/esm/layouts';
import { SeverityCriticalIcon } from '@patternfly/react-icons';
import {
  ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL,
  ADVISOR_CRITICAL_RECOMMENDATIONS_VIEW_ALL_PATH,
  ADVISOR_LEARN_MORE_URL,
} from '../../AppConstants';
import { useFeatureFlag } from '../../Utilities/Hooks';
import { useAdvisorRecommendationsReadKesselProbe } from '../../Utilities/hooks/useAdvisorRecommendationsReadKesselProbe';
import { useWidgetData } from './hooks/useWidgetData';
import WidgetStates, { type WidgetUIState } from './WidgetStates';
import messages from '../../Messages';
import './Widgets.scss';

interface AdvisorRule {
  rule_id: string;
  description: string;
  impacted_systems_count?: number;
}

interface AdvisorRulesPayload {
  data?: AdvisorRule[];
  meta?: { count?: number };
}

type AdvisorInsightsLinkProps = {
  to: string;
  app: string;
  className?: string;
  children: React.ReactNode;
};

const AdvisorInsightsLink = InsightsLink as unknown as (
  props: AdvisorInsightsLinkProps,
) => JSX.Element;

type LinkButtonProps = React.ComponentProps<typeof Button> & {
  to: string;
  app?: string;
};

const LinkButton = Button as unknown as (props: LinkButtonProps) => JSX.Element;

const ADVISOR_READ_PERMISSIONS = ['advisor:*:*', 'advisor:*:read'];

interface CriticalRecommendationsWidgetContentProps {
  hasAccess?: boolean;
  isAccessLoading: boolean;
}

const CriticalRecommendationsWidgetContent = ({
  hasAccess,
  isAccessLoading,
}: CriticalRecommendationsWidgetContentProps) => {
  const intl = useIntl();

  const { data, state, refetch } = useWidgetData(
    async (api) => {
      const payload = (await api.get(
        ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL,
      )) as unknown as AdvisorRulesPayload;

      return (
        payload?.data?.map((rule) => ({
          id: rule.rule_id,
          description: rule.description,
          systemsImpacted: rule.impacted_systems_count ?? 0,
        })) ?? []
      );
    },
    {
      enabled: hasAccess && !isAccessLoading,
      isEmpty: (result) => result.length === 0,
    },
  );

  const uiState: WidgetUIState =
    !hasAccess && !isAccessLoading ? 'access-denied' : state;

  return (
    <div className="insd-c-critical-recommendations-widget pf-v6-u-h-100 pf-v6-u-p-md">
      <WidgetStates
        state={uiState}
        onRetry={refetch}
        emptyTitle={intl.formatMessage(
          messages.criticalRecommendationsWidgetEmptyTitle,
        )}
        emptyBody={intl.formatMessage(
          messages.criticalRecommendationsWidgetEmptyBody,
        )}
        accessDeniedBody={null}
        emptyAction={
          <Button
            variant="secondary"
            component="a"
            href={ADVISOR_LEARN_MORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {intl.formatMessage(messages.widgetStateAccessDeniedLearnMore)}
          </Button>
        }
      >
        <Flex direction={{ default: 'column' }} className="pf-v6-u-h-100">
          <FlexItem flex={{ default: 'flex_1' }}>
            <Flex
              direction={{ default: 'column' }}
              spaceItems={{ default: 'spaceItemsMd' }}
            >
              {(data ?? []).map((rule) => (
                <Flex
                  key={rule.id}
                  className="insd-c-critical-recommendations-widget__item"
                  alignItems={{ default: 'alignItemsFlexStart' }}
                  flexWrap={{ default: 'nowrap' }}
                  gap={{ default: 'gapSm' }}
                >
                  <FlexItem>
                    <SeverityCriticalIcon
                      className="insd-c-critical-recommendations-widget__icon"
                      aria-hidden="true"
                    />
                  </FlexItem>
                  <FlexItem flex={{ default: 'flex_1' }}>
                    <AdvisorInsightsLink
                      app="advisor"
                      to={`/recommendations/${encodeURIComponent(rule.id)}`}
                      className="insd-c-critical-recommendations-widget__link"
                    >
                      {rule.description}
                    </AdvisorInsightsLink>
                    <div className="insd-c-critical-recommendations-widget__impact pf-v6-u-font-size-sm pf-v6-u-color-200">
                      {intl.formatMessage(
                        messages.criticalRecommendationsWidgetSystemsImpacted,
                        { count: rule.systemsImpacted },
                      )}
                    </div>
                  </FlexItem>
                </Flex>
              ))}
            </Flex>
          </FlexItem>
          <FlexItem alignSelf={{ default: 'alignSelfCenter' }}>
            <LinkButton
              variant="secondary"
              component={AdvisorInsightsLink}
              app="advisor"
              to={ADVISOR_CRITICAL_RECOMMENDATIONS_VIEW_ALL_PATH}
            >
              {intl.formatMessage(
                messages.criticalRecommendationsWidgetViewAll,
              )}
            </LinkButton>
          </FlexItem>
        </Flex>
      </WidgetStates>
    </div>
  );
};

const CriticalRecommendationsWidgetWithRbac = () => {
  const { hasAccess, isLoading } = usePermissions(
    'advisor',
    ADVISOR_READ_PERMISSIONS,
  );

  return (
    <CriticalRecommendationsWidgetContent
      hasAccess={hasAccess}
      isAccessLoading={isLoading}
    />
  );
};

const CriticalRecommendationsWidgetWithKessel = () => {
  const { hasAccess, isLoading } = useAdvisorRecommendationsReadKesselProbe();
  return (
    <CriticalRecommendationsWidgetContent
      hasAccess={hasAccess}
      isAccessLoading={isLoading}
    />
  );
};

const CriticalRecommendationsWidget = () => {
  const isKesselEnabled = useFeatureFlag('insights-dashboard.kessel_enabled');

  return isKesselEnabled ? (
    <CriticalRecommendationsWidgetWithKessel />
  ) : (
    <CriticalRecommendationsWidgetWithRbac />
  );
};

export default CriticalRecommendationsWidget;
