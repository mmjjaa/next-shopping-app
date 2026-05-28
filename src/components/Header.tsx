import Link from "next/link";
import { auth } from "@/lib/auth";
import { SignOutButton } from "./SignOutButton";
import { CartBadge } from "./CartBadge";
import { SearchBar } from "./SearchBar";
import { LayoutGrid, User } from "lucide-react";

export async function Header() {
  const session = await auth();

  return (
    <header className="border-b bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center gap-4">
        {/* 로고 */}
        <Link
          href="/"
          className="text-lg font-extrabold shrink-0 flex items-center gap-1.5"
        >
          <span className="text-green-600">🌿</span>
          <span className="text-green-700 hidden sm:inline">ShopApp2</span>
        </Link>

        {/* 검색창 */}
        <SearchBar />

        {/* 우측 아이콘 영역 */}
        <nav className="flex items-center gap-1 shrink-0">
          {/* 카테고리 */}
          <Link
            href="/products"
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
          >
            <LayoutGrid className="w-5 h-5 text-gray-500" />
            <span className="text-[10px] text-gray-400 hidden sm:block">
              카테고리
            </span>
          </Link>

          {/* 마이쇼핑 / 로그인 */}
          {session ? (
            <Link
              href="/mypage"
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
            >
              <User className="w-5 h-5 text-gray-500" />
              <span className="text-[10px] text-gray-400 hidden sm:block truncate max-w-12">
                {session.user?.name}
              </span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors"
            >
              <User className="w-5 h-5 text-gray-500" />
              <span className="text-[10px] text-gray-400 hidden sm:block">
                로그인
              </span>
            </Link>
          )}

          {/* 장바구니 */}
          <div className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-green-50 transition-colors">
            <CartBadge userId={session?.user?.id} />
            <span className="text-[10px] text-gray-400 hidden sm:block">
              장바구니
            </span>
          </div>

          {/* 관리자 */}
          {session?.user?.role === "admin" && (
            <Link
              href="/admin/products"
              className="ml-1 text-xs font-semibold bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg transition-colors hidden sm:block"
            >
              관리자
            </Link>
          )}

          {/* 로그아웃 */}
          {session && (
            <div className="ml-1">
              <SignOutButton />
            </div>
          )}

          {/* 회원가입 */}
          {!session && (
            <Link
              href="/register"
              className="ml-1 text-xs font-semibold bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg transition-colors hidden sm:block"
            >
              회원가입
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
