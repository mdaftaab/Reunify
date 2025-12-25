
export interface ImageState {
  file: File | null;
  preview: string | null;
  base64: string | null;
}

export interface GenerationResult {
  imageUrl: string;
  success: boolean;
  error?: string;
}
