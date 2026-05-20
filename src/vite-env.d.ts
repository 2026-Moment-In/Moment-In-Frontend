/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_WS_URL: string;
  readonly VITE_SOCKET_URL: string;
  readonly VITE_DEMO_USER_ID: string;
  readonly VITE_FRONT_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  daum: {
    Postcode: new (options: {
      oncomplete: (result: { address: string; roadAddress: string; jibunAddress: string }) => void;
    }) => { open: () => void };
  };
}
