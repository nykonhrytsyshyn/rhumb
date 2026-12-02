/** A block drawn once at build time, ready to be placed inline. */
export interface BlockPreview {
  readonly width: number;
  readonly height: number;
  readonly svg: string;
}
