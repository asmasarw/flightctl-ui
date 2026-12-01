import { describe, expect, it } from 'vitest';
import { ApiVersion, type EnrollmentApprovalPolicy } from '@flightctl/types';

import { buildCertificatePolicyNamesMap, formatUsedByPolicies } from './certificatePolicyJoin';

const buildPolicy = (name: string, certificateName: string): EnrollmentApprovalPolicy => ({
  apiVersion: ApiVersion.ApiVersionFlightctlIoV1beta1,
  kind: 'EnrollmentApprovalPolicy',
  metadata: { name },
  spec: {
    certificateName,
    matchExpression: 'true',
    deviceLabels: {},
  },
});

describe('buildCertificatePolicyNamesMap', () => {
  it('groups policy names by certificateName', () => {
    const map = buildCertificatePolicyNamesMap([
      buildPolicy('North onboarding', 'north-factory'),
      buildPolicy('Warehouse edge', 'warehouse-factory'),
      buildPolicy('Warehouse pilot', 'warehouse-factory'),
      buildPolicy('Field service', 'field-service'),
    ]);

    expect(map['north-factory']).toEqual(['North onboarding']);
    expect(map['warehouse-factory']).toEqual(['Warehouse edge', 'Warehouse pilot']);
    expect(map['field-service']).toEqual(['Field service']);
  });

  it('skips policies without a name', () => {
    const nameless = buildPolicy('ignored', 'cert-a');
    nameless.metadata.name = undefined;
    expect(buildCertificatePolicyNamesMap([nameless])).toEqual({});
  });
});

describe('formatUsedByPolicies', () => {
  it('joins names with commas and returns empty for missing', () => {
    expect(formatUsedByPolicies(['Warehouse edge', 'Warehouse pilot'])).toBe('Warehouse edge, Warehouse pilot');
    expect(formatUsedByPolicies([])).toBe('');
    expect(formatUsedByPolicies(undefined)).toBe('');
  });
});
