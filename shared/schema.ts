import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
});

export const moodEntries = pgTable("mood_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  mood: integer("mood").notNull(), // 1-5 scale
  notes: text("notes"),
  date: timestamp("date").notNull().defaultNow(),
});

export const journalEntries = pgTable("journal_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  content: text("content").notNull(),
  emotions: text("emotions").array(), // Array of emotion tags
  date: timestamp("date").notNull().defaultNow(),
});

export const breathingSessions = pgTable("breathing_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  duration: integer("duration").notNull(), // in minutes
  completed: boolean("completed").notNull().default(false),
  date: timestamp("date").notNull().defaultNow(),
});

export const favoriteAffirmations = pgTable("favorite_affirmations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  affirmation: text("affirmation").notNull(),
  date: timestamp("date").notNull().defaultNow(),
});

export const hobbies = pgTable("hobbies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  name: text("name").notNull(),
  category: text("category").notNull(), // e.g., "creative", "physical", "intellectual", "social"
  frequency: text("frequency").notNull(), // e.g., "daily", "weekly", "monthly", "occasional"
  enjoymentLevel: integer("enjoyment_level").notNull(), // 1-5 scale
  lastPracticed: timestamp("last_practiced"),
  isActive: boolean("is_active").notNull().default(true),
  date: timestamp("date").notNull().defaultNow(),
});

export const hobbyEntries = pgTable("hobby_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  hobbyId: varchar("hobby_id").notNull(),
  duration: integer("duration"), // in minutes
  notes: text("notes"),
  enjoymentLevel: integer("enjoyment_level").notNull(), // 1-5 scale for this session
  date: timestamp("date").notNull().defaultNow(),
});

export const voiceNotes = pgTable("voice_notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  title: text("title"),
  transcription: text("transcription"),
  duration: integer("duration"), // in seconds
  audioUrl: text("audio_url"), // Base64 or blob URL for stored audio
  emotions: text("emotions").array(), // Array of detected emotions
  aiSummary: text("ai_summary"), // AI-generated summary
  aiInsights: text("ai_insights"), // AI-generated insights
  isProcessed: boolean("is_processed").notNull().default(false),
  date: timestamp("date").notNull().defaultNow(),
});

export const aiConversations = pgTable("ai_conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  title: text("title"),
  messages: jsonb("messages").notNull(), // Array of {role: 'user'|'assistant', content: string, timestamp: string}
  type: text("type").notNull(), // 'wellness_check', 'mood_support', 'anxiety_help', 'general'
  isActive: boolean("is_active").notNull().default(true),
  lastMessageAt: timestamp("last_message_at").notNull().defaultNow(),
  date: timestamp("date").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  name: true,
});

export const insertMoodEntrySchema = createInsertSchema(moodEntries).pick({
  mood: true,
  notes: true,
});

export const insertJournalEntrySchema = createInsertSchema(journalEntries).pick({
  content: true,
  emotions: true,
});

export const insertBreathingSessionSchema = createInsertSchema(breathingSessions).pick({
  duration: true,
  completed: true,
});

export const insertFavoriteAffirmationSchema = createInsertSchema(favoriteAffirmations).pick({
  affirmation: true,
});

export const insertHobbySchema = createInsertSchema(hobbies).pick({
  name: true,
  category: true,
  frequency: true,
  enjoymentLevel: true,
  lastPracticed: true,
  isActive: true,
});

export const insertHobbyEntrySchema = createInsertSchema(hobbyEntries).pick({
  hobbyId: true,
  duration: true,
  notes: true,
  enjoymentLevel: true,
});

export const insertVoiceNoteSchema = createInsertSchema(voiceNotes).pick({
  title: true,
  transcription: true,
  duration: true,
  audioUrl: true,
  emotions: true,
  aiSummary: true,
  aiInsights: true,
  isProcessed: true,
});

export const insertAiConversationSchema = createInsertSchema(aiConversations).pick({
  title: true,
  messages: true,
  type: true,
  isActive: true,
  lastMessageAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertMoodEntry = z.infer<typeof insertMoodEntrySchema>;
export type MoodEntry = typeof moodEntries.$inferSelect;
export type InsertJournalEntry = z.infer<typeof insertJournalEntrySchema>;
export type JournalEntry = typeof journalEntries.$inferSelect;
export type InsertBreathingSession = z.infer<typeof insertBreathingSessionSchema>;
export type BreathingSession = typeof breathingSessions.$inferSelect;
export type InsertFavoriteAffirmation = z.infer<typeof insertFavoriteAffirmationSchema>;
export type FavoriteAffirmation = typeof favoriteAffirmations.$inferSelect;
export type InsertHobby = z.infer<typeof insertHobbySchema>;
export type Hobby = typeof hobbies.$inferSelect;
export type InsertHobbyEntry = z.infer<typeof insertHobbyEntrySchema>;
export type HobbyEntry = typeof hobbyEntries.$inferSelect;
export type InsertVoiceNote = z.infer<typeof insertVoiceNoteSchema>;
export type VoiceNote = typeof voiceNotes.$inferSelect;
export type InsertAiConversation = z.infer<typeof insertAiConversationSchema>;
export type AiConversation = typeof aiConversations.$inferSelect;
