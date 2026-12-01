import * as React from 'react';
import { type TFunction } from 'react-i18next';
import { Tbody } from '@patternfly/react-table';
import { EmptyStateBody } from '@patternfly/react-core';
import { PlusCircleIcon } from '@patternfly/react-icons/dist/js/icons/plus-circle-icon';

import { type EnrollmentApprovalPolicyList } from '@flightctl/types';

import Table, { type ApiTableColumn } from '../Table/Table';
import ListPageBody from '../ListPage/ListPageBody';
import ResourceListEmptyState from '../common/ResourceListEmptyState';
import TablePagination from '../Table/TablePagination';
import { useTranslation } from '../../hooks/useTranslation';
import { useFetchPeriodically } from '../../hooks/useFetchPeriodically';
import { buildCertificatePolicyNamesMap } from '../../utils/status/certificatePolicyJoin';
import CertificateTableRow from './CertificateTableRow';
import { useCertificateSigningRequests } from './useCertificateSigningRequests';

const CertificateEmptyState = () => {
  const { t } = useTranslation();
  return (
    <ResourceListEmptyState icon={PlusCircleIcon} titleText={t('No certificates yet')}>
      <EmptyStateBody>{t('Devices use certificates to request onboarding.')}</EmptyStateBody>
    </ResourceListEmptyState>
  );
};

export const getCertificateTableColumns = (t: TFunction): ApiTableColumn[] => [
  { name: t('Certificate') },
  { name: t('Status') },
  { name: t('Expires') },
  { name: t('Used by policy') },
];

const CertificateList = () => {
  const { t } = useTranslation();
  const columns = React.useMemo(() => getCertificateTableColumns(t), [t]);
  const [certificates, isLoading, error, , pagination] = useCertificateSigningRequests();
  const [policyList] = useFetchPeriodically<EnrollmentApprovalPolicyList>({
    endpoint: 'enrollmentapprovalpolicies',
  });

  const policyNamesByCertificate = React.useMemo(
    () => buildCertificatePolicyNamesMap(policyList?.items || []),
    [policyList?.items],
  );

  const itemCount = certificates.length;
  const isInitialLoad = itemCount === 0 && isLoading;

  return (
    <div data-testid="certificates-section">
      <ListPageBody error={error} loading={isInitialLoad} loadingTestId="certificates-loading">
        <Table
          aria-label={t('Table for certificates')}
          loading={isLoading}
          columns={columns}
          emptyData={itemCount === 0}
        >
          <Tbody>
            {certificates.map((csr, index) => {
              const name = csr.metadata.name as string;
              return (
                <CertificateTableRow
                  key={name}
                  csr={csr}
                  rowIndex={index}
                  usedByPolicies={policyNamesByCertificate[name]}
                />
              );
            })}
          </Tbody>
        </Table>
        <TablePagination pagination={pagination} isUpdating={isLoading} />
        {itemCount === 0 && !isLoading && <CertificateEmptyState />}
      </ListPageBody>
    </div>
  );
};

export default CertificateList;
