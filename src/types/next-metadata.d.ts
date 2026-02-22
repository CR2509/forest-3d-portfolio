declare module 'next' {
  export interface Metadata {
    title?: string;
    description?: string;
    [key: string]: unknown;
  }
  export default function Next(): JSX.Element;
}

declare module 'next/dynamic' {
  import { ComponentType } from 'react';
  export default function dynamic<P = object>(
    loader: () => Promise<{ default: ComponentType<P> }>,
    options?: { ssr?: boolean; loading?: () => JSX.Element }
  ): ComponentType<P>;
}

declare module 'next/dist/lib/metadata/types/metadata-interface.js' {
  export type ResolvingMetadata = (parent: unknown) => Promise<unknown>;
  export type ResolvingViewport = (parent: unknown) => Promise<unknown>;
}
