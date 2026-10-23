import { ShieldX } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SignOutButton } from "../sign-out-button";

export default function DisabledAccountPage() {
    return (
        <main className="container mx-auto flex min-h-screen items-center justify-center">
            <Card className="max-w-lg w-full">
                <CardHeader className="items-center text-center">
                    <ShieldX className="size-12 text-destructive" />
                    <CardTitle>تم تعطيل الحساب</CardTitle>
                </CardHeader>

                <CardContent className="space-y-6 text-center">
                    <p className="text-muted-foreground">
                        تم تعطيل حسابك مؤقتًا. يرجى التواصل مع إدارة العيادة أو
                        الدعم الفني لمعرفة السبب.
                    </p>

                    <SignOutButton />
                </CardContent>
            </Card>
        </main>
    );
}
