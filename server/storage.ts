import { prospetti, type Prospetto, type InsertProspetto } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  getAllProspetti(): Promise<Prospetto[]>;
  createProspetto(prospetto: InsertProspetto): Promise<Prospetto>;
}

export class DatabaseStorage implements IStorage {
  async getAllProspetti(): Promise<Prospetto[]> {
    return await db.select().from(prospetti);
  }

  async createProspetto(prospetto: InsertProspetto): Promise<Prospetto> {
    const [newProspetto] = await db
      .insert(prospetti)
      .values(prospetto)
      .returning();
    return newProspetto;
  }
}

export const storage = new DatabaseStorage();
