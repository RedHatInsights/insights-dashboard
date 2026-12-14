import React from 'react';
import { useIntl } from 'react-intl';
import InsightsLink from '@redhat-cloud-services/frontend-components/InsightsLink/InsightsLink';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { Button } from '@patternfly/react-core/dist/esm/components/Button';
import { Icon } from '@patternfly/react-core/dist/esm/components/Icon';
import { Flex, FlexItem } from '@patternfly/react-core/dist/esm/layouts';
import ExternalLinkAltIcon from '@patternfly/react-icons/dist/js/icons/external-link-alt-icon';
import { RhUiErrorFillIcon } from '@patternfly/react-icons';
import { ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL } from '../../AppConstants';
import { useFeatureFlag } from '../../Utilities/Hooks';
import { useAdvisorRecommendationResultsReadKesselProbe } from '../../Utilities/hooks/useAdvisorRecommendationResultsReadKesselProbe';
import { useWidgetData } from './hooks/useWidgetData';
import WidgetStates, { type WidgetUIState } from './WidgetStates';
import messages from '../../Messages';
import './Widgets.scss';

/** Local preview only — `'default' | 'empty'`, or `null` for live data. Do not commit. */
const FORCE_UI_STATE: 'default' | 'empty' | null = null;

const ADVISOR_LEARN_MORE_HREF =
  'https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/administer-ref_adv_assess_advisor_service_recommendations';

const VIEW_ALL_PATH =
  '/recommendations?sort=-total_risk&total_risk=4&reports_shown=true&impacting=true';

const ADVISOR_READ_PERMISSIONS = ['advisor:*:read'];

interface AdvisorRulePayload {
  rule_id?: string;
  description?: string;
  impacted_systems_count?: number;
}

interface AdvisorRulesListPayload {
  meta?: { count?: number };
  data?: AdvisorRulePayload[];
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
      )) as unknown as AdvisorRulesListPayload;

      const recommendations = (payload?.data ?? [])
        .filter((rule) => Boolean(rule.rule_id))
        .map((rule) => ({
          ruleId: rule.rule_id as string,
          description: rule.description ?? '',
          impactedSystemsCount: rule.impacted_systems_count ?? 0,
        }));

      return {
        total: payload?.meta?.count ?? recommendations.length,
        recommendations,
      };
    },
    {
      enabled: hasAccess && !isAccessLoading,
      isEmpty: (result) => result.total === 0,
    },
  );

  const uiState: WidgetUIState =
    FORCE_UI_STATE ??
    (!hasAccess && !isAccessLoading ? 'access-denied' : state);

  return (
    <div className="insd-c-critical-recommendations-widget pf-v6-u-h-100 pf-v6-u-display-flex pf-v6-u-flex-direction-column">
      {uiState === 'loading' ? (
        <WidgetStates state="loading" />
      ) : (
        <div className="pf-v6-u-flex-1 pf-v6-u-min-height pf-v6-u-display-flex pf-v6-u-flex-direction-column pf-v6-u-justify-content-center pf-v6-u-p-md">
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
                href={ADVISOR_LEARN_MORE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                icon={<ExternalLinkAltIcon />}
                iconPosition="end"
              >
                {intl.formatMessage(messages.widgetStateAccessDeniedLearnMore)}
              </Button>
            }
          >
            <Flex
              direction={{ default: 'column' }}
              justifyContent={{ default: 'justifyContentSpaceBetween' }}
              className="pf-v6-u-h-100"
              spaceItems={{ default: 'spaceItemsMd' }}
            >
              <FlexItem>
                <Flex
                  direction={{ default: 'column' }}
                  spaceItems={{ default: 'spaceItemsMd' }}
                >
                  {data?.recommendations.map((recommendation) => (
                    <Flex
                      key={recommendation.ruleId}
                      alignItems={{ default: 'alignItemsFlexStart' }}
                      flexWrap={{ default: 'nowrap' }}
                      gap={{ default: 'gapSm' }}
                    >
                      <Icon status="danger" isInline>
                        <RhUiErrorFillIcon />
                      </Icon>
                      <FlexItem>
                        <AdvisorInsightsLink
                          app="advisor"
                          to={`/recommendations/${recommendation.ruleId}`}
                          className="pf-v6-c-button pf-m-link pf-m-inline pf-v6-u-font-size-sm pf-v6-u-text-align-left"
                        >
                          {recommendation.description}
                        </AdvisorInsightsLink>
                        <div className="pf-v6-u-font-size-sm pf-v6-u-color-200">
                          {intl.formatMessage(messages.systemsImpacted, {
                            count: recommendation.impactedSystemsCount,
                          })}
                        </div>
                      </FlexItem>
                    </Flex>
                  ))}
                </Flex>
              </FlexItem>
              <FlexItem className="pf-v6-u-text-align-center">
                <LinkButton
                  variant="secondary"
                  component={AdvisorInsightsLink}
                  app="advisor"
                  to={VIEW_ALL_PATH}
                >
                  {intl.formatMessage(
                    messages.criticalRecommendationsWidgetViewAll,
                  )}
                </LinkButton>
              </FlexItem>
            </Flex>
          </WidgetStates>
        </div>
      )}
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
  const { hasAccess, isLoading } =
    useAdvisorRecommendationResultsReadKesselProbe();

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
