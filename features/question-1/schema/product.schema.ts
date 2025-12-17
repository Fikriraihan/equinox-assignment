import z from "zod";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const ProductSchema = (tValidation: (key: any) => string) =>
  z.object({
    title: z.string().min(3, { message: tValidation("title_min") }),
    price: z
      .union([z.string(), z.number()])
      .transform((val) => Number(val))
      .pipe(z.number().min(0.01, { message: tValidation("price_min") })),
    description: z
      .string()
      .min(10, { message: tValidation("description_min") }),
    category: z.string().min(1, { message: tValidation("category_required") }),
    image: z.string().url({ message: tValidation("image_url") }),
  });

export type ProductType = z.infer<ReturnType<typeof ProductSchema>>;
export type ProductFormValues = z.input<ReturnType<typeof ProductSchema>>;
