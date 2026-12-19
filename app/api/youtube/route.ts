import { getChannel } from "../../utils/youtube";

export const revalidate = 3600;

export async function GET() {
  return Response.json(await getChannel());
}
