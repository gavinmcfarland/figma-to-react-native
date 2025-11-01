declare module "load-source-map" {
  export type SourcesPathNormalizer = (...args: unknown[]) => unknown;

  export type LoadSourceMapCallback = (
    error: Error | null,
    consumer?: unknown
  ) => void;

  export default function loadSourceMap(
    filename: string,
    callback: LoadSourceMapCallback
  ): void;
}
