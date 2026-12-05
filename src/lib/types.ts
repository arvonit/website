export interface Post {
  title: string;
  date: string;
  slug: string;
  excerpt: string;
  body: string;
}

export interface Role {
  title: string;
  dates: string;
  description: React.ReactNode;
}

export interface Experience {
  organization: string;
  roles: Role[];
}

export interface Project {
  title: string;
  description: string;
  links: { label: string; url: string }[];
  featured?: boolean;
}
