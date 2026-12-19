import { handleMirraApi } from "@/lib/mirra/engine.server";

// MIRRA store + licence API: /api/mirra/<route>. All logic lives in engine.server.ts.
const handle = async (request: Request, { params }: { params: Promise<{ path?: string[] }> }) =>
  handleMirraApi(request, (await params).path?.join("/") ?? "");

export { handle as GET, handle as POST };
