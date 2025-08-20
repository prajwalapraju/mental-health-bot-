import { 
  type User, 
  type InsertUser,
  type MoodEntry,
  type InsertMoodEntry,
  type JournalEntry,
  type InsertJournalEntry,
  type BreathingSession,
  type InsertBreathingSession,
  type FavoriteAffirmation,
  type InsertFavoriteAffirmation,
  type Hobby,
  type InsertHobby,
  type HobbyEntry,
  type InsertHobbyEntry,
  type VoiceNote,
  type InsertVoiceNote,
  type AiConversation,
  type InsertAiConversation
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Mood tracking methods
  createMoodEntry(userId: string, entry: InsertMoodEntry): Promise<MoodEntry>;
  getMoodEntries(userId: string, limit?: number): Promise<MoodEntry[]>;
  getMoodEntriesForDateRange(userId: string, startDate: Date, endDate: Date): Promise<MoodEntry[]>;

  // Journal methods
  createJournalEntry(userId: string, entry: InsertJournalEntry): Promise<JournalEntry>;
  getJournalEntries(userId: string, limit?: number): Promise<JournalEntry[]>;
  getJournalEntry(id: string): Promise<JournalEntry | undefined>;
  updateJournalEntry(id: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined>;
  deleteJournalEntry(id: string): Promise<boolean>;

  // Breathing session methods
  createBreathingSession(userId: string, session: InsertBreathingSession): Promise<BreathingSession>;
  getBreathingSessions(userId: string, limit?: number): Promise<BreathingSession[]>;

  // Affirmation methods
  createFavoriteAffirmation(userId: string, affirmation: InsertFavoriteAffirmation): Promise<FavoriteAffirmation>;
  getFavoriteAffirmations(userId: string): Promise<FavoriteAffirmation[]>;
  deleteFavoriteAffirmation(id: string): Promise<boolean>;

  // Hobby methods
  createHobby(userId: string, hobby: InsertHobby): Promise<Hobby>;
  getHobbies(userId: string): Promise<Hobby[]>;
  updateHobby(id: string, hobby: Partial<InsertHobby>): Promise<Hobby | undefined>;
  deleteHobby(id: string): Promise<boolean>;
  
  // Hobby entry methods
  createHobbyEntry(userId: string, entry: InsertHobbyEntry): Promise<HobbyEntry>;
  getHobbyEntries(userId: string, hobbyId?: string): Promise<HobbyEntry[]>;
  deleteHobbyEntry(id: string): Promise<boolean>;

  // Voice note methods
  createVoiceNote(userId: string, note: InsertVoiceNote): Promise<VoiceNote>;
  getVoiceNotes(userId: string, limit?: number): Promise<VoiceNote[]>;
  updateVoiceNote(id: string, note: Partial<InsertVoiceNote>): Promise<VoiceNote | undefined>;
  deleteVoiceNote(id: string): Promise<boolean>;

  // AI conversation methods
  createAiConversation(userId: string, conversation: InsertAiConversation): Promise<AiConversation>;
  getAiConversations(userId: string, limit?: number): Promise<AiConversation[]>;
  updateAiConversation(id: string, conversation: Partial<InsertAiConversation>): Promise<AiConversation | undefined>;
  deleteAiConversation(id: string): Promise<boolean>;

  // Statistics methods
  getUserStats(userId: string): Promise<{
    currentStreak: number;
    totalSessions: number;
    breathingTotal: number;
    journalTotal: number;
    moodTotal: number;
    hobbyTotal: number;
    voiceNoteTotal: number;
    aiConversationTotal: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private moodEntries: Map<string, MoodEntry>;
  private journalEntries: Map<string, JournalEntry>;
  private breathingSessions: Map<string, BreathingSession>;
  private favoriteAffirmations: Map<string, FavoriteAffirmation>;
  private hobbies: Map<string, Hobby>;
  private hobbyEntries: Map<string, HobbyEntry>;
  private voiceNotes: Map<string, VoiceNote>;
  private aiConversations: Map<string, AiConversation>;

  constructor() {
    this.users = new Map();
    this.moodEntries = new Map();
    this.journalEntries = new Map();
    this.breathingSessions = new Map();
    this.favoriteAffirmations = new Map();
    this.hobbies = new Map();
    this.hobbyEntries = new Map();
    this.voiceNotes = new Map();
    this.aiConversations = new Map();

    // Create a default user for the demo
    const defaultUser: User = {
      id: "default-user",
      username: "demo",
      password: "demo",
      name: "Alex"
    };
    this.users.set(defaultUser.id, defaultUser);
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createMoodEntry(userId: string, entry: InsertMoodEntry): Promise<MoodEntry> {
    const id = randomUUID();
    const moodEntry: MoodEntry = {
      ...entry,
      id,
      userId,
      notes: entry.notes || null,
      date: new Date()
    };
    this.moodEntries.set(id, moodEntry);
    return moodEntry;
  }

  async getMoodEntries(userId: string, limit?: number): Promise<MoodEntry[]> {
    const entries = Array.from(this.moodEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return limit ? entries.slice(0, limit) : entries;
  }

  async getMoodEntriesForDateRange(userId: string, startDate: Date, endDate: Date): Promise<MoodEntry[]> {
    return Array.from(this.moodEntries.values())
      .filter(entry => 
        entry.userId === userId &&
        new Date(entry.date) >= startDate &&
        new Date(entry.date) <= endDate
      )
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  async createJournalEntry(userId: string, entry: InsertJournalEntry): Promise<JournalEntry> {
    const id = randomUUID();
    const journalEntry: JournalEntry = {
      ...entry,
      id,
      userId,
      emotions: entry.emotions || null,
      date: new Date()
    };
    this.journalEntries.set(id, journalEntry);
    return journalEntry;
  }

  async getJournalEntries(userId: string, limit?: number): Promise<JournalEntry[]> {
    const entries = Array.from(this.journalEntries.values())
      .filter(entry => entry.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return limit ? entries.slice(0, limit) : entries;
  }

  async getJournalEntry(id: string): Promise<JournalEntry | undefined> {
    return this.journalEntries.get(id);
  }

  async updateJournalEntry(id: string, entry: Partial<InsertJournalEntry>): Promise<JournalEntry | undefined> {
    const existing = this.journalEntries.get(id);
    if (!existing) return undefined;

    const updated: JournalEntry = { ...existing, ...entry };
    this.journalEntries.set(id, updated);
    return updated;
  }

  async deleteJournalEntry(id: string): Promise<boolean> {
    return this.journalEntries.delete(id);
  }

  async createBreathingSession(userId: string, session: InsertBreathingSession): Promise<BreathingSession> {
    const id = randomUUID();
    const breathingSession: BreathingSession = {
      ...session,
      id,
      userId,
      completed: session.completed || false,
      date: new Date()
    };
    this.breathingSessions.set(id, breathingSession);
    return breathingSession;
  }

  async getBreathingSessions(userId: string, limit?: number): Promise<BreathingSession[]> {
    const sessions = Array.from(this.breathingSessions.values())
      .filter(session => session.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    return limit ? sessions.slice(0, limit) : sessions;
  }

  async createFavoriteAffirmation(userId: string, affirmation: InsertFavoriteAffirmation): Promise<FavoriteAffirmation> {
    const id = randomUUID();
    const favorite: FavoriteAffirmation = {
      ...affirmation,
      id,
      userId,
      date: new Date()
    };
    this.favoriteAffirmations.set(id, favorite);
    return favorite;
  }

  async getFavoriteAffirmations(userId: string): Promise<FavoriteAffirmation[]> {
    return Array.from(this.favoriteAffirmations.values())
      .filter(fav => fav.userId === userId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }

  async deleteFavoriteAffirmation(id: string): Promise<boolean> {
    return this.favoriteAffirmations.delete(id);
  }

  async getUserStats(userId: string): Promise<{
    currentStreak: number;
    totalSessions: number;
    breathingTotal: number;
    journalTotal: number;
    moodTotal: number;
  }> {
    const moodEntries = await this.getMoodEntries(userId);
    const journalEntries = await this.getJournalEntries(userId);
    const breathingSessions = await this.getBreathingSessions(userId);

    // Calculate current streak (days with any activity)
    const today = new Date();
    let currentStreak = 0;
    let checkDate = new Date(today);
    
    while (true) {
      const dayStart = new Date(checkDate);
      dayStart.setHours(0, 0, 0, 0);
      const dayEnd = new Date(checkDate);
      dayEnd.setHours(23, 59, 59, 999);

      const hasActivity = moodEntries.some(entry => {
        const entryDate = new Date(entry.date);
        return entryDate >= dayStart && entryDate <= dayEnd;
      }) || journalEntries.some(entry => {
        const entryDate = new Date(entry.date);
        return entryDate >= dayStart && entryDate <= dayEnd;
      }) || breathingSessions.some(session => {
        const sessionDate = new Date(session.date);
        return sessionDate >= dayStart && sessionDate <= dayEnd;
      });

      if (hasActivity) {
        currentStreak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }

    return {
      currentStreak,
      totalSessions: breathingSessions.length + journalEntries.length + moodEntries.length,
      breathingTotal: breathingSessions.length,
      journalTotal: journalEntries.length,
      moodTotal: moodEntries.length
    };
  }
}

export const storage = new MemStorage();
