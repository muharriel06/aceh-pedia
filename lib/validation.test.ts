import { describe, expect, it } from "vitest";
import { ZodError } from "zod";
import { parseWordQuery } from "./validation";

describe("parseWordQuery", () => {
  it("mengembalikan query kosong", () => {
    expect(parseWordQuery(new URLSearchParams())).toEqual({
      category: undefined,
      q: undefined,
      tour: false,
    });
  });

  it("membaca kategori, pencarian, dan tour", () => {
    expect(
      parseWordQuery(new URLSearchParams("category=Hewan&q=ayam&tour=1")),
    ).toEqual({ category: "Hewan", q: "ayam", tour: true });
  });

  it("menerima tour=true", () => {
    expect(parseWordQuery(new URLSearchParams("tour=true")).tour).toBe(true);
  });

  it("mengabaikan nilai kosong", () => {
    expect(parseWordQuery(new URLSearchParams("q=%20%20&category="))).toEqual({
      category: undefined,
      q: undefined,
      tour: false,
    });
  });

  it("menolak nilai tour yang tidak valid", () => {
    expect(() => parseWordQuery(new URLSearchParams("tour=no"))).toThrow(
      ZodError,
    );
  });

  it("menolak kata kunci lebih dari 60 karakter", () => {
    const longQuery = new URLSearchParams({ q: "a".repeat(61) });
    expect(() => parseWordQuery(longQuery)).toThrow(ZodError);
  });
});
