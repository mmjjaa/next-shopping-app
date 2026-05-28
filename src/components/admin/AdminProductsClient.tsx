"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ProductForm } from "./ProductForm";

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string | null;
  createdAt: Date;
}

interface AdminProductsClientProps {
  products: Product[];
}

export function AdminProductsClient({ products }: AdminProductsClientProps) {
  const [showForm, setShowForm] = useState(false);
  const router = useRouter();

  // 등록 성공 시: 폼 닫기 + 서버 컴포넌트 재실행으로 목록 갱신
  const handleSuccess = () => {
    setShowForm(false);
    router.refresh();
  };

  return (
    <div>
      {/* 페이지 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">📦 상품 관리</h1>
        <button
          onClick={() => setShowForm((prev) => !prev)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            showForm
              ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
              : "bg-gray-900 text-white hover:bg-gray-700"
          }`}
        >
          {showForm ? "✕ 닫기" : "+ 상품 등록"}
        </button>
      </div>

      {/* 상품 등록 폼 (토글) */}
      {showForm && <ProductForm onSuccess={handleSuccess} />}

      {/* 상품 목록 테이블 */}
      {products.length === 0 ? (
        <div className="text-center py-16 text-gray-400 border rounded-xl">
          <p>등록된 상품이 없습니다.</p>
        </div>
      ) : (
        <div className="border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-4 py-3 font-medium">상품명</th>
                <th className="text-left px-4 py-3 font-medium">카테고리</th>
                <th className="text-right px-4 py-3 font-medium">가격</th>
                <th className="text-right px-4 py-3 font-medium">재고</th>
                <th className="text-right px-4 py-3 font-medium">등록일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-800">
                    {product.name}
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {product.category ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-800">
                    {product.price.toLocaleString("ko-KR")}원
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`font-medium ${
                        product.stock === 0 ? "text-red-500" : "text-gray-800"
                      }`}
                    >
                      {product.stock === 0 ? "품절" : `${product.stock}개`}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-400">
                    {new Date(product.createdAt).toLocaleDateString("ko-KR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
