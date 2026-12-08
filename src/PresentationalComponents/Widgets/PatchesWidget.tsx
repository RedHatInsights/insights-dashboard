import React from 'react';
import { useIntl } from 'react-intl';
import InsightsLink from '@redhat-cloud-services/frontend-components/InsightsLink/InsightsLink';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { Button } from '@patternfly/react-core/dist/esm/components';
import { Skeleton } from '@patternfly/react-core/dist/esm/components/Skeleton';
import { Flex, FlexItem } from '@patternfly/react-core/dist/esm/layouts';
import {
  chart_color_blue_200,
  chart_color_blue_300,
  chart_color_blue_400,
} from '@patternfly/react-tokens';
import { PATCHMAN_ADVISORIES_FETCH_URL } from '../../AppConstants';
import { PieChart } from '../../ChartTemplates/PieChart/PieChartTemplate';
import { useWidgetData } from './useWidgetData';
import WidgetStates, { type WidgetUIState } from './WidgetStates';
import messages from '../../Messages';
import './PatchesWidget.scss';

interface AdvisorySubtotals {
  security?: number;
  bugfix?: number;
  enhancement?: number;
}

type PatchInsightsLinkProps = {
  to: string;
  app: string;
  className?: string;
  children: React.ReactNode;
};

const PatchInsightsLink = InsightsLink as unknown as (
  props: PatchInsightsLinkProps,
) => JSX.Element;

type LinkButtonProps = React.ComponentProps<typeof Button> & {
  to: string;
  app?: string;
};

const LinkButton = Button as unknown as (props: LinkButtonProps) => JSX.Element;

interface PatchType {
  key: 'security' | 'bugfix' | 'enhancement';
  label: string;
  count: number;
  color: string;
  url: string;
}

const ADVISORY_TYPE_ORDER: Array<PatchType['key']> = [
  'security',
  'bugfix',
  'enhancement',
];

const ADVISORY_TYPE_URL: Record<PatchType['key'], string> = {
  security: '/advisories?offset=0&filter%5Badvisory_type_name%5D=security',
  bugfix: '/advisories?offset=0&filter%5Badvisory_type_name%5D=bugfix',
  enhancement:
    '/advisories?offset=0&filter%5Badvisory_type_name%5D=enhancement',
};

const ADVISORY_TYPE_COLOR: Record<PatchType['key'], string> = {
  security: chart_color_blue_400.value,
  bugfix: chart_color_blue_300.value,
  enhancement: chart_color_blue_200.value,
};

const PatchesWidget = () => {
  const intl = useIntl();
  const { hasAccess, isLoading } = usePermissions('patch', [
    'patch:advisories:read',
    'patch:systems:read',
  ]);

  const { data, state, refetch } = useWidgetData(
    async (api) => {
      const advisories = (await api.get(PATCHMAN_ADVISORIES_FETCH_URL)) as {
        meta?: { subtotals?: AdvisorySubtotals };
      };

      return {
        security: advisories?.meta?.subtotals?.security ?? 0,
        bugfix: advisories?.meta?.subtotals?.bugfix ?? 0,
        enhancement: advisories?.meta?.subtotals?.enhancement ?? 0,
      };
    },
    {
      enabled: hasAccess && !isLoading,
      isEmpty: (counts) =>
        !counts.security && !counts.bugfix && !counts.enhancement,
    },
  );

  const uiState: WidgetUIState =
    !hasAccess && !isLoading ? 'access-denied' : state;

  const isBodyLoading = uiState === 'loading';

  const labelFor: Record<PatchType['key'], string> = {
    security: intl.formatMessage(messages.patchesWidgetSecurity),
    bugfix: intl.formatMessage(messages.patchesWidgetBugFixes),
    enhancement: intl.formatMessage(messages.patchesWidgetEnhancements),
  };

  const patchTypes: PatchType[] = ADVISORY_TYPE_ORDER.map((key) => ({
    key,
    label: labelFor[key],
    count: data?.[key] ?? 0,
    color: ADVISORY_TYPE_COLOR[key],
    url: ADVISORY_TYPE_URL[key],
  }));

  const pieData = patchTypes.map((type) => ({
    x: type.label,
    y: type.count,
    fill: type.color,
  }));

  return (
    <div className="pf-v6-u-h-100 pf-v6-u-p-md insd-c-patches-widget">
      <WidgetStates
        state={isBodyLoading ? 'default' : uiState}
        emptyTitle={intl.formatMessage(messages.patchesWidgetEmptyTitle)}
        emptyBody={intl.formatMessage(messages.patchesWidgetEmptyBody)}
        emptyAction={
          <Button
            variant="secondary"
            component="a"
            href="https://docs.redhat.com/en/red-hat-insights"
            target="_blank"
            rel="noopener noreferrer"
          >
            {intl.formatMessage(messages.patchesWidgetLearnMore)}
          </Button>
        }
        onRetry={refetch}
      >
        <Flex direction={{ default: 'column' }} className="pf-v6-u-h-100">
          <Flex
            flex={{ default: 'flex_1' }}
            justifyContent={{ default: 'justifyContentCenter' }}
            alignItems={{ default: 'alignItemsCenter' }}
            gap={{ default: 'gapMd' }}
            flexWrap={{ default: 'nowrap' }}
          >
            <FlexItem className="insd-c-patches-widget__chart">
              {isBodyLoading ? (
                <Skeleton
                  data-testid="patches-widget-pie-skeleton"
                  shape="circle"
                  width="90px"
                  height="90px"
                />
              ) : (
                <PieChart
                  ariaDesc={intl.formatMessage(messages.patchesWidgetAriaDesc)}
                  ariaTitle={intl.formatMessage(
                    messages.patchesWidgetAriaTitle,
                  )}
                  constrainToVisibleArea={true}
                  data={pieData}
                  colorScale={patchTypes.map((type) => type.color)}
                  width={90}
                  height={90}
                  padding={{ bottom: 0, left: 0, right: 0, top: 0 }}
                />
              )}
            </FlexItem>
            <FlexItem className="insd-c-patches-widget__legend">
              <Flex
                direction={{ default: 'column' }}
                gap={{ default: 'gapSm' }}
              >
                {patchTypes.map((type) =>
                  isBodyLoading ? (
                    <FlexItem key={type.key}>
                      <Skeleton
                        data-testid="patches-widget-legend-skeleton"
                        width="150px"
                        height="16px"
                      />
                    </FlexItem>
                  ) : (
                    <FlexItem key={type.key}>
                      <PatchInsightsLink
                        app="patch"
                        to={type.url}
                        className="pf-v6-c-button pf-m-link pf-m-inline insd-c-patches-widget__legend-item"
                      >
                        <span
                          className="insd-c-patches-widget__legend-dot"
                          style={
                            {
                              '--insd-c-patches-widget__legend-dot--BackgroundColor':
                                type.color,
                            } as React.CSSProperties
                          }
                        />
                        <span className="pf-v6-u-font-weight-bold">
                          {(type.count ?? 0).toLocaleString()}
                        </span>{' '}
                        {type.label}
                      </PatchInsightsLink>
                    </FlexItem>
                  ),
                )}
              </Flex>
            </FlexItem>
          </Flex>
          <FlexItem alignSelf={{ default: 'alignSelfCenter' }}>
            <LinkButton
              variant="secondary"
              component={PatchInsightsLink}
              app="patch"
              to="/systems?filter[stale]=false"
            >
              {intl.formatMessage(messages.patchesWidgetViewAffectedSystems)}
            </LinkButton>
          </FlexItem>
        </Flex>
      </WidgetStates>
    </div>
  );
};

export default PatchesWidget;
