import type { NextAuthConfig } from "next-auth";

/**
 * [auth.config.ts] Edge Runtime(미들웨어)과 Node.js 서버 양쪽에서 공유하는 "가벼운" 인증 공통 설정.
 * DB 접근이 없어 어디서든 실행 가능 → middleware.ts가 이 파일만 import해서 라우트를 보호한다.
 *
 * ⚠️ jwt + session 콜백을 여기에 정의해야 하는 이유:
 * 미들웨어는 auth.ts가 아닌 이 파일로만 만든 별도의 NextAuth 인스턴스를 사용한다.
 * 이 인스턴스에 콜백이 없으면 JWT 토큰의 role 값이 세션에 전달되지 않아
 * authorized 콜백에서 role을 읽지 못하고 항상 /로 리다이렉트된다.
 */
const protectedRoutes = ["/mypage"];
const adminRoutes = ["/admin"];

export const authConfig: NextAuthConfig = {
  pages: { signIn: "/login" },
  callbacks: {
    // ① 초기 로그인 시 role을 JWT 토큰에 저장 (DB 접근 없이 Edge에서 실행 가능)
    jwt({ token, user }) {
      if (user) token.role = (user as any).role;
      return token;
    },
    // ② JWT 토큰의 role을 세션 사용자 객체에 전달 → authorized 콜백이 읽을 수 있게 됨
    session({ session, token }) {
      if (session.user && token.role) {
        (session.user as any).role = token.role;
      }
      return session;
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const userRole = (auth?.user as any)?.role;
      const pathname = nextUrl.pathname;

      // 1. 관리자 경로 접근 시도
      const isAdminRoute = adminRoutes.some((route) =>
        pathname.startsWith(route),
      );
      if (isAdminRoute) {
        if (!isLoggedIn) return false;
        if (userRole !== "admin")
          return Response.redirect(new URL("/", nextUrl));
        return true;
      }

      // 2. 일반 보호 경로 접근 시도
      const isProtectedRoute = protectedRoutes.some((route) =>
        pathname.startsWith(route),
      );
      if (isProtectedRoute && !isLoggedIn) return false;

      // 3. 그 외 경로는 통과
      return true;
    },
  },
  providers: [],
};
