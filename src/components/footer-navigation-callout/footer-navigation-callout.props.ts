import { Field, LinkField } from '@sitecore-content-sdk/tanstack';

interface FooterNavigationCalloutFields {
  title?: Field<string>;
  description?: Field<string>;
  linkOptional?: LinkField;
}

export interface FooterNavigationCalloutProps {
  fields: FooterNavigationCalloutFields;
}
