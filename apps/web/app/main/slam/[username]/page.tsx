import { SlamPage } from "@/components/slam/SlamPage";

interface Props {
  params: { username: string };
}

export default function UserSlamPage({ params }: Props) {
  return <SlamPage username={params.username} />;
}
