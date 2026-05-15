export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly description: string;
  readonly image: string;
  readonly tags: readonly string[];
  readonly year: string;
  readonly link?: string;
}

export interface Skill {
  readonly name: string;
  readonly level: number;
  readonly category: string;
}

export interface SocialLink {
  readonly name: string;
  readonly url: string;
  readonly icon: string;
}
