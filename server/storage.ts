import {
  users,
  blogPosts,
  analytics,
  transactions,
  waitlist,
  type User,
  type UpsertUser,
  type BlogPost,
  type InsertBlogPost,
  type Analytics,
  type InsertAnalytics,
  type Transaction,
  type InsertTransaction,
  type Waitlist,
  type InsertWaitlist,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, count, sum } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, customerId: string, subscriptionId: string): Promise<User>;
  updateUserSubscription(userId: string, status: string, plan: string): Promise<User>;
  
  // Blog operations
  getAllBlogPosts(published?: boolean): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost>;
  deleteBlogPost(id: string): Promise<void>;
  
  // Analytics operations
  createAnalytics(analytics: InsertAnalytics): Promise<Analytics>;
  getUserAnalytics(userId: string): Promise<Analytics[]>;
  getGlobalAnalytics(): Promise<{ totalUsers: number; totalRevenue: number; totalTransactions: number }>;
  
  // Transaction operations
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getUserTransactions(userId: string): Promise<Transaction[]>;
  
  // Waitlist operations
  addToWaitlist(waitlist: InsertWaitlist): Promise<Waitlist>;
  getWaitlist(): Promise<Waitlist[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserStripeInfo(userId: string, customerId: string, subscriptionId: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        stripeCustomerId: customerId,
        stripeSubscriptionId: subscriptionId,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async updateUserSubscription(userId: string, status: string, plan: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        subscriptionStatus: status,
        subscriptionPlan: plan,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Blog operations
  async getAllBlogPosts(published = true): Promise<BlogPost[]> {
    const posts = await db
      .select()
      .from(blogPosts)
      .where(published ? eq(blogPosts.published, true) : undefined)
      .orderBy(desc(blogPosts.createdAt));
    return posts;
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post;
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return post;
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const [newPost] = await db.insert(blogPosts).values(post).returning();
    return newPost;
  }

  async updateBlogPost(id: string, post: Partial<InsertBlogPost>): Promise<BlogPost> {
    const [updatedPost] = await db
      .update(blogPosts)
      .set({ ...post, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))
      .returning();
    return updatedPost;
  }

  async deleteBlogPost(id: string): Promise<void> {
    await db.delete(blogPosts).where(eq(blogPosts.id, id));
  }

  // Analytics operations
  async createAnalytics(analyticsData: InsertAnalytics): Promise<Analytics> {
    const [analyticsRecord] = await db.insert(analytics).values(analyticsData).returning();
    return analyticsRecord;
  }

  async getUserAnalytics(userId: string): Promise<Analytics[]> {
    const userAnalytics = await db
      .select()
      .from(analytics)
      .where(eq(analytics.userId, userId))
      .orderBy(desc(analytics.createdAt));
    return userAnalytics;
  }

  async getGlobalAnalytics(): Promise<{ totalUsers: number; totalRevenue: number; totalTransactions: number }> {
    const [userCount] = await db.select({ count: count() }).from(users);
    const [revenueSum] = await db
      .select({ sum: sum(transactions.amount) })
      .from(transactions)
      .where(eq(transactions.status, 'completed'));
    const [transactionCount] = await db.select({ count: count() }).from(transactions);

    return {
      totalUsers: userCount.count,
      totalRevenue: Number(revenueSum.sum) || 0,
      totalTransactions: transactionCount.count,
    };
  }

  // Transaction operations
  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newTransaction] = await db.insert(transactions).values(transaction).returning();
    return newTransaction;
  }

  async getUserTransactions(userId: string): Promise<Transaction[]> {
    const userTransactions = await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
    return userTransactions;
  }

  // Waitlist operations
  async addToWaitlist(waitlistData: InsertWaitlist): Promise<Waitlist> {
    const [waitlistEntry] = await db.insert(waitlist).values(waitlistData).returning();
    return waitlistEntry;
  }

  async getWaitlist(): Promise<Waitlist[]> {
    const waitlistEntries = await db
      .select()
      .from(waitlist)
      .orderBy(desc(waitlist.createdAt));
    return waitlistEntries;
  }
}

export const storage = new DatabaseStorage();
