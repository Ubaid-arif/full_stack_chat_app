import { z } from "zod";

export const messageSchema = z.object({
  content: z
    .string()
    .min(10, { message: "content must ma at leat of 10 Character" })
    .max(300, { message: "content must ma no longer than 300  Character" }),
});
