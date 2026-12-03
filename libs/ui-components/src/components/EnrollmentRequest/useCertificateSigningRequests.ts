import * as React from 'react';

import { type CertificateSigningRequest, type CertificateSigningRequestList } from '@flightctl/types';

import { useFetchPeriodically } from '../../hooks/useFetchPeriodically';
import { type PaginationDetails, useTablePagination } from '../../hooks/useTablePagination';
import { PAGE_SIZE } from '../../constants';
import { isEnrollmentCertificate } from '../../utils/status/certificateSigningRequest';

const getCertificateSigningRequestsEndpoint = (nextContinue?: string) => {
  const params = new URLSearchParams();
  // Drop agent-created, device-owned CSRs (management certs and renewals).
  params.set('fieldSelector', '!metadata.owner');
  if (nextContinue !== undefined) {
    params.set('limit', `${PAGE_SIZE}`);
  }
  if (nextContinue) {
    params.set('continue', nextContinue);
  }
  return `certificatesigningrequests?${params.toString()}`;
};

export const useCertificateSigningRequests = (): [
  CertificateSigningRequest[],
  boolean,
  unknown,
  VoidFunction,
  pagination: Pick<PaginationDetails<CertificateSigningRequestList>, 'currentPage' | 'setCurrentPage' | 'itemCount'>,
] => {
  const { currentPage, setCurrentPage, itemCount, nextContinue, onPageFetched } =
    useTablePagination<CertificateSigningRequestList>();

  const endpoint = getCertificateSigningRequestsEndpoint(nextContinue);

  const [csrList, isLoading, error, refetch, updating] = useFetchPeriodically<CertificateSigningRequestList>(
    {
      endpoint,
    },
    onPageFetched,
  );

  const enrollmentItems = React.useMemo(() => (csrList?.items || []).filter(isEnrollmentCertificate), [csrList?.items]);

  const pagination = React.useMemo(
    () => ({
      currentPage,
      setCurrentPage,
      itemCount,
    }),
    [currentPage, setCurrentPage, itemCount],
  );

  return [enrollmentItems, isLoading || updating, error, refetch, pagination];
};
