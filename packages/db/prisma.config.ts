import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import {
  defineConfig as definePostgresConfig,
  postgres15,
  postgresDriver,
  prisma7Schema,
} from "@prisma/orm-postgres/config";

// DIRECT_URL is the migration connection. A placeholder lets `prisma contract emit` run without .env.
const databaseUrl =
  process.env.DIRECT_URL ??
  process.env.DATABASE_URL ??
  "postgresql://placeholder:5432/placeholder";

export default definePrismaConfig({
  orm: definePostgresConfig({
    contract: prisma7Schema("prisma/schema.prisma", {
      requiredCapabilities: [...postgres15, ...postgresDriver],
    }),
    output: "generated/prisma8",
    db: {
      connection: databaseUrl,
    },
  }),
});
