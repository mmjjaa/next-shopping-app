import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "상품명을 입력해주세요"),
  description: z.string().optional(),
  price: z
    .number({ message: "가격을 입력해주세요" })
    .min(1, "가격은 1원 이상이어야 합니다"),
  stock: z
    .number({ message: "재고를 입력해주세요" })
    .int("재고는 정수로 입력해주세요")
    .min(0, "재고는 0 이상이어야 합니다"),
  category: z.string().optional(),
  imageUrl: z.string().optional(),
});

export type ProductInput = z.infer<typeof productSchema>;
