import { z } from "zod";

export const wordQuerySchema = z.object({
  category: z
    .string()
    .trim()
    .min(1, "Kategori tidak boleh kosong.")
    .max(60, "Kategori terlalu panjang.")
    .optional(),
  q: z
    .string()
    .trim()
    .min(1, "Kata kunci tidak boleh kosong.")
    .max(60, "Kata kunci terlalu panjang.")
    .optional(),
  tour: z.enum(["1", "true"]).optional(),
});

export type WordQuery = {
  category?: string;
  q?: string;
  tour: boolean;
};

function firstValue(values: string[]): string | undefined {
  const value = values[0]?.trim();
  return value && value.length > 0 ? value : undefined;
}

export function parseWordQuery(params: URLSearchParams): WordQuery {
  const parsed = wordQuerySchema.parse({
    category: firstValue(params.getAll("category")),
    q: firstValue(params.getAll("q")),
    tour: firstValue(params.getAll("tour")),
  });

  return {
    category: parsed.category,
    q: parsed.q,
    tour: parsed.tour !== undefined,
  };
}
