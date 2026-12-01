import * as React from 'react';
import { Label } from '@patternfly/react-core';
import { Td, Tr } from '@patternfly/react-table';

import { type EnrollmentApprovalPolicy } from '@flightctl/types';

import { useTranslation } from '../../hooks/useTranslation';
import {
  getApprovalLimitText,
  getApprovalLimitWarning,
  getApprovalLimitWarningLabel,
} from '../../utils/status/enrollmentApprovalPolicy';

type ApprovalPolicyTableRowProps = {
  policy: EnrollmentApprovalPolicy;
  rowIndex: number;
};

const ApprovalPolicyTableRow = ({ policy, rowIndex }: ApprovalPolicyTableRowProps) => {
  const { t } = useTranslation();
  const name = policy.metadata.name as string;
  const enabled = !!policy.spec.enabled;
  const enrollmentCount = policy.status?.enrollmentCount ?? 0;
  const approvalLimit = policy.spec.approvalLimit;
  const warning = getApprovalLimitWarning(enrollmentCount, approvalLimit);
  const warningLabel = getApprovalLimitWarningLabel(t, warning);

  return (
    <Tr data-testid={`approval-policy-${rowIndex}`}>
      <Td dataLabel={t('Policy name')}>{name}</Td>
      <Td dataLabel={t('Status')}>
        <Label color={enabled ? 'green' : 'red'}>{enabled ? t('Enabled') : t('Disabled')}</Label>
      </Td>
      <Td dataLabel={t('Certificate')}>{policy.spec.certificateName}</Td>
      <Td dataLabel={t('Approval limit')}>
        <span>{getApprovalLimitText(t, enrollmentCount, approvalLimit)}</span>
        {warningLabel && (
          <>
            {' '}
            <Label color="yellow">{warningLabel}</Label>
          </>
        )}
      </Td>
    </Tr>
  );
};

export default ApprovalPolicyTableRow;
