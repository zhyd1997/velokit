#!/usr/bin/env -S node
import type { Contract as End } from "../../snapshots/da09d51f1bedd8cce4936f2dec7239aa819e984076bf4d6d33d912cb5e5951e5/contract";
import endContract from "../../snapshots/da09d51f1bedd8cce4936f2dec7239aa819e984076bf4d6d33d912cb5e5951e5/contract.json" with { type: "json" };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from "@prisma/orm-postgres/migration";

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: "public" }),
      this.createTable({
        schema: "public",
        table: "users",
        columns: [
          col("avatar_alt", "text", {
            default: lit(""),
            codecRef: { codecId: "pg/text@1" },
          }),
          col("avatar_src", "text", { codecRef: { codecId: "pg/text@1" } }),
          col("created_at", "timestamptz(3)", {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: {
              codecId: "pg/timestamptz-date@1",
              typeParams: { precision: 3 },
            },
          }),
          col("created_by", "uuid", { codecRef: { codecId: "pg/uuid@1" } }),
          col("email", "text", {
            notNull: true,
            codecRef: { codecId: "pg/text@1" },
          }),
          col("first_name", "text", { codecRef: { codecId: "pg/text@1" } }),
          col("full_name", "text", {
            default: lit(""),
            codecRef: { codecId: "pg/text@1" },
          }),
          col("id", "uuid", {
            notNull: true,
            codecRef: { codecId: "pg/uuid@1" },
          }),
          col("last_name", "text", { codecRef: { codecId: "pg/text@1" } }),
          col("updated_at", "timestamptz(3)", {
            codecRef: {
              codecId: "pg/timestamptz-date@1",
              typeParams: { precision: 3 },
            },
          }),
          col("updated_by", "uuid", { codecRef: { codecId: "pg/uuid@1" } }),
        ],
        constraints: [primaryKey(["id"])],
      }),
      this.createIndex({
        schema: "public",
        table: "users",
        index: "users_email_key",
        columns: ["email"],
        extras: { unique: true },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
