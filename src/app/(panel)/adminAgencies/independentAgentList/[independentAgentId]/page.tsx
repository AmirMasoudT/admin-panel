import { IndependentInsertAgent } from "@/features/adminAgencies/independentInsertAgent";

const page = async ({
  params,
}: {
  params: Promise<{ independentAgentId: string }>;
}) => {
  const independentAgentId = (await params).independentAgentId;
  return <IndependentInsertAgent independentAgentId={independentAgentId} />;
};

export default page;
