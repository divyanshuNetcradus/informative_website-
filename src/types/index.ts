export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github: string;
    [key: string]: string;
  };
}

export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
}

export interface ProductItem {
  slug: string;
  title: string;
  desc: string;
  icon?: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  desc: string;
}
