/// <reference types="vite/client" />

declare module "bootstrap5/css";
declare module "bootstrap6/css";

declare module "*?url" {
  const src: string;
  export default src;
}
