/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly VITE_API_BASE?: string;
  // dodaj tutaj inne VITE_ zmienne jeśli chcesz
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}