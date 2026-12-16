import React from 'react';
import { useIntl } from 'react-intl';
import InsightsLink from '@redhat-cloud-services/frontend-components/InsightsLink/InsightsLink';
import { usePermissions } from '@redhat-cloud-services/frontend-components-utilities/RBACHook/RBACHook';
import { Button } from '@patternfly/react-core/dist/esm/components/Button';
import { Flex, FlexItem } from '@patternfly/react-core/dist/esm/layouts';
import { BundleIcon } from '@patternfly/react-icons';
import {
  PATCH_INSIGHTS_CORE_PACKAGE_FETCH_URL,
  PATCH_INSIGHTS_CORE_PACKAGE_PATH,
  UPDATE_CORE_RPM_LEARN_MORE_URL,
} from '../../AppConstants';
import { useFeatureFlag } from '../../Utilities/Hooks';
import { usePatchPackagesReadKesselProbe } from '../../Utilities/hooks/usePatchPackagesReadKesselProbe';
import { useWidgetData } from './hooks/useWidgetData';
import WidgetStates, { type WidgetUIState } from './WidgetStates';
import messages from '../../Messages';
import './Widgets.scss';

interface InsightsCorePackagePayload {
  data?: {
    name?: string;
    systems_applicable?: number;
    systems_installable?: number;
  };
  name?: string;
  systems_applicable?: number;
  systems_installable?: number;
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

const PATCH_READ_PERMISSIONS = ['patch:*:*'];

const packageSystemsCount = (payload: InsightsCorePackagePayload): number => {
  const pkg = payload?.data ?? payload;
  return pkg?.systems_applicable ?? pkg?.systems_installable ?? 0;
};

interface UpdateCoreRpmWidgetContentProps {
  hasAccess?: boolean;
  isAccessLoading: boolean;
}

const UpdateCoreRpmWidgetContent = ({
  hasAccess,
  isAccessLoading,
}: UpdateCoreRpmWidgetContentProps) => {
  const intl = useIntl();

  const { data, state, refetch } = useWidgetData(
    async (api) => {
      try {
        const payload = (await api.get(
          PATCH_INSIGHTS_CORE_PACKAGE_FETCH_URL,
        )) as unknown as InsightsCorePackagePayload;
        return { systemsImpacted: packageSystemsCount(payload) };
      } catch (err) {
        const status = (err as { response?: { status?: number } })?.response
          ?.status;
        // No package record for this account → empty, not error
        if (status === 404) {
          return { systemsImpacted: 0 };
        }
        throw err;
      }
    },
    {
      enabled: hasAccess && !isAccessLoading,
      isEmpty: (result) => result.systemsImpacted === 0,
    },
  );

  const uiState: WidgetUIState =
    !hasAccess && !isAccessLoading ? 'access-denied' : state;

  return (
    <div className="insd-c-update-core-rpm-widget pf-v6-u-h-100 pf-v6-u-p-md">
      <WidgetStates
        state={uiState}
        onRetry={refetch}
        emptyTitle={intl.formatMessage(messages.updateCoreRpmWidgetEmptyTitle)}
        emptyBody={intl.formatMessage(messages.updateCoreRpmWidgetEmptyBody)}
        accessDeniedBody={null}
        emptyAction={
          <Button
            variant="secondary"
            component="a"
            href={UPDATE_CORE_RPM_LEARN_MORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {intl.formatMessage(messages.widgetStateAccessDeniedLearnMore)}
          </Button>
        }
      >
        <Flex direction={{ default: 'column' }} className="pf-v6-u-h-100">
          <FlexItem>
            <p className="insd-c-update-core-rpm-widget__description">
              {intl.formatMessage(messages.updateCoreRpmWidgetDescription)}
            </p>
          </FlexItem>
          <FlexItem flex={{ default: 'flex_1' }}>
            <Flex
              alignItems={{ default: 'alignItemsFlexStart' }}
              flexWrap={{ default: 'nowrap' }}
              gap={{ default: 'gapSm' }}
            >
              <FlexItem>
                <BundleIcon
                  className="insd-c-update-core-rpm-widget__package-icon"
                  aria-hidden="true"
                />
              </FlexItem>
              <FlexItem>
                <PatchInsightsLink
                  app="patch"
                  to={PATCH_INSIGHTS_CORE_PACKAGE_PATH}
                  className="insd-c-update-core-rpm-widget__package-link"
                >
                  {intl.formatMessage(messages.updateCoreRpmWidgetPackageLink)}
                </PatchInsightsLink>
                <div className="pf-v6-u-font-size-sm pf-v6-u-color-200 pf-v6-u-mt-xs">
                  {intl.formatMessage(
                    messages.updateCoreRpmWidgetSystemsImpacted,
                    { count: data?.systemsImpacted ?? 0 },
                  )}
                </div>
              </FlexItem>
            </Flex>
          </FlexItem>
          <FlexItem alignSelf={{ default: 'alignSelfCenter' }}>
            <LinkButton
              variant="warning"
              component={PatchInsightsLink}
              app="patch"
              to={PATCH_INSIGHTS_CORE_PACKAGE_PATH}
              className="insd-c-update-core-rpm-widget__cta"
            >
              {intl.formatMessage(messages.updateCoreRpmWidgetViewAffected)}
            </LinkButton>
          </FlexItem>
        </Flex>
      </WidgetStates>
    </div>
  );
};

const UpdateCoreRpmWidgetWithRbac = () => {
  const { hasAccess, isLoading } = usePermissions(
    'patch',
    PATCH_READ_PERMISSIONS,
  );

  return (
    <UpdateCoreRpmWidgetContent
      hasAccess={hasAccess}
      isAccessLoading={isLoading}
    />
  );
};

const UpdateCoreRpmWidgetWithKessel = () => {
  const { hasAccess, isLoading } = usePatchPackagesReadKesselProbe();
  return (
    <UpdateCoreRpmWidgetContent
      hasAccess={hasAccess}
      isAccessLoading={isLoading}
    />
  );
};

const UpdateCoreRpmWidget = () => {
  const isKesselEnabled = useFeatureFlag('insights-dashboard.kessel_enabled');

  return isKesselEnabled ? (
    <UpdateCoreRpmWidgetWithKessel />
  ) : (
    <UpdateCoreRpmWidgetWithRbac />
  );
};

export default UpdateCoreRpmWidget;
