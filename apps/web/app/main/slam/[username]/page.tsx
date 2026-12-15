import { SlamPage } from "@/components/slam/SlamPage";

interface PageProps {
  params: Promise<{ username: string }>;
}

export default async function Page({ params }: PageProps) {
  const { username } = await params;
  return <SlamPage username={username} />;
}