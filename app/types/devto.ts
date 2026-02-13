export type DevToUser = {
  name: string;
  username: string;

  twitter_username: string | null;
  github_username: string | null;
  website_url: string | null;

  user_id: number;

  profile_image: string;
  profile_image_90: string;
};

export type DevToArticle = {
  type_of: "article";
  id: number;

  title: string;
  description: string | null;

  readable_publish_date: string;
  published_timestamp: string;
  published_at: string;
  created_at: string;
  last_comment_at: string | null;

  slug: string;
  path: string;
  url: string;
  canonical_url: string;

  comments_count: number;
  public_reactions_count: number;
  positive_reactions_count: number;
  reading_time_minutes: number;

  language: string;
  subforem_id: number;

  cover_image: string | null;
  social_image: string;

  tag_list: string[];
  tags: string;

  collection_id: number | null;

  edited_at: string | null;
  crossposted_at: string | null;

  user: DevToUser;
};

export type DevToComments = {
  
}

export type DevToArticles = DevToArticle[];
