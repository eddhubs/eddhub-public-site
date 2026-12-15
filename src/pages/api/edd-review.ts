import { env } from "cloudflare:workers";
import { chatService } from "../../lib/chat-service";

export const prerender = false;
export const POST = ({ request }: { request: Request }) => chatService(request, env, true);
