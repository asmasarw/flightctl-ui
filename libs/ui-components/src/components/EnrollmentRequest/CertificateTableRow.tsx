import * as React from 'react';
import { Label } from '@patternfly/react-core';
import { Td, Tr } from '@patternfly/react-table';

import { type CertificateSigningRequest } from '@flightctl/types';

import { useTranslation } from '../../hooks/useTranslation';
import { type StatusLevel } from '../../utils/status/common';
import {
  getCertificateDisplayStatus,
  getCertificateExpiryText,
  getCertificateRemainingDays,
  getCertificateStatusItems,
  getDerivedExpiry,
  isCertificateExpiresSoon,
} from '../../utils/status/certificateSigningRequest';
import { formatUsedByPolicies } from '../../utils/status/certificatePolicyJoin';

const labelColorFromLevel = (level: StatusLevel): 'green' | 'orange' | 'purple' | 'red' | 'grey' => {
  switch (level) {
    case 'success':
      return 'green';
    case 'warning':
      return 'orange';
    case 'info':
      return 'purple';
    case 'danger':
      return 'red';
    default:
      return 'grey';
  }
};

type CertificateTableRowProps = {
  csr: CertificateSigningRequest;
  rowIndex: number;
  usedByPolicies: string[] | undefined;
};

const CertificateTableRow = ({ csr, rowIndex, usedByPolicies }: CertificateTableRowProps) => {
  const { t } = useTranslation();
  const name = csr.metadata.name as string;
  const status = getCertificateDisplayStatus(csr);
  const statusItems = getCertificateStatusItems(t);
  const statusItem = statusItems.find((item) => item.id === status);
  const expiry = getDerivedExpiry(csr);
  const remainingDays = getCertificateRemainingDays(expiry);
  const expiresSoon = isCertificateExpiresSoon(remainingDays);

  return (
    <Tr data-testid={`certificate-${rowIndex}`}>
      <Td dataLabel={t('Certificate')}>{name}</Td>
      <Td dataLabel={t('Status')}>
        <Label color={labelColorFromLevel(statusItem?.level || 'unknown')}>{statusItem?.label || t('Unknown')}</Label>
      </Td>
      <Td dataLabel={t('Expires')}>
        <span>{getCertificateExpiryText(t, csr)}</span>
        {expiresSoon && (
          <>
            {' '}
            <Label color="orange">{t('Expires soon')}</Label>
          </>
        )}
      </Td>
      <Td dataLabel={t('Used by policy')}>{formatUsedByPolicies(usedByPolicies)}</Td>
    </Tr>
  );
};

export default CertificateTableRow;
