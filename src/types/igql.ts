import { ImageField, LinkField, RichTextField, TextField } from '@sitecore-content-sdk/tanstack';

export interface IGQLTextField {
  jsonValue: TextField;
}
export interface IGQLImageField {
  jsonValue: ImageField;
}
export interface IGQLLinkField {
  jsonValue: LinkField;
}
export interface IGQLRichTextField {
  jsonValue: RichTextField;
}
