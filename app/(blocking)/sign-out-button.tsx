"use client";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth/auth-client";
import { useRouter } from "next/navigation";

export function SignOutButton() {
    const router = useRouter();
    const handleClick = async () => {
        await authClient.signOut();
        router.replace("/auth/sign-in");
    };
    return (
        <Button className="w-full" onClick={handleClick}>
            تسجيل الخروج
        </Button>
    );
}
