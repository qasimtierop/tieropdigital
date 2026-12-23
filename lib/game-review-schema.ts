import { z } from "zod";
/** What a player sends from "Rate our games". The game itself is checked against our list on the server. */
export const gameReviewSchema = z.object({
  id: z.string().uuid(),
  game: z.string().min(1, "Choose the game you played.").max(80),
  rating: z.number().int().min(1, "Tap a star to rate the game.").max(5),
  message: z.string().trim().min(3, "Write a few words about the game.").max(1500, "Please keep it under 1500 characters.").regex(/^[^\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]*$/u),
  name: z.string().trim().max(60).regex(/^[^\u0000-\u001f\u007f]*$/u),
  website: z.string().max(0),
}).strict();
export type GameReviewInput = z.infer<typeof gameReviewSchema>;
