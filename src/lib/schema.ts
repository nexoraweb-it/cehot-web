import { z } from "zod";

// Zorunlu: Ad Soyad, Telefon, Yaş, Deneyim Seviyesi. Opsiyonel: E-posta, Not.
const phone = z
  .string({ required_error: "Telefon numarası zorunludur", invalid_type_error: "Telefon numarası zorunludur" })
  .trim()
  .min(1, "Telefon numarası zorunludur")
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => /^(\+?90|0)?5\d{9}$/.test(v), "Geçerli bir cep telefonu girin (05XX XXX XX XX)")
  .transform((v) => "0" + v.slice(-10));

export const applicationSchema = z.object({
  fullName: z
    .string({ required_error: "Ad Soyad zorunludur", invalid_type_error: "Ad Soyad zorunludur" })
    .trim()
    .min(1, "Ad Soyad zorunludur")
    .max(80, "Ad Soyad en fazla 80 karakter olabilir")
    .refine((v) => v.split(/\s+/).length >= 2 && v.length >= 5, "Ad ve soyadınızı birlikte girin"),
  phone,
  age: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : Number(v)),
    z
      .number({ required_error: "Yaş zorunludur", invalid_type_error: "Geçerli bir yaş girin" })
      .int("Geçerli bir yaş girin")
      .min(5, "Yaş en az 5 olmalı")
      .max(90, "Geçerli bir yaş girin"),
  ),
  experience: z.enum(["yok", "baslangic", "ileri"], {
    errorMap: () => ({ message: "Deneyim seviyesi zorunludur, lütfen seçin" }),
  }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(120, "E-posta çok uzun")
    .optional()
    .default("")
    .refine((v) => v === "" || z.string().email().safeParse(v).success, "Geçerli bir e-posta girin veya boş bırakın"),
  note: z.string().trim().max(500, "En fazla 500 karakter").optional().default(""),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
