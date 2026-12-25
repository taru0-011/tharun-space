export type Photograph = {
  image: string;
  caption: string;
  description: string;
  alt?: string;
  date?: string;
  location?: string;
  ratio?: 'portrait' | 'landscape' | 'square' | 'wide';
};

// Add your own image to public/images/photography/ and write its details here.
export const photographs: Photograph[] = [];
