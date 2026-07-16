"use client";

import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  //   const router = useRouter();
  //   const user = useAppSelector((state) => state.auth.user);

  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-50/50">
      <Loader2 className="h-8 w-8 animate-spin text-brand" />
    </div>
  );
}
