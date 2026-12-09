import React from 'react';
import { useIntl } from 'react-intl';
import InsightsLink from '@redhat-cloud-services/frontend-components/InsightsLink/InsightsLink';
import { Button } from '@patternfly/react-core/dist/esm/components';
import { Skeleton } from '@patternfly/react-core/dist/esm/components/Skeleton';
import { Flex, FlexItem } from '@patternfly/react-core/dist/esm/layouts';
import {
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
} from '@patternfly/react-icons';
import {
  INVENTORY_TOTAL_FETCH_URL,
  ROADMAP_LEARN_MORE_URL,
  ROADMAP_PAGE_RELEVANT,
  ROADMAP_UPCOMING_FETCH_URL,
} from '../../AppConstants';
import { useWidgetData } from './useWidgetData';
import WidgetStates, { type WidgetUIState } from './WidgetStates';
import messages from '../../Messages';
import './RoadMapWidget.scss';

interface UpcomingChange {
  type: string;
  details?: {
    deployedDate?: string | null;
  };
}

interface RoadMapWidgetData {
  deprecations: number;
  changes: number;
  additions: number;
  hasSystems: boolean;
}

type PlanningInsightsLinkProps = {
  to: string;
  app: string;
  className?: string;
  children: React.ReactNode;
};

const PlanningInsightsLink = InsightsLink as unknown as (
  props: PlanningInsightsLinkProps,
) => JSX.Element;

type LinkButtonProps = React.ComponentProps<typeof Button> & {
  to: string;
  app?: string;
};

const LinkButton = Button as unknown as (props: LinkButtonProps) => JSX.Element;

const isAccessDenied = (error: Error | undefined): boolean =>
  (error as { response?: { status?: number } } | undefined)?.response
    ?.status === 403;

const countByType = (upcoming: UpcomingChange[] | undefined) => ({
  deprecations:
    upcoming?.filter((item) => item.type === 'deprecation').length ?? 0,
  changes: upcoming?.filter((item) => item.type === 'change').length ?? 0,
  additions:
    upcoming?.filter(
      (item) => item.type === 'addition' || item.type === 'enhancement',
    ).length ?? 0,
});

const isWithinLastMonthToDate = (
  deployedDate: string | null | undefined,
): boolean => {
  if (!deployedDate) {
    return false;
  }

  const [year, month, day] = deployedDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const firstOfLastMonth = new Date(
    today.getFullYear(),
    today.getMonth() - 1,
    1,
  );

  return date >= firstOfLastMonth && date <= today;
};

interface RoadMapStatProps {
  icon: React.ReactNode;
  count: number;
  label: string;
}

interface RoadMapStatProps {
  icon: React.ReactNode;
  count: number;
  label: string;
  isLoading?: boolean;
}

const RoadMapStat = ({ icon, count, label, isLoading }: RoadMapStatProps) => {
  if (isLoading) {
    return (
      <FlexItem
        flex={{ default: 'flex_1' }}
        className="insd-c-roadmap-widget__stat"
      >
        <Skeleton
          data-testid="roadmap-widget-stat-skeleton"
          width="100%"
          height="60px"
        />
      </FlexItem>
    );
  }

  return (
    <FlexItem
      flex={{ default: 'flex_1' }}
      className="insd-c-roadmap-widget__stat"
    >
      <Flex
        alignItems={{ default: 'alignItemsCenter' }}
        justifyContent={{ default: 'justifyContentCenter' }}
        flexWrap={{ default: 'nowrap' }}
        gap={{ default: 'gapSm' }}
      >
        <FlexItem>{icon}</FlexItem>
        <FlexItem>
          <span className="insd-c-roadmap-widget__count">
            {count.toLocaleString()}
          </span>
        </FlexItem>
      </Flex>
      <div>{label}</div>
    </FlexItem>
  );
};

const RoadMapWidget = () => {
  const intl = useIntl();

  const { data, state, error, refetch } = useWidgetData(
    async (api) => {
      const upcoming = (await api.get(ROADMAP_UPCOMING_FETCH_URL)) as {
        data?: UpcomingChange[];
      };

      const inventory = (await api
        .get(INVENTORY_TOTAL_FETCH_URL)
        .catch(() => undefined)) as { total?: number } | undefined;

      return {
        ...countByType(
          upcoming?.data?.filter((item) =>
            isWithinLastMonthToDate(item.details?.deployedDate),
          ),
        ),
        hasSystems: inventory?.total !== 0,
      };
    },
    { isEmpty: () => false },
  );

  const uiState: WidgetUIState = isAccessDenied(error)
    ? 'access-denied'
    : data && !data.hasSystems
      ? 'empty'
      : state;

  const isBodyLoading = uiState === 'loading';

  const windowEnd = new Date();
  const windowStart = new Date(
    windowEnd.getFullYear(),
    windowEnd.getMonth() - 1,
    1,
  );
  const periodLabel = `${intl.formatDate(windowStart, {
    month: 'short',
    day: 'numeric',
  })} - ${intl.formatDate(windowEnd, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })}`;

  return (
    <div className="pf-v6-u-h-100 pf-v6-u-p-md insd-c-roadmap-widget">
      <WidgetStates
        state={isBodyLoading ? 'default' : uiState}
        emptyTitle={intl.formatMessage(messages.roadMapWidgetDayZeroTitle)}
        emptyBody={intl.formatMessage(messages.roadMapWidgetDayZeroBody)}
        emptyAction={
          <Button
            variant="secondary"
            component="a"
            href={ROADMAP_LEARN_MORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {intl.formatMessage(messages.roadMapWidgetLearnMore)}
          </Button>
        }
        onRetry={refetch}
      >
        <Flex direction={{ default: 'column' }} className="pf-v6-u-h-100">
          <FlexItem>
            <span className="pf-v6-u-color-200 pf-v6-u-font-size-sm">
              {periodLabel}
            </span>
          </FlexItem>
          <Flex
            flex={{ default: 'flex_1' }}
            direction={{ default: 'column' }}
            justifyContent={{ default: 'justifyContentCenter' }}
          >
            <Flex
              alignItems={{ default: 'alignItemsFlexStart' }}
              flexWrap={{ default: 'nowrap' }}
              gap={{ default: 'gapMd' }}
            >
              <RoadMapStat
                icon={
                  <ExclamationCircleIcon className="insd-c-roadmap-widget__icon--status" />
                }
                count={data?.deprecations ?? 0}
                label={intl.formatMessage(messages.roadMapWidgetDeprecations)}
                isLoading={isBodyLoading}
              />
              <RoadMapStat
                icon={
                  <ExclamationTriangleIcon className="insd-c-roadmap-widget__icon--warning" />
                }
                count={data?.changes ?? 0}
                label={intl.formatMessage(messages.roadMapWidgetChanges)}
                isLoading={isBodyLoading}
              />
              <RoadMapStat
                icon={
                  <ExclamationCircleIcon className="insd-c-roadmap-widget__icon--status" />
                }
                count={data?.additions ?? 0}
                label={intl.formatMessage(messages.roadMapWidgetAdditions)}
                isLoading={isBodyLoading}
              />
            </Flex>
          </Flex>
          <FlexItem alignSelf={{ default: 'alignSelfCenter' }}>
            <LinkButton
              variant="secondary"
              component={PlanningInsightsLink}
              app="planning"
              to={ROADMAP_PAGE_RELEVANT}
            >
              {intl.formatMessage(messages.roadMapWidgetViewRoadmap)}
            </LinkButton>
          </FlexItem>
        </Flex>
      </WidgetStates>
    </div>
  );
};

export default RoadMapWidget;
