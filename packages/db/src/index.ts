import type { Scalars } from "@prisma/orm-postgres/family-contract/types";
import type { Models } from "../generated/prisma8/contract.d.js";

export type { Contract, Models } from "../generated/prisma8/contract.d.js";

// Prisma's model type carries a unique symbol for relations. Omit it so
// exported rows stay plain object types that other packages can name.
type StringKeyed<T> = {
  [K in keyof T as K extends string ? K : never]: T[K];
};

/** Scalar columns of `User`. Replaces Prisma ORM 7's `Prisma.UserGetPayload<{}>`. */
export type User = StringKeyed<Scalars<Models.public_User>>;

export { contract, db } from "./client.js";
