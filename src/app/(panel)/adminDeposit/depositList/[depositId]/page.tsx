import { EditDeposit } from "@/features/adminDeposit/editDeposit";

const page = async ({ params }: { params: Promise<{ depositId: string }> }) => {
  const depositId = (await params).depositId;
  return <EditDeposit depositId={depositId} />;
};

export default page;
