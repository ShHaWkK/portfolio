/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DEFAULT_LANGUAGE: string;
  readonly VITE_PROFILE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}