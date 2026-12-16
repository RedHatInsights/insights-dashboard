import React from 'react';
import { Skeleton } from '@patternfly/react-core/dist/esm/components/Skeleton';
import {
  EmptyState,
  EmptyStateBody,
  EmptyStateVariant,
} from '@patternfly/react-core/dist/esm/components/EmptyState';
import { EmptyStateHeader } from '@patternfly/react-core/dist/esm/components/EmptyState/EmptyStateHeader';
import { Button } from '@patternfly/react-core/dist/esm/components/Button';
import { Icon } from '@patternfly/react-core/dist/esm/components/Icon';
import { Flex, FlexItem } from '@patternfly/react-core/dist/esm/layouts';
import { ExternalLinkAltIcon, LockIcon } from '@patternfly/react-icons';
import RhUiErrorFillIcon from '@patternfly/react-icons/dist/js/icons/rh-ui-error-fill-icon';
import { useIntl } from 'react-intl';
import messages from '../../Messages';
import type { WidgetDataState } from './hooks/useWidgetData';
import './Widgets.scss';

export type WidgetUIState = WidgetDataState | 'access-denied';

export interface WidgetStatesProps {
  state: WidgetUIState;
  children?: React.ReactNode;
  emptyTitle?: React.ReactNode;
  emptyBody?: React.ReactNode;
  emptyAction?: React.ReactNode;
  emptyLearnMoreHref?: string;
  accessDeniedBody?: React.ReactNode | null;
  onRetry?: () => void;
}

type IconProps = React.ComponentProps<typeof LockIcon>;

const GrayLockIcon = (props: IconProps) => (
  <LockIcon
    {...props}
    data-testid="widget-state-lock-icon"
    style={{ color: 'var(--pf-t--global--icon--color--200)' }}
  />
);

const ErrorStateIcon = (props: IconProps) => (
  <RhUiErrorFillIcon {...props} data-testid="widget-state-error-icon" />
);

const StateCtaRow = ({ children }: { children: React.ReactNode }) => (
  <FlexItem className="pf-v6-u-mt-auto">
    <Flex
      gap={{ default: 'gapSm' }}
      justifyContent={{ default: 'justifyContentCenter' }}
    >
      {children}
    </Flex>
  </FlexItem>
);

const StateCtaLink = ({
  href,
  label,
  isExternal = false,
}: {
  href: string;
  label: string;
  isExternal?: boolean;
}) => (
  <Button
    variant="secondary"
    component="a"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    icon={
      isExternal ? (
        <Icon isInline>
          <ExternalLinkAltIcon />
        </Icon>
      ) : undefined
    }
    iconPosition={isExternal ? 'end' : undefined}
  >
    {label}
  </Button>
);

const WidgetStates = ({
  state,
  children,
  emptyTitle,
  emptyBody,
  emptyAction,
  emptyLearnMoreHref,
  accessDeniedBody,
  onRetry,
}: WidgetStatesProps) => {
  const intl = useIntl();

  if (state === 'loading') {
    return (
      <div className="pf-v6-u-h-100">
        <Skeleton height="100%" width="100%" />
      </div>
    );
  }

  if (state === 'default') {
    return <>{children}</>;
  }

  if (state === 'empty') {
    const emptyCta =
      emptyAction ??
      (emptyLearnMoreHref ? (
        <StateCtaLink
          href={emptyLearnMoreHref}
          label={intl.formatMessage(messages.widgetStateAccessDeniedLearnMore)}
          isExternal
        />
      ) : null);

    return (
      <div className="pf-v6-u-h-100 insd-c-widget-state">
        <Flex direction={{ default: 'column' }} className="pf-v6-u-h-100">
          <FlexItem>
            <EmptyState variant={EmptyStateVariant.sm}>
              <EmptyStateHeader
                titleText={
                  emptyTitle ??
                  intl.formatMessage(messages.widgetStateEmptyTitle)
                }
                headingLevel="h2"
              />
              <EmptyStateBody>
                {emptyBody ?? intl.formatMessage(messages.widgetStateEmptyBody)}
              </EmptyStateBody>
            </EmptyState>
          </FlexItem>
          {emptyCta && <StateCtaRow>{emptyCta}</StateCtaRow>}
        </Flex>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="pf-v6-u-h-100 insd-c-widget-state">
        <Flex direction={{ default: 'column' }} className="pf-v6-u-h-100">
          <FlexItem className="pf-v6-u-display-flex pf-v6-u-justify-content-center pf-v6-u-flex-1">
            <EmptyState
              variant={EmptyStateVariant.sm}
              status="danger"
              icon={ErrorStateIcon}
              titleText={intl.formatMessage(messages.widgetStateErrorTitle)}
              headingLevel="h2"
            />
          </FlexItem>
          <StateCtaRow>
            {onRetry && (
              <Button variant="secondary" onClick={onRetry}>
                {intl.formatMessage(messages.widgetStateErrorRetry)}
              </Button>
            )}
            <StateCtaLink
              href="https://access.redhat.com/support"
              label={intl.formatMessage(messages.widgetStateErrorHelp)}
            />
          </StateCtaRow>
        </Flex>
      </div>
    );
  }

  return (
    <div className="pf-v6-u-h-100 insd-c-widget-state">
      <Flex direction={{ default: 'column' }} className="pf-v6-u-h-100">
        <FlexItem>
          <EmptyState
            variant={EmptyStateVariant.sm}
            icon={GrayLockIcon}
            titleText={intl.formatMessage(
              messages.widgetStateAccessDeniedTitle,
            )}
            headingLevel="h2"
          >
            {accessDeniedBody !== null && (
              <EmptyStateBody>
                {accessDeniedBody ??
                  intl.formatMessage(messages.widgetStateAccessDeniedBody)}
              </EmptyStateBody>
            )}
          </EmptyState>
        </FlexItem>
        <StateCtaRow>
          <StateCtaLink
            href="https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/get_started-assembly_rbac"
            label={intl.formatMessage(
              messages.widgetStateAccessDeniedLearnMore,
            )}
          />
        </StateCtaRow>
      </Flex>
    </div>
  );
};

export default WidgetStates;
