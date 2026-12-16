const BASE_URL = '/api';
export const UI_BASE = '/insights';
export const SEVERITY_MAP = {
  critical: 4,
  important: 3,
  moderate: 2,
  low: 1,
};

// Compliance App Constants
export const COMPLIANCE_FETCH = 'COMPLIANCE_SUMMARY_FETCH';
export const COMPLIANCE_FETCH_URL = `${BASE_URL}/compliance/v2/reports?filter=with_reported_systems=true`;

// Vulnerability App Constants
const VULN_BASE = '/vulnerability/v1';
export const VULNERABILITIES_FETCH = 'VULNERABILITIES_FETCH';
export const VULNERABILITIES_FETCH_URL = `${BASE_URL}${VULN_BASE}/dashboard`;
export const CVES_LEARN_MORE_URL =
  'https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/secure-assembly_vuln_overview';

// Advisor App Constants
const ADV_BASE = '/insights/v1';
export const ADVISOR_STATS_REC_FETCH_URL = `${BASE_URL}${ADV_BASE}/stats/rules/`;
export const ADVISOR_STATS_REC_FETCH = 'ADVISOR_STATS_REC_FETCH';
export const ADVISOR_STATS_SYSTEMS_FETCH_URL = `${BASE_URL}${ADV_BASE}/stats/systems/`;
export const ADVISOR_STATS_SYSTEMS_FETCH = 'ADVISOR_STATS_SYSTEMS_FETCH';
export const ADVISOR_INCIDENTS_FETCH = 'ADVISOR_INCIDENTS_FETCH';
export const ADVISOR_INCIDENTS_FETCH_URL = `${BASE_URL}/insights/v1/rule/?impacting=true&limit=1&incident=true`;
export const ADVISOR_CRITICAL_RECOMMENDATIONS_LIMIT = 2;
export const ADVISOR_CRITICAL_RECOMMENDATIONS_FETCH_URL = `${BASE_URL}${ADV_BASE}/rule/?impacting=true&reports_shown=true&total_risk=4&sort=-impacted_count&offset=0&limit=${ADVISOR_CRITICAL_RECOMMENDATIONS_LIMIT}`;
export const ADVISOR_CRITICAL_RECOMMENDATIONS_VIEW_ALL_PATH =
  '/recommendations?sort=-total_risk&total_risk=4&reports_shown=true&impacting=true&offset=0&limit=10';
export const ADVISOR_LEARN_MORE_URL =
  'https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/html-single/assessing_rhel_configuration_issues_by_using_the_red_hat_lightspeed_advisor_service/index';

// Patchman App Constants
export const PATCHMAN_ID = 'patch';
export const PATCHMAN_VER = 'v3';
export const PATCHMAN_SYSTEMS_FETCH_URL = `${BASE_URL}/${PATCHMAN_ID}/${PATCHMAN_VER}/systems/?limit=1`;
export const PATCHMAN_SYSTEMS_FETCH = 'PATCHMAN_SYSTEMS_FETCH';
export const PATCHMAN_ADVISORIES_FETCH_URL = `${BASE_URL}/${PATCHMAN_ID}/${PATCHMAN_VER}/advisories/?limit=1`;
export const PATCHMAN_ADVISORIES_FETCH = 'PATCHMAN_ADVISORIES_FETCH';
// Update Core RPM widget — systems that can update insights-core
export const PATCH_INSIGHTS_CORE_PACKAGE = 'insights-core';
export const PATCH_INSIGHTS_CORE_PACKAGE_FETCH_URL = `${BASE_URL}/${PATCHMAN_ID}/${PATCHMAN_VER}/packages/${PATCH_INSIGHTS_CORE_PACKAGE}`;
export const PATCH_INSIGHTS_CORE_PACKAGE_PATH = `/packages/${PATCH_INSIGHTS_CORE_PACKAGE}`;
export const UPDATE_CORE_RPM_LEARN_MORE_URL =
  'https://www.redhat.com/en/blog/insights-client-updates-rhel-package-management';

// Inventory Constants
export const INVENTORY_BASE = '/inventory/v1';
const INVENTORY_PER_PAGE = 'per_page=1';
export const INVENTORY_TOTAL_FETCH_URL = `${BASE_URL}${INVENTORY_BASE}/hosts?${INVENTORY_PER_PAGE}`;
export const INVENTORY_FETCH_URL = `${BASE_URL}${INVENTORY_BASE}/hosts?registered_with=puptoo&${INVENTORY_PER_PAGE}`;
export const INVENTORY_STALE_FETCH_URL = `${BASE_URL}${INVENTORY_BASE}/hosts?staleness=stale&registered_with=puptoo&${INVENTORY_PER_PAGE}`;
export const INVENTORY_WARNING_FETCH_URL = `${BASE_URL}${INVENTORY_BASE}/hosts?staleness=stale_warning&registered_with=puptoo&${INVENTORY_PER_PAGE}`;
export const INVENTORY_ALL_SYSTEMS_VIEW_PARAM = 'view_id=all-systems';

// Digital Roadmap Constants
export const ROADMAP_UPCOMING_FETCH_URL = `${BASE_URL}/roadmap/v2/relevant/upcoming-changes`;
export const ROADMAP_LEARN_MORE_URL =
  'https://docs.redhat.com/en/documentation/red_hat_lightspeed/1-latest/html/dynamically_creating_a_digital_roadmap_to_manage_rhel_systems/using-the-digital-roadmap-dashboard#upcoming-features';
export const ROADMAP_PAGE_RELEVANT = '/roadmap?viewFilter=relevant';

// Remediations App Constants
const REMEDIATIONS_BASE = '/remediations/v1';
export const REMEDIATIONS_FETCH = 'REMEDIATIONS_FETCH';
export const REMEDIATIONS_FETCH_URL = `${BASE_URL}${REMEDIATIONS_BASE}/remediations?sort=-updated_at&limit=4&offset=0&fields[data]=playbook_runs`;

// Resource Optimization Constants
const ROS_BASE = '/ros/v1';
export const ROS_IS_CONFIGURED_FETCH = 'ROS_IS_CONFIGURED_FETCH';
export const ROS_IS_CONFIGURED_FETCH_URL = `${BASE_URL}${ROS_BASE}/is_configured`;

export const KESSEL_API_BASE_URL = '/api/kessel/v1beta2';
