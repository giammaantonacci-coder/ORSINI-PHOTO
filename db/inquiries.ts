import { env } from "cloudflare:workers";

type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string;
  project: string;
  preferredDate: string;
  location: string;
  message: string;
  privacyAccepted: boolean;
  createdAt: string;
};

const createTableSql = `
  CREATE TABLE IF NOT EXISTS inquiries (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL DEFAULT '',
    project TEXT NOT NULL,
    preferred_date TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    privacy_accepted INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT NOT NULL
  )
`;

const createIndexSql =
  "CREATE INDEX IF NOT EXISTS inquiries_created_at_idx ON inquiries (created_at)";

export async function saveInquiry(inquiry: Inquiry) {
  const database = env.DB;
  if (!database) throw new Error("Database binding unavailable");

  await database.batch([
    database.prepare(createTableSql),
    database.prepare(createIndexSql),
  ]);

  await database
    .prepare(
      `INSERT INTO inquiries (
        id, name, email, phone, project, preferred_date, location,
        message, privacy_accepted, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?)`,
    )
    .bind(
      inquiry.id,
      inquiry.name,
      inquiry.email,
      inquiry.phone,
      inquiry.project,
      inquiry.preferredDate,
      inquiry.location,
      inquiry.message,
      inquiry.privacyAccepted ? 1 : 0,
      inquiry.createdAt,
    )
    .run();
}
