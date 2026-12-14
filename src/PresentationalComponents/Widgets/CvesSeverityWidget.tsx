import React from 'react';
import { useIntl } from 'react-intl';
import InsightsLink from '@redhat-cloud-services/frontend-components/InsightsLink/InsightsLink';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { Button } from '@patternfly/react-core/dist/esm/components/Button';
import { Icon } from '@patternfly/react-core/dist/esm/components/Icon';
import { Flex, FlexItem } from '@patternfly/react-core/dist/esm/layouts';
import {
  SeverityCriticalIcon,
  SeverityImportantIcon,
  SeverityModerateIcon,
} from '@patternfly/react-icons';
import { colorList } from '@redhat-cloud-services/frontend-components/Shield/consts';
import { VULNERABILITIES_FETCH_URL } from '../../AppConstants';
import { useFeatureFlag } from '../../Utilities/Hooks';
import { useVulnerabilityResultsReadKesselProbe } from '../../Utilities/hooks/useVulnerabilityResultsReadKesselProbe';
import { PieChart } from '../../ChartTemplates/PieChart/PieChartTemplate';
import { useWidgetData } from './hooks/useWidgetData';
import WidgetStates, { type WidgetUIState } from './WidgetStates';
import messages from '../../Messages';
import './Widgets.scss';

interface SeverityBucketPayload {
  count?: number;
}

interface CvesSeverityDashboardPayload {
  cves_total?: number;
  cves_by_severity?: {
    '8to10'?: SeverityBucketPayload;
    '4to7.9'?: SeverityBucketPayload;
    '0to3.9'?: SeverityBucketPayload;
  };
}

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

const VIEW_ALL_PATH = '/cves';

const SEVERITY_BUCKETS = [
  {
    key: '8to10' as const,
    from: 8.0,
    to: 10.0,
    range: '8.0-10.0',
    color: colorList.danger,
    colorVar: 'var(--pf-t--global--icon--color--severity--critical--default)',
    label: messages.critical,
    Icon: SeverityCriticalIcon,
  },
  {
    key: '4to7.9' as const,
    from: 4.0,
    to: 7.9,
    range: '4.0-7.9',
    color: colorList.orange,
    colorVar: 'var(--pf-t--global--icon--color--severity--important--default)',
    label: messages.important,
    Icon: SeverityImportantIcon,
  },
  {
    key: '0to3.9' as const,
    from: 0.0,
    to: 3.9,
    range: '0.0-3.9',
    color: colorList.warning,
    colorVar: 'var(--pf-t--global--icon--color--severity--moderate--default)',
    label: messages.moderate,
    Icon: SeverityModerateIcon,
  },
];

const severityPath = (from: number, to: number) =>
  `/cves?cvss_from=${from}&cvss_to=${to}&advisory_available=true&affecting=true`;

interface CvesSeverityWidgetContentProps {
  hasAccess?: boolean;
  isAccessLoading: boolean;
}

const CvesSeverityWidgetContent = ({
  hasAccess,
  isAccessLoading,
}: CvesSeverityWidgetContentProps) => {
  const intl = useIntl();

  const { data, state, refetch } = useWidgetData(
    async (api) => {
      const payload = (await api.get(
        VULNERABILITIES_FETCH_URL,
      )) as unknown as CvesSeverityDashboardPayload;

      const bySeverity = payload?.cves_by_severity;

      return {
        cvesTotal: payload?.cves_total ?? 0,
        buckets: SEVERITY_BUCKETS.map((bucket) => ({
          ...bucket,
          count: bySeverity?.[bucket.key]?.count ?? 0,
        })),
      };
    },
    {
      enabled: hasAccess && !isAccessLoading,
      isEmpty: (result) => result.cvesTotal === 0,
    },
  );

  const uiState: WidgetUIState =
    !hasAccess && !isAccessLoading ? 'access-denied' : state;

  const chartData =
    data?.buckets.map((bucket) => ({
      x: `${intl.formatMessage(bucket.label)} ${bucket.range}`,
      y: bucket.count,
      fill: bucket.color,
    })) ?? [];

  return (
    <div className="insd-c-cves-severity-widget pf-v6-u-h-100 pf-v6-u-display-flex pf-v6-u-flex-direction-column">
      {uiState === 'loading' ? (
        <WidgetStates state="loading" />
      ) : (
        <div className="pf-v6-u-flex-1 pf-v6-u-min-height pf-v6-u-display-flex pf-v6-u-flex-direction-column pf-v6-u-justify-content-center pf-v6-u-p-md">
          <WidgetStates
            state={uiState}
            onRetry={refetch}
            emptyTitle={intl.formatMessage(messages.cvesWidgetEmptyTitle)}
            emptyBody={intl.formatMessage(messages.cvesSeverityWidgetEmptyBody)}
            accessDeniedBody={null}
            emptyAction={
              <LinkButton
                variant="secondary"
                component={CvesInsightsLink}
                app="vulnerability"
                to="https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/secure-assembly_vuln_overview"
              >
                {intl.formatMessage(messages.widgetStateAccessDeniedLearnMore)}
              </LinkButton>
            }
          >
            <Flex
              direction={{ default: 'column' }}
              justifyContent={{ default: 'justifyContentCenter' }}
              className="pf-v6-u-h-100"
              spaceItems={{ default: 'spaceItemsMd' }}
            >
              <FlexItem>
                <Flex
                  alignItems={{ default: 'alignItemsCenter' }}
                  spaceItems={{ default: 'spaceItemsMd' }}
                  flexWrap={{ default: 'nowrap' }}
                >
                  <FlexItem>
                    <PieChart
                      ariaDesc={intl.formatMessage(
                        messages.cvesImpactingSystems,
                        { cves: data?.cvesTotal ?? 0 },
                      )}
                      ariaTitle={intl.formatMessage(
                        messages.cveByCvssScoreTitle,
                      )}
                      constrainToVisibleArea
                      data={chartData}
                      padding={{ bottom: 0, left: 0, right: 0, top: 0 }}
                      width={96}
                      height={96}
                      colorScale={SEVERITY_BUCKETS.map(
                        (bucket) => bucket.color,
                      )}
                    />
                  </FlexItem>
                  <FlexItem flex={{ default: 'flex_1' }}>
                    <Flex
                      direction={{ default: 'column' }}
                      spaceItems={{ default: 'spaceItemsSm' }}
                    >
                      {data?.buckets.map((bucket) => {
                        const path = severityPath(bucket.from, bucket.to);
                        const label = `${intl.formatMessage(bucket.label)} ${bucket.range}`;
                        const SeverityIcon = bucket.Icon;

                        return (
                          <Flex
                            key={bucket.key}
                            justifyContent={{
                              default: 'justifyContentSpaceBetween',
                            }}
                            alignItems={{ default: 'alignItemsCenter' }}
                            flexWrap={{ default: 'nowrap' }}
                            gap={{ default: 'gapSm' }}
                          >
                            <FlexItem>
                              <Flex
                                alignItems={{ default: 'alignItemsCenter' }}
                                gap={{ default: 'gapSm' }}
                                flexWrap={{ default: 'nowrap' }}
                              >
                                <Icon
                                  size="md"
                                  isInline
                                  style={
                                    {
                                      '--pf-v6-c-icon__content--Color':
                                        bucket.colorVar,
                                    } as React.CSSProperties
                                  }
                                >
                                  <SeverityIcon />
                                </Icon>
                                <CvesInsightsLink
                                  app="vulnerability"
                                  to={path}
                                  className="pf-v6-c-button pf-m-link pf-m-inline pf-v6-u-font-size-sm"
                                >
                                  {label}
                                </CvesInsightsLink>
                              </Flex>
                            </FlexItem>
                            <FlexItem>
                              <CvesInsightsLink
                                app="vulnerability"
                                to={path}
                                className="pf-v6-c-button pf-m-link pf-m-inline pf-v6-u-font-size-sm"
                              >
                                {intl.formatNumber(bucket.count)}
                              </CvesInsightsLink>
                            </FlexItem>
                          </Flex>
                        );
                      })}
                    </Flex>
                  </FlexItem>
                </Flex>
              </FlexItem>
              <FlexItem className="pf-v6-u-text-align-center">
                <LinkButton
                  variant="secondary"
                  component={CvesInsightsLink}
                  app="vulnerability"
                  to={VIEW_ALL_PATH}
                >
                  {intl.formatMessage(messages.cvesSeverityWidgetViewAll)}
                </LinkButton>
              </FlexItem>
            </Flex>
          </WidgetStates>
        </div>
      )}
    </div>
  );
};

const CvesSeverityWidgetWithRbac = () => {
  const { hasAccess, isLoading } = usePermissions(
    'vulnerability',
    VULNERABILITY_READ_PERMISSIONS,
  );

  return (
    <CvesSeverityWidgetContent
      hasAccess={hasAccess}
      isAccessLoading={isLoading}
    />
  );
};

const CvesSeverityWidgetWithKessel = () => {
  const { hasAccess, isLoading } = useVulnerabilityResultsReadKesselProbe();

  return (
    <CvesSeverityWidgetContent
      hasAccess={hasAccess}
      isAccessLoading={isLoading}
    />
  );
};

const CvesSeverityWidget = () => {
  const isKesselEnabled = useFeatureFlag('insights-dashboard.kessel_enabled');

  return isKesselEnabled ? (
    <CvesSeverityWidgetWithKessel />
  ) : (
    <CvesSeverityWidgetWithRbac />
  );
};

export default CvesSeverityWidget;
