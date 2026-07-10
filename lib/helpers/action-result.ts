import z from "zod";
import { ActionResult, ErrorCode } from "../types/action-result";

export function success<T>(data: T): ActionResult<T> {
    return { data, success: true };
}

export function failure(
    error: string,
    options?: {
        code?: ErrorCode;
        fieldErrors?: ReturnType<typeof z.treeifyError>;
    },
): ActionResult {
    return {
        success: false,
        error,
        code: options?.code,
        fieldErrors: options?.fieldErrors,
    };
}
