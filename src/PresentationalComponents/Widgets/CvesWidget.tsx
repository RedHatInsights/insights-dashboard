import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import InsightsLink from '@redhat-cloud-services/frontend-components/InsightsLink/InsightsLink';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { Button } from '@patternfly/react-core/dist/esm/components/Button';
import {
  Tab,
  Tabs,
  TabTitleText,
} from '@patternfly/react-core/dist/esm/components/Tabs';
import { VULNERABILITIES_FETCH_URL } from '../../AppConstants';
import { useFeatureFlag } from '../../Utilities/Hooks';
import { useVulnerabilityResultsReadKesselProbe } from '../../Utilities/hooks/useVulnerabilityResultsReadKesselProbe';
import { useWidgetData } from './useWidgetData';
import WidgetStates, { type WidgetUIState } from './WidgetStates';
import messages from '../../Messages';
import './CvesWidget.scss';

interface CvesDashboardPayload {
  cves_total?: number;
  exploited_cves_count?: number;
  rules_cves_total?: number;
}

type CvesTabKey = 'known-exploits' | 'security-rules';

type CvesInsightsLinkProps = {
  to: string;
  app: string;
  className?: string;
  children: React.ReactNode;
};

const CvesInsightsLink = InsightsLink as unknown as (
  props: CvesInsightsLinkProps,
) => JSX.Element;

type LinkButtonProps = React.ComponentProps<typeof Button> & {
  to: string;
  app?: string;
};

const LinkButton = Button as unknown as (props: LinkButtonProps) => JSX.Element;

const VULNERABILITY_READ_PERMISSIONS = [
  'vulnerability:vulnerability_results:read',
];

const KNOWN_EXPLOITS_PATH = '/cves?known_exploit=true&affecting=true';
const SECURITY_RULES_PATH = '/cves?rule_presence=true&affecting=true';

// TEMP: force a design state for local visual QA. Set back to null before commit.
// 'empty' | 'error' | 'access-denied' | 'default' | 'loading' | null
const FORCE_UI_STATE = 'error' as WidgetUIState | null;

const TAB_CONFIG: Record<
  CvesTabKey,
  {
    path: string;
    description: typeof messages.cvesWidgetKnownExploitsDescription;
    cta: typeof messages.vulnerabilityCardKnownExploitsCTAText;
  }
> = {
  'known-exploits': {
    path: KNOWN_EXPLOITS_PATH,
    description: messages.cvesWidgetKnownExploitsDescription,
    cta: messages.vulnerabilityCardKnownExploitsCTAText,
  },
  'security-rules': {
    path: SECURITY_RULES_PATH,
    description: messages.cvesWidgetSecurityRulesDescription,
    cta: messages.cvesWidgetViewSecurityRules,
  },
};

interface CvesWidgetContentProps {
  hasAccess?: boolean;
  isAccessLoading: boolean;
}

const CvesWidgetContent = ({
  hasAccess,
  isAccessLoading,
}: CvesWidgetContentProps) => {
  const intl = useIntl();
  const [activeTab, setActiveTab] = useState<CvesTabKey>('known-exploits');

  const { data, state, refetch } = useWidgetData(
    async (api) => {
      const payload = (await api.get(
        VULNERABILITIES_FETCH_URL,
      )) as unknown as CvesDashboardPayload;

      return {
        cvesTotal: payload?.cves_total ?? 0,
        knownExploits: payload?.exploited_cves_count ?? 0,
        securityRules: payload?.rules_cves_total ?? 0,
      };
    },
    {
      enabled: hasAccess && !isAccessLoading,
      isEmpty: (result) => result.cvesTotal === 0,
    },
  );

  const uiState: WidgetUIState =
    FORCE_UI_STATE ??
    (!hasAccess && !isAccessLoading ? 'access-denied' : state);

  const tab = TAB_CONFIG[activeTab];
  const count =
    activeTab === 'known-exploits'
      ? (data?.knownExploits ?? 0)
      : (data?.securityRules ?? 0);

  return (
    <div className="insd-c-cves-widget pf-v6-u-h-100 pf-v6-u-display-flex pf-v6-u-flex-direction-column">
      {uiState === 'loading' ? (
        <WidgetStates state="loading" />
      ) : (
        <>
          {uiState !== 'error' && (
            <Tabs
              isFilled
              className="insd-c-cves-widget__tabs pf-v6-u-flex-shrink-0"
              activeKey={activeTab}
              onSelect={(_event, eventKey) =>
                setActiveTab(eventKey as CvesTabKey)
              }
              aria-label={intl.formatMessage(messages.vulnerabilitiesTitle)}
            >
              <Tab
                eventKey="known-exploits"
                title={
                  <TabTitleText>
                    {intl.formatMessage(messages.cvesWidgetKnownExploitsTab)}
                  </TabTitleText>
                }
              />
              <Tab
                eventKey="security-rules"
                title={
                  <TabTitleText>
                    {intl.formatMessage(messages.cvesWidgetSecurityRulesTab)}
                  </TabTitleText>
                }
              />
            </Tabs>
          )}
          <div className="pf-v6-u-flex-1 pf-v6-u-min-height pf-v6-u-display-flex pf-v6-u-flex-direction-column pf-v6-u-justify-content-center pf-v6-u-p-md">
            <WidgetStates
              state={uiState}
              onRetry={refetch}
              emptyTitle={intl.formatMessage(messages.cvesWidgetEmptyTitle)}
              emptyBody={intl.formatMessage(messages.cvesWidgetEmptyBody)}
              emptyAction={
                <LinkButton
                  variant="secondary"
                  component={CvesInsightsLink}
                  app="vulnerability"
                  to="/"
                >
                  {intl.formatMessage(
                    messages.widgetStateAccessDeniedLearnMore,
                  )}
                </LinkButton>
              }
            >
              <div className="pf-v6-u-text-align-center">
                <div className="pf-v6-u-font-size-4xl pf-v6-u-font-weight-bold pf-v6-u-text-color-regular">
                  {intl.formatNumber(count)}
                </div>
                <p className="pf-v6-u-font-size-sm pf-v6-u-mt-sm">
                  {intl.formatMessage(tab.description)}
                </p>
                  <LinkButton
                    variant="secondary"
                    component={CvesInsightsLink}
                    app="vulnerability"
                    to={tab.path}
                    className="pf-v6-u-mt-md"
                  >
                    {intl.formatMessage(tab.cta)}
                  </LinkButton>
              </div>
            </WidgetStates>
          </div>
        </>
      )}
    </div>
  );
};

const CvesWidgetWithRbac = () => {
  const { hasAccess, isLoading } = usePermissions(
    'vulnerability',
    VULNERABILITY_READ_PERMISSIONS,
  );

  return (
    <CvesWidgetContent hasAccess={hasAccess} isAccessLoading={isLoading} />
  );
};

const CvesWidgetWithKessel = () => {
  const { hasAccess, isLoading } = useVulnerabilityResultsReadKesselProbe();

  return (
    <CvesWidgetContent hasAccess={hasAccess} isAccessLoading={isLoading} />
  );
};

const CvesWidget = () => {
  const isKesselEnabled = useFeatureFlag('insights-dashboard.kessel_enabled');

  return isKesselEnabled ? <CvesWidgetWithKessel /> : <CvesWidgetWithRbac />;
};

export default CvesWidget;
