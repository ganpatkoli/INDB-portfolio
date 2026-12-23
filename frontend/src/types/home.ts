export interface HeroWord {
  text: string;
  /** Adds the original right padding class. */
  spaced?: boolean;
  /** Highlights the word (digital agency hero). */
  focus?: boolean;
}

export interface DigitalHeroContent {
  words: HeroWord[];
  text: string;
  buttonLabel: string;
  buttonHref: string;
  /** Short highlights listed under the paragraph. Optional. */
  points?: string[];
}

export interface AboutContent {
  title: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
  /** Short highlights listed under the text. Optional. */
  points?: string[];
}
