import { type EnrollmentApprovalPolicy } from '@flightctl/types';

/** Builds certificateName → policy display names for the Certificates "Used by policy" column. */
export const buildCertificatePolicyNamesMap = (policies: EnrollmentApprovalPolicy[]): Record<string, string[]> => {
  const map: Record<string, string[]> = {};

  policies.forEach((policy) => {
    const certificateName = policy.spec.certificateName;
    const policyName = policy.metadata.name;
    if (!certificateName || !policyName) {
      return;
    }
    if (!map[certificateName]) {
      map[certificateName] = [];
    }
    if (!map[certificateName].includes(policyName)) {
      map[certificateName].push(policyName);
    }
  });

  return map;
};

export const formatUsedByPolicies = (policyNames: string[] | undefined): string => {
  if (!policyNames?.length) {
    return '';
  }
  return policyNames.join(', ');
};
