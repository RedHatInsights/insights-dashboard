import { defineMessages } from 'react-intl';

export default defineMessages({
  dashboardTitle: {
    id: 'dashboardTitle',
    description: 'Title of the dashboard',
    defaultMessage: 'Dashboard',
  },
  widgetStateEmptyTitle: {
    id: 'widgetStateEmptyTitle',
    description: 'Title of the widget empty state',
    defaultMessage: 'No data yet',
  },
  widgetStateEmptyBody: {
    id: 'widgetStateEmptyBody',
    description: 'Body of the widget empty state',
    defaultMessage: 'Data will appear here once there is something to show.',
  },
  widgetStateErrorTitle: {
    id: 'widgetStateErrorTitle',
    description: 'Title of the widget error state',
    defaultMessage: 'Something went wrong',
  },
  widgetStateErrorHelp: {
    id: 'widgetStateErrorHelp',
    description: 'Link text of the widget error state',
    defaultMessage: 'Get help',
  },
  widgetStateErrorRetry: {
    id: 'widgetStateErrorRetry',
    description: 'Retry button of the widget error state',
    defaultMessage: 'Try again',
  },
  widgetStateAccessDeniedTitle: {
    id: 'widgetStateAccessDeniedTitle',
    description: 'Title of the widget access denied state',
    defaultMessage: 'Contact your administrator to access this service',
  },
  widgetStateAccessDeniedBody: {
    id: 'widgetStateAccessDeniedBody',
    description: 'Body of the widget access denied state',
    defaultMessage:
      'You do not have permission to view this data. An organization administrator can grant you access.',
  },
  widgetStateAccessDeniedLearnMore: {
    id: 'widgetStateAccessDeniedLearnMore',
    description: 'Link text of the widget access denied state',
    defaultMessage: 'Learn more',
  },
  patchesWidgetSecurity: {
    id: 'patchesWidgetSecurity',
    description: 'Patches widget - security advisories legend label',
    defaultMessage: 'Security advisories',
  },
  patchesWidgetBugFixes: {
    id: 'patchesWidgetBugFixes',
    description: 'Patches widget - bug fixes legend label',
    defaultMessage: 'Bug fixes',
  },
  patchesWidgetEnhancements: {
    id: 'patchesWidgetEnhancements',
    description: 'Patches widget - enhancements legend label',
    defaultMessage: 'Enhancements',
  },
  patchesWidgetViewAffectedSystems: {
    id: 'patchesWidgetViewAffectedSystems',
    description: 'Patches widget - view affected systems CTA label',
    defaultMessage: 'View affected systems',
  },
  patchesWidgetEmptyTitle: {
    id: 'patchesWidgetEmptyTitle',
    description: 'Patches widget - empty state title',
    defaultMessage: 'No Patches',
  },
  patchesWidgetEmptyBody: {
    id: 'patchesWidgetEmptyBody',
    description: 'Patches widget - empty state body',
    defaultMessage:
      'Security advisories, bug fixes, and enhancements will appear here.',
  },
  patchesWidgetLearnMore: {
    id: 'patchesWidgetLearnMore',
    description: 'Patches widget - empty state learn more link label',
    defaultMessage: 'Learn more',
  },
  patchesWidgetAriaDesc: {
    id: 'patchesWidgetAriaDesc',
    description:
      'Patches widget - description of the advisories pie chart for screen readers',
    defaultMessage: 'Advisories broken down by type',
  },
  patchesWidgetAriaTitle: {
    id: 'patchesWidgetAriaTitle',
    description: 'Patches widget - title of the advisories pie chart',
    defaultMessage: 'Advisories by type',
  },
  testWidgetSystems: {
    id: 'testWidgetSystems',
    description: 'System count shown by the spike test widget',
    defaultMessage: '{total, plural, one {# system} other {# systems}}',
  },
  testWidgetSubtitle: {
    id: 'testWidgetSubtitle',
    description: 'Subtitle shown by the spike test widget',
    defaultMessage: 'Live from the inventory API via the platform axios client',
  },
  testWidgetEmpty: {
    id: 'testWidgetEmpty',
    description: 'Empty state body of the spike test widget',
    defaultMessage: 'No systems registered yet.',
  },
  newRulesDateTitle: {
    id: 'newRulesDateTitle',
    description: 'New rules date title',
    defaultMessage: 'Newly released security rule',
  },
  incidents: {
    id: 'incidents',
    description: 'Advisor - incidents ',
    defaultMessage:
      '{incidents, plural, one {# incident} other {# incidents}} detected',
  },
  critical: {
    id: 'critical',
    description: 'Critical',
    defaultMessage: 'Critical',
  },
  important: {
    id: 'important',
    description: 'Important',
    defaultMessage: 'Important',
  },
  moderate: {
    id: 'moderate',
    description: 'Moderate',
    defaultMessage: 'Moderate',
  },
  low: {
    id: 'low',
    description: 'Low',
    defaultMessage: 'Low',
  },
  compliantHostCount: {
    id: 'compliantHostCount',
    description: 'Compliance - compliant host count',
    defaultMessage: '{count, plural, one {# system} other {# systems}}',
  },
  compliantScore: {
    id: 'compliantScore',
    description: 'Compliance - compliant score',
    defaultMessage: '{score}% compliant',
  },
  vulnerabilitiesTitle: {
    id: 'vulnerabilitiesTitle',
    description: 'Vulnerability card header',
    defaultMessage: 'Vulnerability',
  },
  cveByCvssScoreTitle: {
    id: 'cveByCvssScoreTitle',
    description: 'CVE by cvss score card header',
    defaultMessage: 'CVEs by CVSS score',
  },
  complianceTitle: {
    id: 'complianceTitle',
    description: 'Compliance card header',
    defaultMessage: 'Compliance',
  },
  cvesImpactingSystems: {
    id: 'cvesImpactingSystems',
    description: 'Vulnerability - cve impacting link',
    defaultMessage:
      '{cves, plural, one {CVE} other {CVEs}} impacting your systems',
  },
  cvesImpactingOneOrMoreSystems: {
    id: 'cvesImpactingOneOrMoreSystems',
    description: 'Vulnerability - cve impacting link',
    defaultMessage:
      '{cves, plural, one {CVE} other {CVEs}} with <strong>security rules</strong> impacting 1 or more systems',
  },
  knownExploitsOneOrMoreSystems: {
    id: 'knownExploitsOneOrMoreSystems',
    description: 'Vulnerability - known exploits link',
    defaultMessage:
      '{cves, plural, one {CVE} other {CVEs}} with <strong>known exploits</strong> impacting 1 or more systems<tooltip></tooltip>',
  },
  vulnerabilityMessage: {
    id: 'vulnerabilityMessage',
    description: 'Vulnerability message',
    defaultMessage:
      'Red Hat recommends addressing these CVEs with high priority due to heightened risk associated with these security issues. This dataset summary only shows CVEs with Errata.',
  },
  vulnerabilityCardCTAText: {
    id: 'vulnerabilityCardCTAText',
    description: 'Vulnerability card cta text',
    defaultMessage: 'View CVEs',
  },
  vulnerabilityCardKnownExploitsCTAText: {
    id: 'vulnerabilityCardKnownExploitsCTAText',
    description: 'Vulnerability card known exploits cta text',
    defaultMessage: 'View known exploits',
  },
  cvesWidgetKnownExploitsTab: {
    id: 'cvesWidgetKnownExploitsTab',
    description: 'CVEs widget Known exploits tab label',
    defaultMessage: 'Known exploits',
  },
  cvesWidgetSecurityRulesTab: {
    id: 'cvesWidgetSecurityRulesTab',
    description: 'CVEs widget Security rules tab label',
    defaultMessage: 'Security rules',
  },
  cvesWidgetKnownExploitsDescription: {
    id: 'cvesWidgetKnownExploitsDescription',
    description: 'CVEs widget known exploits count description',
    defaultMessage: 'CVEs with known exploits impacting 1 or more systems',
  },
  cvesWidgetSecurityRulesDescription: {
    id: 'cvesWidgetSecurityRulesDescription',
    description: 'CVEs widget security rules count description',
    defaultMessage: 'CVEs with security rules impacting 1 or more systems',
  },
  cvesWidgetViewSecurityRules: {
    id: 'cvesWidgetViewSecurityRules',
    description: 'CVEs widget security rules CTA',
    defaultMessage: 'View security rules',
  },
  cvesWidgetEmptyTitle: {
    id: 'cvesWidgetEmptyTitle',
    description: 'CVEs widget empty state title',
    defaultMessage: 'No CVEs',
  },
  cvesWidgetEmptyBody: {
    id: 'cvesWidgetEmptyBody',
    description: 'CVEs widget empty state body',
    defaultMessage:
      'CVEs with known exploits impacting your connected systems will appear here.',
  },
  cvesSeverityWidgetEmptyBody: {
    id: 'cvesSeverityWidgetEmptyBody',
    description: 'CVEs by severity widget empty state body',
    defaultMessage:
      'CVEs with severity ratings impacting your connected systems will appear here.',
  },
  cvesSeverityWidgetViewAll: {
    id: 'cvesSeverityWidgetViewAll',
    description: 'CVEs by severity widget CTA',
    defaultMessage: 'View all CVEs',
  },
  complianceEmptyStateTitle: {
    id: 'complianceEmptyStateTitle',
    description: 'Compliance - empty state title',
    defaultMessage: 'No policies reported',
  },
  complianceEmptyStateBody: {
    id: 'complianceEmptyStateBody',
    description: 'Compliance - empty state body',
    defaultMessage: `The compliance service uses OpenSCAP policies to track your organization's adherence to compliance requirements`,
  },
  complianceEmptyStateAction1: {
    id: 'complianceEmptyStateAction1',
    description: 'Compliance - empty state action 1',
    defaultMessage: 'Create a policy',
  },
  complianceEmptyStateAction2: {
    id: 'complianceEmptyStateAction2',
    description: 'Compliance - empty state action 2',
    defaultMessage: 'Learn about OpenSCAP',
  },
  securityAdvisories: {
    id: 'securityAdvisories',
    description: 'Patch - security advisories',
    defaultMessage:
      '{count, plural, one {security advisory} other {security advisories}}',
  },
  bugfixAdvisories: {
    id: 'bugfixAdvisories',
    description: 'Patch - bugfix advisories',
    defaultMessage: '{count, plural, one {bug fix} other {bug fixes}}',
  },
  enhancementAdvisories: {
    id: 'enhancementAdvisories',
    description: 'Patch - enhancement advisories',
    defaultMessage: '{count, plural, one {enhancement} other {enhancements}}',
  },
  systemsAffected: {
    id: 'systemsAffected',
    description: 'Patch - systems affected',
    defaultMessage:
      '{count, plural, one {# system} other {# systems}} affected',
  },
  patchTitle: {
    id: 'patchTitle',
    description: 'Patch - title',
    defaultMessage: 'Patch',
  },
  systemInventoryDescription: {
    id: 'systemInventoryDescription',
    description: 'System inventory - description',
    defaultMessage:
      '{count, plural, one {System} other {Systems}} running insights-client',
  },
  systemInventoryStaleWarning: {
    id: 'systemInventoryStaleWarning',
    description: 'System inventory - stale warning',
    defaultMessage:
      '{count, plural, one {# system} other {# systems}} to be removed',
  },
  systemInventoryStale: {
    id: 'systemInventoryStale',
    description: 'System inventory - stale',
    defaultMessage:
      '{count, plural, one {# stale system} other {# stale systems}}',
  },
  systemInventoryCTA: {
    id: 'systemInventoryCTA',
    description: 'System inventory - cta',
    defaultMessage: 'Register systems',
  },
  systemInventoryNoAccess: {
    id: 'systemInventoryNoAccess',
    description: 'User has no access to read inventory systems',
    defaultMessage:
      'Your organization administrator must grant you inventory access to view your systems.',
  },
  inventoryWidgetTotalSystems: {
    id: 'inventoryWidgetTotalSystems',
    description: 'Inventory widget - total systems label',
    defaultMessage: 'Total systems',
  },
  inventoryWidgetNotRegistered: {
    id: 'inventoryWidgetNotRegistered',
    description:
      'Inventory widget - systems not registered to the insights-client',
    defaultMessage:
      '{count, plural, one {# system} other {# systems}} not registered to the insights-client',
  },
  inventoryWidgetEmpty: {
    id: 'inventoryWidgetEmpty',
    description: 'Inventory widget - empty state body',
    defaultMessage:
      'To start using Red Hat Lightspeed, register your systems with the insights-client.',
  },
  inventoryWidgetConfigureIntegrations: {
    id: 'inventoryWidgetConfigureIntegrations',
    description: 'Inventory widget - configure integrations CTA label',
    defaultMessage: 'Configure integrations',
  },
  inventoryWidgetDefaultWorkspace: {
    id: 'inventoryWidgetDefaultWorkspace',
    description:
      'Inventory widget - workspace chip label when no workspace filter is applied',
    defaultMessage: 'Default',
  },
  roadMapWidgetDeprecations: {
    id: 'roadMapWidgetDeprecations',
    description: 'Road Map widget - upcoming deprecations label',
    defaultMessage: 'Deprecations',
  },
  roadMapWidgetChanges: {
    id: 'roadMapWidgetChanges',
    description: 'Road Map widget - upcoming changes label',
    defaultMessage: 'Changes',
  },
  roadMapWidgetAdditions: {
    id: 'roadMapWidgetAdditions',
    description: 'Road Map widget - upcoming additions and enhancements label',
    defaultMessage: 'Additions & enhancements',
  },
  roadMapWidgetViewRoadmap: {
    id: 'roadMapWidgetViewRoadmap',
    description: 'Road Map widget - view roadmap CTA label',
    defaultMessage: 'View roadmap',
  },
  roadMapWidgetDayZeroTitle: {
    id: 'roadMapWidgetDayZeroTitle',
    description: 'Road Map widget - Day 0 (no systems) state title',
    defaultMessage: 'No Roadmap',
  },
  roadMapWidgetDayZeroBody: {
    id: 'roadMapWidgetDayZeroBody',
    description: 'Road Map widget - Day 0 (no systems) state body',
    defaultMessage:
      'View the latest updates on upcoming Red Hat Enterprise Linux features, tailored to your systems. Add systems to Inventory to view only upcoming features relevant to your organization.',
  },
  criticalRecommendationsWidgetSystemsImpacted: {
    id: 'criticalRecommendationsWidgetSystemsImpacted',
    description:
      'Critical Recommendations widget - impacted systems count under a recommendation',
    defaultMessage:
      '{count, plural, one {# system impacted} other {# systems impacted}}',
  },
  criticalRecommendationsWidgetViewAll: {
    id: 'criticalRecommendationsWidgetViewAll',
    description: 'Critical Recommendations widget - view all CTA label',
    defaultMessage: 'View all recommendations',
  },
  criticalRecommendationsWidgetEmptyTitle: {
    id: 'criticalRecommendationsWidgetEmptyTitle',
    description: 'Critical Recommendations widget - empty state title',
    defaultMessage: 'No Recommendations',
  },
  criticalRecommendationsWidgetEmptyBody: {
    id: 'criticalRecommendationsWidgetEmptyBody',
    description: 'Critical Recommendations widget - empty state body',
    defaultMessage:
      'Advisor recommendations for maintaining the health of your RHEL systems will appear here.',
  },
  updateCoreRpmWidgetDescription: {
    id: 'updateCoreRpmWidgetDescription',
    description: 'Update Core RPM widget - body copy',
    defaultMessage:
      'In order to use Red Hat Lightspeed, you must update the Core RPM package on your systems.',
  },
  updateCoreRpmWidgetPackageLink: {
    id: 'updateCoreRpmWidgetPackageLink',
    description: 'Update Core RPM widget - package recommendation link label',
    defaultMessage: 'Update Red Hat Lightspeed Core RPM',
  },
  updateCoreRpmWidgetSystemsImpacted: {
    id: 'updateCoreRpmWidgetSystemsImpacted',
    description: 'Update Core RPM widget - systems impacted count',
    defaultMessage:
      '{count, plural, one {# system impacted} other {# systems impacted}}',
  },
  updateCoreRpmWidgetViewAffected: {
    id: 'updateCoreRpmWidgetViewAffected',
    description: 'Update Core RPM widget - view affected systems CTA',
    defaultMessage: 'View affected systems',
  },
  updateCoreRpmWidgetEmptyTitle: {
    id: 'updateCoreRpmWidgetEmptyTitle',
    description: 'Update Core RPM widget - empty state title',
    defaultMessage: 'No updates needed',
  },
  updateCoreRpmWidgetEmptyBody: {
    id: 'updateCoreRpmWidgetEmptyBody',
    description: 'Update Core RPM widget - empty state body',
    defaultMessage:
      'Systems that need an insights-core RPM update will appear here.',
  },
  remediationsTotal: {
    id: 'remediationsTotal',
    description: 'Remediations - remediations total',
    defaultMessage: '{total} more remediations',
  },
  remediationsPlaybookStatus: {
    id: 'remediationsPlaybookStatus',
    description: 'Remediations playbook - status',
    defaultMessage: '{status}',
  },
  remediationsPlaybookNoActivity: {
    id: 'remediationsPlaybookNoActivity',
    description: 'Remediations playbook - no activity',
    defaultMessage: 'No activity',
  },
  remediationsNoDataTitle: {
    id: 'remediationsNoDataTitle',
    description: 'No remediations',
    defaultMessage: `You haven't created any remediation Playbooks yet`,
  },
  remediationsNoDataBody: {
    id: 'remediationsNoDataBody',
    description: 'Create a playbook to see remediations',
    defaultMessage:
      'Create an Ansible Playbook to remediate or mitigate vulnerabilities or configuration issues.',
  },
  errorStateTitle: {
    id: 'errorStateTitle',
    description: 'Error fetching API',
    defaultMessage:
      '{appName} has experienced an error. Contact Red Hat support if the problem persists.',
  },
  noSystemsTitleLightspeed: {
    id: 'noSystemsTitleSatellite',
    description: 'No systems',
    defaultMessage: 'Get started with Red Hat Lightspeed',
  },
  getStartedLightSpeed: {
    id: 'getStartedLightSpeed',
    description: 'Get started using Red Hat Lightspeed',
    defaultMessage:
      'Get started with Red Hat Lightspeed by registering your systems with us.',
  },
  notMember: {
    id: 'notMember',
    description: 'Not a member',
    defaultMessage: "Don't have a RHEL subscription? Start a trial.",
  },
  registerYourSystems: {
    id: 'registerYourSystems',
    description: 'Register your systems',
    defaultMessage: 'Register your systems',
  },
  availability: {
    id: 'availability',
    description: 'Category chart value',
    defaultMessage: 'Availability',
  },
  performance: {
    id: 'performance',
    description: 'Category chart  value',
    defaultMessage: 'Performance',
  },
  stability: {
    id: 'stability',
    description: 'Category chart  value',
    defaultMessage: 'Stability',
  },
  security: {
    id: 'security',
    description: 'Category chart  value',
    defaultMessage: 'Security',
  },
  totalRiskDef: {
    id: 'totalRiskDef',
    description: 'Total risk definition',
    defaultMessage:
      'A value derived from the <strong>likelihood</strong> that the condition will negatively affect your infrastructure, and the <strong>impact</strong> on system operation if that were to happen',
  },
  totalRisk: {
    id: 'totalRisk',
    description: 'Total risk popover title',
    defaultMessage: 'Total risk',
  },
  learnmore: {
    id: 'learnmore',
    description: 'learnmore',
    defaultMessage: 'Learn more',
  },
  singleConsistent: {
    id: 'singleConsistent',
    description: 'Single, consistent management solution',
    defaultMessage:
      'Single, consistent management solution across on-premise, hybrid cloud, and public cloud. Included with Red Hat Enterprise Linux subscription.',
  },
  learnmoreLightspeed: {
    id: 'learnmoreLightspeed',
    description: 'Learn more about Red Hat Lightspeed',
    defaultMessage: 'Learn more about Red Hat Lightspeed',
  },
  insightsDescription:
    'Single, consistent management solution across on-premise, hybrid cloud, and public cloud. Included with Red Hat Enterprise Linux subscription. Single, consistent management solution across on-premise, hybrid cloud, and public cloud.',
  contactsales: {
    id: 'contactsales',
    description: 'Contact sales',
    defaultMessage: 'Contact sales',
  },
  satellitelightspeed: {
    id: 'satellite',
    description: 'satellite subscription',
    defaultMessage:
      'Satellite subscription enables push-button remediation of issues identified by Red Hat Lightspeed. Any issues identified by Red Hat Lightspeed are accompanied by remediation instructions, and with Satellite, remediation is available at scale.',
  },
  lightspeedandsatellite: {
    id: 'lightspeedandsatellite',
    description: 'Red Hat Lightspeed and Satellite',
    defaultMessage: 'Red Hat Lightspeed and Satellite',
  },
  rhm1: {
    id: 'rhm1',
    description: 'zero state last box',
    defaultMessage:
      'Red Hat Management gives you the flexibility to manage Red Hat Enterprise Linux on-premise or in a hosted environment',
  },
  rhm2: {
    id: 'rhm2',
    description: 'zero state last box',
    defaultMessage:
      'Red Hat Management covers your entire system and security management life cycle',
  },
  rhm3: {
    id: 'rhm3',
    description: 'zero state last box',
    defaultMessage:
      'Red Hat Management includes Red Hat Satellite and the new cloud management services for Red Hat Enterprise Linux',
  },
  securityRedirect: {
    id: 'securityRedirect',
    description: 'Understanding our security measures',
    defaultMessage: 'Understanding our security measures',
  },
  dataPrivacyAndControlsLightspeed: {
    id: 'dataPrivacyAndControlsLightspeed',
    description: 'Data privacy body',
    defaultMessage:
      'Red Hat Lightspeed provides a mechanism for users to obtain actionable intelligence regarding suggested improvements to deployed Red Hat software. This document covers the security measures Red Hat puts in place to provide secure transmission, processing, and analysis of this data by those tools.',
  },
  dataPrivacyAndControlsTitleLightspeed: {
    id: 'dataPrivacyAndControlsTitleLightspeed',
    description: 'Data privacy and controls title',
    defaultMessage: 'Data privacy and controls in Red Hat Lightspeed',
  },
  zslblTitle: {
    id: 'zslblTitle',
    description: 'zero state left bullet list title',
    defaultMessage: 'Improve operational confidence',
  },
  zslblBody: {
    id: 'zslblBody',
    description: 'zero state left bullet body',
    defaultMessage:
      'Deliver more reliable IT solutions by identifying performance and configuration risks before downtime occurs. With less downtime, IT can focus on higher value projects and deepen their skills.',
  },
  zslblb1: {
    id: 'zslblb1',
    description: 'zero state left bullet list b1',
    defaultMessage:
      'Meet high IT performance and security demands across traditional and cloud instances.',
  },
  zslblb2: {
    id: 'zslblb2',
    description: 'zero state left bullet list b2',
    defaultMessage:
      'Gain operational confidence through enhanced visibility into IT environments.',
  },
  zslblb3: {
    id: 'zslblb3',
    description: 'zero state left bullet list b3',
    defaultMessage: 'Optimize staff efficiency and extend Linux skills.',
  },
  zslblb4: {
    id: 'zslblb4',
    description: 'zero state left bullet list b4',
    defaultMessage: 'Shift teams to focus on delivering innovation.',
  },
  zslblb5: {
    id: 'zslblb5',
    description: 'zero state left bullet list b5',
    defaultMessage:
      'Control complexity by working with fewer and more reliable configurations.',
  },
  zsrblTitle: {
    id: 'zsrblTitle',
    description: 'zero state right bullet list title',
    defaultMessage: 'Continually manage vulnerability risks',
  },
  zsrblBody: {
    id: 'zsrblBody',
    description: 'zero state right bullet body',
    defaultMessage:
      'Identify risks in advance, and filter to focus on the most important ones. Continually analyze against a large volume of Red Hat industry vulnerability and compliance advisories, as well as your own policies without manual steps.',
  },
  zsrblb1: {
    id: 'zsrblb1',
    description: 'zero state right bullet list b1',
    defaultMessage:
      'Implement more defined analytics-driven processes for risk assessment and prioritization.',
  },
  zsrblb2: {
    id: 'zsrblb2',
    description: 'zero state right bullet list b2',
    defaultMessage:
      'Remediate prioritized risks using easy to understand guidance or Ansible ™ Playbooks to address threats at scale.',
  },
  zsrblb3: {
    id: 'zsrblb3',
    description: 'zero state right bullet list b3',
    defaultMessage:
      'Gain visibility into your posture regarding security vulnerabilities, industry compliance, and internally defined security policies.',
  },
  zsrblb4: {
    id: 'zsrblb4',
    description: 'zero state right bullet list b4',
    defaultMessage: 'Easily create audience-appropriate reporting.',
  },
  zsrblb5: {
    id: 'zsrblb5',
    description: 'zero state right bullet list b5',
    defaultMessage:
      'Implement predictable processes. Shift teams to more predictable processes for continuous security visibility.',
  },

  rosSystemsNotConfiguredMessage: {
    id: 'rosSystemsNotConfiguredMessage',
    description: 'no systems configured with resource optimization message',
    defaultMessage:
      'No systems configured yet? Get started with resource optimization.',
  },
  rosSystemsGenericMessage: {
    id: 'rosSystemsGenericMessage',
    description:
      'when systems details are available in the resource optimization message',
    defaultMessage:
      'Red Hat recommends to assess and monitor cloud usage and optimization on these systems.',
  },
  waitingForData: {
    id: 'waitingForData',
    description: 'Resource Optimization - Waiting for data',
    defaultMessage: 'Systems waiting for data',
  },
  systemsWithSuggestions: {
    id: 'systemsWithSuggestions',
    description: 'Resource Optimization - Systems with suggestions',
    defaultMessage: 'Systems with suggestions',
  },
  totalSystems: {
    id: 'totalSystems',
    description: 'Resource Optimization - total Systems',
    defaultMessage: 'Total systems',
  },

  // Card headers
  advisorCardHeader1: {
    id: 'advisorCardHeader1',
    description: 'Advisor card header 1',
    defaultMessage: 'Advisor recommendations',
  },
  advisorCardHeader2: {
    id: 'advisorCardHeader2',
    description: 'Advisor card header 2',
    defaultMessage: 'Recommendations by total risk',
  },
  advisorCardHeader3: {
    id: 'advisorCardHeader3',
    description: 'Advisor card header 3',
    defaultMessage: 'Recommendations by category',
  },
  remediationsCardHeader: {
    id: 'remediationsCardHeader',
    description: 'Remediations card header',
    defaultMessage: 'Remediations',
  },
  resourceOptimizationCardHeader: {
    id: 'resourceOptimizationCardHeader',
    description: 'Resource optimization card header',
    defaultMessage: 'Resource optimization',
  },

  // Card CTAs
  advisorCardCTA: {
    id: 'advisorCardCTA',
    description: 'Advisor card CTA',
    defaultMessage: 'View incidents',
  },
  rosCardConfigureSystemsCTA: {
    id: 'rosCardConfigureSystemsCTA',
    description: 'Resource Optimization Configure Systems CTA',
    defaultMessage: 'Get started with configuration',
  },

  // Card messages
  advisorCardMessage: {
    id: 'advisorCardMessage',
    description: 'Advisor card message',
    defaultMessage:
      'Problematic conditions that cause an issue have been actively detected on your systems.',
  },
  moreAbout: {
    id: 'moreAbout',
    description: "More about Red Hat's response",
    defaultMessage: "More about Red Hat's response",
  },
  systemsExposed: {
    id: 'systemsExposed',
    description: 'Systems exposed',
    defaultMessage: '{count, plural, one {# system} other {# systems}} exposed',
  },
  systemsExposedDescription: {
    id: 'systemsExposedDescription',
    description: 'Systems exposed description',
    defaultMessage:
      'The count of the systems exposed is the total across all CVEs listed under the Associated CVEs section for this rule.',
  },
  collapse: {
    id: 'collapse',
    description: 'collapse',
    defaultMessage: 'Collapse',
  },
  collapseAll: {
    id: 'collapseAll',
    description: 'collapse all',
    defaultMessage: 'Collapse all',
  },
  expand: {
    id: 'expand',
    description: 'expand',
    defaultMessage: 'Expand',
  },
  latestCritical: {
    id: 'latestCritical',
    description: 'latestCritical',
    defaultMessage: 'Latest critical notifications on your systems',
  },
  exploitedCveTooltip: {
    id: 'exploitedCveTooltip',
    description: 'exploitedCveTooltip',
    defaultMessage:
      'These CVEs are identified with a "Known Exploit" flag because Red Hat has determined that there are known examples of exploits for this particular CVEs. It does not reflect your environment. CVEs with this label should be addressed with higher priority.',
  },
  knownExploits: {
    id: 'knownExploits',
    description: 'Known exploits popover title',
    defaultMessage: 'Known exploits',
  },

  configureIntegrations: {
    id: 'configureIntigrations',
    description: 'configureIntigrations button label',
    defaultMessage: 'Configure Integrations',
  },

  //Zero state app descriptions
  advisorZeroState: {
    id: 'advisorZeroState',
    description: 'Zero state description for Advisor app',
    defaultMessage:
      "Using Red Hat's expertise, analyze your RHEL hosts to identify and resolve risks to availability, performance, and stability in your environment.",
  },
  complianceZeroState: {
    id: 'complianceZeroState',
    description: 'Zero state description for Compliance app',
    defaultMessage:
      'Monitor regulatory compliance policies of registered RHEL systems you must adhere to via OpenSCAP.',
  },
  imageBuilderZeroState: {
    id: 'imageBuilderZeroState',
    description: 'Zero state description for Image Builder app',
    defaultMessage:
      'Build and customize RHEL images for cloud and on-premise environments.',
  },
  patchZeroState: {
    id: 'patchZeroState',
    description: 'Zero state description for Patch app',
    defaultMessage:
      'The patch service gives you the information you need to confidently update your RHEL systems with Red Hat product advisories and packages.',
  },
  malwareZeroState: {
    id: 'malwaretZeroState',
    description: 'Zero state description for Malware app',
    defaultMessage:
      'The malware detection service monitors your RHEL hosts for the presence of known malware signatures to indicate potential threats that you can proactively address with your information security team.',
  },
  resourceOptimizationZeroState: {
    id: 'resourceOptimizationZeroState',
    description: 'Zero state description for Resource Optimization app',
    defaultMessage:
      'Resource Optimization enables users to assess and monitor their public RHEL cloud usage and provides guidance for opportunities for optimization.',
  },
  vulnerabilityZeroState: {
    id: 'vulnerabilityZeroState',
    description: 'Zero state description for Vulnerability app',
    defaultMessage:
      'Understand the security exposure of your registered RHEL systems and take appropriate steps to protect your organization.',
  },
  activationKeyZeroState: {
    id: 'activationKeyZeroState',
    description: 'Zero state description for Activation Key app',
    defaultMessage:
      'Register systems to Subscription Manager and get the correct content for your image.',
  },
  customContentZeroState: {
    id: 'customContentZeroState',
    description: 'Zero state description for Custom content app',
    defaultMessage:
      'Add custom repositories to images built with Image Builder.',
  },
  remediationsZeroState: {
    id: 'remediationsContentZeroState',
    description: 'Zero state description for Remediations app',
    defaultMessage:
      'Receive guidance to remediate risk, and act on those recommendations directly with automatically generated Ansible remediations.',
  },
});
