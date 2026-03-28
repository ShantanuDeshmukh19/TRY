import { pgTable, serial, text, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const sosEventsTable = pgTable("sos_events", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  lat: real("lat").notNull(),
  lon: real("lon").notNull(),
  disasterType: text("disaster_type").notNull(),
  status: text("status").notNull().default("active"),
  description: text("description"),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export const insertSOSEventSchema = createInsertSchema(sosEventsTable).omit({ id: true, timestamp: true });
export type InsertSOSEvent = z.infer<typeof insertSOSEventSchema>;
export type SOSEvent = typeof sosEventsTable.$inferSelect;
