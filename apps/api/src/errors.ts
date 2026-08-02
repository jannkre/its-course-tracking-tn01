import type { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";

/** HTTP error with a status code, thrown by route handlers. */
export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Maps thrown errors (zod, Prisma, HttpError) to JSON error responses. */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Validation failed",
      details: err.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    });
  }
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    switch (err.code) {
      case "P2025": // record not found (update/delete)
        return res.status(404).json({ error: "Record not found" });
      case "P2002": // unique constraint violation
        return res.status(409).json({
          error: `Unique constraint violation on: ${(err.meta?.target as string[])?.join(", ") ?? "unknown field"}`,
        });
      case "P2003": // foreign key violation
        return res
          .status(409)
          .json({ error: "Operation violates a relation constraint" });
    }
  }
  console.error(err);
  return res.status(500).json({ error: "Internal server error" });
}
