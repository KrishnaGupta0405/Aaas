import { drizzle } from 'drizzle-orm/node-postgres';
import { pgTable, serial, text, timestamp, integer, jsonb, numeric, boolean } from 'drizzle-orm/pg-core';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

export const db = drizzle(pool);

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    email: text('email').notNull().unique(),
    passwordHash: text('password_hash').notNull(),
    role: text('role').notNull().default('buyer'),
    stripeCustomerId: text('stripe_customer_id'),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const agents = pgTable('agents', {
    id: serial('id').primaryKey(),
    creatorId: integer('creator_id').references(() => users.id),
    name: text('name').notNull(),
    description: text('description'),
    category: text('category'),
    icon: text('icon').default('⚙️'),
    inputSchema: jsonb('input_schema').notNull(),
    outputSchema: jsonb('output_schema').notNull(),
    maxRuntime: integer('max_runtime').default(30),
    rateLimit: integer('rate_limit').default(100),
    pricingModel: text('pricing_model').default('free'),
    price: numeric('price', { precision: 10, scale: 2 }).default('0'),
    version: text('version').default('1.0.0'),
    status: text('status').default('draft'),
    runs: integer('runs').default(0),
    rating: numeric('rating', { precision: 3, scale: 2 }).default('0'),
    reviewCount: integer('review_count').default(0),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow()
});

export const executions = pgTable('executions', {
    id: serial('id').primaryKey(),
    agentId: integer('agent_id').references(() => agents.id),
    userId: integer('user_id').references(() => users.id),
    inputs: jsonb('inputs').notNull(),
    output: jsonb('output'),
    logs: text('logs'),
    status: text('status').notNull().default('running'),
    duration: integer('duration'),
    errorMessage: text('error_message'),
    createdAt: timestamp('created_at').defaultNow()
});

export const userAgentAccess = pgTable('user_agent_access', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id),
    agentId: integer('agent_id').references(() => agents.id),
    accessType: text('access_type').default('purchased'),
    expiresAt: timestamp('expires_at'),
    createdAt: timestamp('created_at').defaultNow()
});

export const reviews = pgTable('reviews', {
    id: serial('id').primaryKey(),
    agentId: integer('agent_id').references(() => agents.id),
    userId: integer('user_id').references(() => users.id),
    rating: integer('rating').notNull(),
    comment: text('comment'),
    createdAt: timestamp('created_at').defaultNow()
});

export const transactions = pgTable('transactions', {
    id: serial('id').primaryKey(),
    buyerId: integer('buyer_id').references(() => users.id),
    creatorId: integer('creator_id').references(() => users.id),
    agentId: integer('agent_id').references(() => agents.id),
    amount: numeric('amount', { precision: 10, scale: 2 }),
    platformFee: numeric('platform_fee', { precision: 10, scale: 2 }),
    creatorEarnings: numeric('creator_earnings', { precision: 10, scale: 2 }),
    stripePaymentId: text('stripe_payment_id'),
    status: text('status').default('pending'),
    createdAt: timestamp('created_at').defaultNow()
});
