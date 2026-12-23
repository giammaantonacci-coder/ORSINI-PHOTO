import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const inquiries = sqliteTable(
  "inquiries",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull().default(""),
    project: text("project").notNull(),
    preferredDate: text("preferred_date").notNull().default(""),
    location: text("location").notNull().default(""),
    message: text("message").notNull(),
    privacyAccepted: integer("privacy_accepted", { mode: "boolean" }).notNull().default(false),
    status: text("status").notNull().default("new"),
    createdAt: text("created_at").notNull(),
  },
  (table) => [index("inquiries_created_at_idx").on(table.createdAt)],
);
