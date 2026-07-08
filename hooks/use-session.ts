import { authClient } from "@/lib/auth/auth-client";

export default function useSession() {
    return authClient.useSession();
}
