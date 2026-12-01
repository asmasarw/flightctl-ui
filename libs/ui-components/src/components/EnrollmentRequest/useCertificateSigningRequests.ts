import * as React from 'react';

import { type CertificateSigningRequest, type CertificateSigningRequestList } from '@flightctl/types';

import { useFetchPeriodically } from '../../hooks/useFetchPeriodically';
import { type PaginationDetails, useTablePagination } from '../../hooks/useTablePagination';
import { PAGE_SIZE } from '../../constants';

const getCertificateSigningRequestsEndpoint = (nextContinue?: string) => {
  const params = new URLSearchParams();
  if (nextContinue !== undefined) {
    params.set('limit', `${PAGE_SIZE}`);
  }
  if (nextContinue) {
    params.set('continue', nextContinue);
  }
  const query = params.toString();
  return query ? `certificatesigningrequests?${query}` : 'certificatesigningrequests';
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

  const pagination = React.useMemo(
    () => ({
      currentPage,
      setCurrentPage,
      itemCount,
    }),
    [currentPage, setCurrentPage, itemCount],
  );

  return [csrList?.items || [], isLoading || updating, error, refetch, pagination];
};
