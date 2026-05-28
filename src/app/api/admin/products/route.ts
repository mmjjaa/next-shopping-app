import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { productSchema } from "@/schemas/product.schema";

export async function POST(request: Request) {
  // ① 세션 확인
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json(
      { error: "로그인이 필요합니다" },
      { status: 401 },
    );
  }

  // ② admin 권한 확인
  if (session.user.role !== "admin") {
    return NextResponse.json(
      { error: "관리자 권한이 필요합니다" },
      { status: 403 },
    );
  }

  // ③ 요청 바디 파싱 & 유효성 검사
  const body = await request.json();
  const parsed = productSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "입력값이 올바르지 않습니다", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const { name, description, price, stock, category, imageUrl } = parsed.data;

  // ④ DB에 상품 저장
  const product = await prisma.product.create({
    data: {
      name,
      description: description || null,
      price,
      stock,
      category: category || null,
      imageUrl: imageUrl || null,
    },
  });

  return NextResponse.json(product, { status: 201 });
}
