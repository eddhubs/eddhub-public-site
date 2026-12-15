declare module "cloudflare:workers" {
  export const env: import("./lib/chat-service").ChatBindings;
}
