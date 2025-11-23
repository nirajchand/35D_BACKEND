import z from 'zod';

export const BookkSchema = z.object({
    id: z.string().min(1,{message: "Is is required"}),
    title: z.string().min(1, { message: "Title is required"}),
    date: z.string().optional(),
})

export type Book = z.infer<typeof BookkSchema>;