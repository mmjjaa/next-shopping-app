import Link from "next/link";
import { prisma } from "@/lib/db";
import { ProductGrid } from "@/components/products/ProductGrid";
import { HeroBanner } from "@/components/home/HeroBanner";
import { CategoryShortcuts } from "@/components/home/CategoryShortcuts";

interface HomePageProps {
  searchParams: Promise<{ category?: string; search?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const { category, search } = await searchParams;

  // 배너용 상품: 이미지가 있는 상품 우선, 최신 4개
  const bannerProducts = await prisma.product.findMany({
    select: { id: true, name: true, price: true, imageUrl: true, category: true },
    orderBy: [
      { imageUrl: "asc" }, // imageUrl null인 것 뒤로
      { createdAt: "desc" },
    ],
    take: 5,
  });

  // 목록용 상품
  const products = await prisma.product.findMany({
    where: {
      ...(category ? { category } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { description: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  const categories = await prisma.product.findMany({
    select: { category: true },
    distinct: ["category"],
    where: { category: { not: null } },
  });

  const categoryList = categories
    .map((p) => p.category)
    .filter(Boolean) as string[];

  return (
    <div className="flex flex-col gap-8">
      {/* 히어로 배너 (실제 상품 연결) */}
      <HeroBanner products={bannerProducts} />

      {/* 카테고리 칩 */}
      <CategoryShortcuts categories={categoryList} activeCategory={category} />

      {/* 상품 섹션 */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900">
            {search ? (
              <>
                <span className="text-green-600">&ldquo;{search}&rdquo;</span> 검색 결과
                <span className="ml-2 text-sm font-normal text-gray-400">
                  {products.length}개
                </span>
              </>
            ) : category ? (
              <>
                {category}
                <span className="ml-2 text-sm font-normal text-gray-400">
                  {products.length}개
                </span>
              </>
            ) : (
              <>
                🔥 인기 상품
                <span className="ml-2 text-sm font-normal text-gray-400">
                  전체 {products.length}개
                </span>
              </>
            )}
          </h2>

          {(category || search) && (
            <Link
              href="/"
              className="text-xs text-gray-400 hover:text-gray-600 border border-gray-200 px-3 py-1.5 rounded-full hover:border-gray-400 transition-colors"
            >
              ✕ 필터 초기화
            </Link>
          )}
        </div>

        <ProductGrid products={products} />
      </section>
    </div>
  );
}
