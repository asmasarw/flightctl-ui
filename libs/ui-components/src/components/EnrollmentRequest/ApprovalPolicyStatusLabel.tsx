import * as React from 'react';
import { Label } from '@patternfly/react-core';

import { useTranslation } from '../../hooks/useTranslation';

type ApprovalPolicyStatusLabelProps = {
  enabled: boolean;
};

const ApprovalPolicyStatusLabel = ({ enabled }: ApprovalPolicyStatusLabelProps) => {
  const { t } = useTranslation();
  return <Label color={enabled ? 'green' : 'red'}>{enabled ? t('Enabled') : t('Disabled')}</Label>;
};

export default ApprovalPolicyStatusLabel;
