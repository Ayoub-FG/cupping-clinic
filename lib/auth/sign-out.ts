import { auth } from "./auth";

export async function signOut() {
    await auth.api.signOut();
}
