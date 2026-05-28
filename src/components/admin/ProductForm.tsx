"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, type ProductInput } from "@/schemas/product.schema";

interface ProductFormProps {
  onSuccess: () => void;
}

export function ProductForm({ onSuccess }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
  });

  const onSubmit = async (data: ProductInput) => {
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      alert("상품 등록에 실패했습니다. 다시 시도해주세요.");
      return;
    }

    reset();
    onSuccess();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-gray-50 border rounded-xl p-6 mb-8 space-y-4"
    >
      <h2 className="text-lg font-semibold text-gray-800 mb-2">상품 등록</h2>

      {/* 상품명 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          상품명 <span className="text-red-500">*</span>
        </label>
        <input
          {...register("name")}
          placeholder="예) 클래식 화이트 티셔츠"
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
        {errors.name && (
          <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>
        )}
      </div>

      {/* 설명 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          설명
        </label>
        <input
          {...register("description")}
          placeholder="상품 설명을 입력하세요"
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
      </div>

      {/* 가격 / 재고 — 2열 배치 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            가격 (원) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            {...register("price", { valueAsNumber: true })}
            placeholder="예) 29000"
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
          {errors.price && (
            <p className="text-red-500 text-xs mt-1">{errors.price.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            재고 <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            {...register("stock", { valueAsNumber: true })}
            placeholder="예) 100"
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
          {errors.stock && (
            <p className="text-red-500 text-xs mt-1">{errors.stock.message}</p>
          )}
        </div>
      </div>

      {/* 카테고리 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          카테고리
        </label>
        <input
          {...register("category")}
          placeholder="예) 상의, 하의, 신발"
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
      </div>

      {/* 이미지 URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          이미지 URL
        </label>
        <input
          {...register("imageUrl")}
          placeholder="예) https://picsum.photos/400/400"
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
        />
      </div>

      {/* 등록 버튼 */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gray-900 text-white py-2.5 rounded-lg text-sm font-medium
                     hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "등록 중..." : "등록하기"}
        </button>
      </div>
    </form>
  );
}
