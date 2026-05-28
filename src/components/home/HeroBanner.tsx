"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface BannerProduct {
  id: string;
  name: string;
  price: number;
  imageUrl: string | null;
  category: string | null;
}

interface HeroBannerProps {
  products: BannerProduct[];
}

const BADGE_CONFIGS = [
  { label: "오늘의 특가", bg: "bg-red-500" },
  { label: "신상품", bg: "bg-blue-500" },
  { label: "무료배송", bg: "bg-green-600" },
  { label: "인기상품", bg: "bg-purple-500" },
  { label: "추천", bg: "bg-orange-500" },
  { label: "BEST", bg: "bg-rose-500" },
];

const FALLBACK_GRADIENTS = [
  "from-blue-400 to-blue-600",
  "from-pink-400 to-rose-500",
  "from-emerald-400 to-green-600",
  "from-purple-400 to-indigo-600",
  "from-orange-400 to-amber-500",
  "from-teal-400 to-cyan-600",
];

// 한 화면에 보이는 카드 수
const VISIBLE = 3;
// 카드 너비 (px) — w-72 = 288px
const CARD_W = 288;
// 카드 간격 (px) — gap-4 = 16px
const GAP = 16;
const STEP = CARD_W + GAP;

export function HeroBanner({ products }: HeroBannerProps) {
  const [offset, setOffset] = useState(0);
  const [paused, setPaused] = useState(false);

  const maxOffset = Math.max(0, products.length - VISIBLE);

  useEffect(() => {
    if (paused || products.length <= VISIBLE) return;
    const timer = setInterval(() => {
      setOffset((prev) => (prev >= maxOffset ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [paused, products.length, maxOffset]);

  const prev = () => setOffset((o) => (o <= 0 ? maxOffset : o - 1));
  const next = () => setOffset((o) => (o >= maxOffset ? 0 : o + 1));

  if (products.length === 0) return null;

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* 카드 트랙 */}
      <div className="overflow-hidden">
        <div
          className="flex gap-4 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${offset * STEP}px)` }}
        >
          {products.map((product, i) => {
            const badge = BADGE_CONFIGS[i % BADGE_CONFIGS.length];
            const gradient = FALLBACK_GRADIENTS[i % FALLBACK_GRADIENTS.length];

            return (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="relative flex-none w-64 h-72 rounded-2xl overflow-hidden group cursor-pointer"
              >
                {/* 상품 이미지 */}
                {product.imageUrl ? (
                  <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="256px"
                  />
                ) : (
                  <div
                    className={`w-full h-full bg-linear-to-br ${gradient} flex items-center justify-center`}
                  >
                    <span className="text-6xl">🛍️</span>
                  </div>
                )}

                {/* 하단 다크 그라디언트 오버레이 */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

                {/* 상단 뱃지 */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`${badge.bg} text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full`}
                  >
                    {badge.label}
                  </span>
                </div>

                {/* 하단 상품 정보 */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-sm font-bold line-clamp-2 leading-snug">
                    {product.name}
                  </p>
                  {product.category && (
                    <p className="text-white/60 text-[11px] mt-0.5">
                      {product.category}
                    </p>
                  )}
                  <p className="text-green-300 text-base font-extrabold mt-1">
                    {product.price.toLocaleString("ko-KR")}원
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* 이전 버튼 */}
      {products.length > VISIBLE && (
        <button
          onClick={prev}
          className="absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md text-gray-700 text-xl flex items-center justify-center hover:bg-gray-50 transition-all z-10 border border-gray-100"
          aria-label="이전"
        >
          ‹
        </button>
      )}

      {/* 다음 버튼 */}
      {products.length > VISIBLE && (
        <button
          onClick={next}
          className="absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow-md text-gray-700 text-xl flex items-center justify-center hover:bg-gray-50 transition-all z-10 border border-gray-100"
          aria-label="다음"
        >
          ›
        </button>
      )}

      {/* 인디케이터 + 카운터 */}
      {products.length > VISIBLE && (
        <div className="flex items-center justify-center gap-3 mt-4">
          <div className="flex gap-1.5">
            {Array.from({ length: maxOffset + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setOffset(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === offset ? "w-6 bg-green-600" : "w-2 bg-gray-300"
                }`}
                aria-label={`슬라이드 ${i + 1}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400 font-mono">
            {offset + 1} / {maxOffset + 1}
          </span>
        </div>
      )}
    </div>
  );
}
