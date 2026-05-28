import Image from "next/image";
import Link from "next/link";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category: string | null;
  imageUrl: string | null;
}

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const discountRate = (product.name.length % 30) + 10;
  const originalPrice = Math.floor(product.price / (1 - discountRate / 100));
  const isFreeShipping = product.price >= 30000;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="flex flex-col gap-3">

        {/* 이미지 영역 */}
        <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              priority={priority}
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-300 text-3xl">
              🛍️
            </div>
          )}

          {/* 품절 오버레이 */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
              <span className="text-xs font-bold text-gray-500 tracking-widest uppercase">
                Sold Out
              </span>
            </div>
          )}
        </div>

        {/* 텍스트 정보 영역 */}
        <div className="flex flex-col gap-1.5 px-0.5">
          {/* 카테고리 */}
          {product.category && (
            <span className="text-[11px] text-green-600 font-medium">
              {product.category}
            </span>
          )}

          {/* 상품명 */}
          <h3 className="text-sm text-gray-800 font-medium line-clamp-2 leading-snug group-hover:text-green-700 transition-colors">
            {product.name}
          </h3>

          {/* 가격 영역 */}
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-base font-bold text-green-600">
              {discountRate}%
            </span>
            <span className="text-base font-bold text-gray-900">
              {product.price.toLocaleString("ko-KR")}원
            </span>
          </div>

          {/* 원가 */}
          <span className="text-xs text-gray-400 line-through">
            {originalPrice.toLocaleString("ko-KR")}원
          </span>

          {/* 배송 + 빠른배송 뱃지 */}
          <div className="flex items-center gap-1.5 mt-0.5">
            {isFreeShipping ? (
              <>
                <span className="text-[10px] bg-green-50 text-green-600 border border-green-200 px-1.5 py-0.5 rounded font-semibold">
                  무료배송
                </span>
                <span className="text-[10px] text-gray-400">내일 도착</span>
              </>
            ) : (
              <span className="text-[11px] text-gray-400">배송비 3,000원</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
