import z from "zod";

export type ErrorCode =
    "VALIDATION" | "UNAUTHORIZED" | "NOT_FOUND" | "CONFLICT" | "INTERNAL" | "FORBIDDEN";

export type ActionResult<T = void> =
    | {
          success: true;
          data: T;
      }
    | {
          success: false;
          error: string;
          code?: ErrorCode;
          fieldErrors?: ReturnType<typeof z.treeifyError>;
      };
