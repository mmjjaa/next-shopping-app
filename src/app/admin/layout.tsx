import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// 미들웨어 이후 서버에서 한 번 더 admin role 검증 (이중 보호)
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user || session.user.role !== "admin") {
    redirect("/");
  }

  return (
    <div>
      {/* 관리자 전용 상단 배지 */}
      <div className="mb-6 pb-4 border-b flex items-center gap-2">
        <span className="text-xs bg-gray-900 text-white px-2 py-1 rounded font-bold tracking-wide">
          ADMIN
        </span>
        <span className="text-sm text-gray-500">관리자 페이지</span>
      </div>
      {children}
    </div>
  );
}
