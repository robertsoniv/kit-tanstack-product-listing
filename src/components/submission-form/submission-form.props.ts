import { Field } from '@sitecore-content-sdk/tanstack';

import { ComponentProps } from '@/lib/component-props';

interface SubmissionFormParams {
  [key: string]: any; // eslint-disable-line
}

interface SubmissionFormFields {
  title: Field<string>;
}

export interface SubmissionFormProps extends ComponentProps {
  params: SubmissionFormParams;
  fields: SubmissionFormFields;
  isPageEditing?: boolean;
}
