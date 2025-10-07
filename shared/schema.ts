import { z } from "zod";

export const prospettoSchema = z.object({
  nomeProf: z.string().min(1, "Nome professore richiesto"),
  classiStandard: z.number().min(0, "Numero non valido"),
  classiPrime: z.number().min(0, "Numero non valido"),
  classiQuinte: z.number().min(0, "Numero non valido"),
});

export type Prospetto = z.infer<typeof prospettoSchema>;

export interface ProspettoResult extends Prospetto {
  oreTotali: number;
  oreStandard: number;
  orePrime: number;
  oreQuinte: number;
}
