export type HeadTags = {
  title?: string;
  description?: string;
  noindex?: boolean;
  og?: {
    title?: string;
    description?: string;
    type?: string;
    image?: string;
    alt?: string;
  };
};
