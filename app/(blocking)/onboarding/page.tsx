import { Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "../sign-out-button";

export default function OnboardingPage() {
    return (
        <main className="container mx-auto flex min-h-screen items-center justify-center">
            <Card className="max-w-lg w-full">
                <CardHeader className="items-center text-center">
                    <Building2 className="size-12 text-primary" />
                    <CardTitle>مرحبًا بك 👋</CardTitle>
                </CardHeader>

                <CardContent className="space-y-6 text-center">
                    <p className="text-muted-foreground">
                        يبدو أنك لا تنتمي إلى أي عيادة حتى الآن.
                    </p>

                    <Button className="w-full">إنشاء عيادة جديدة</Button>
                    <SignOutButton />
                </CardContent>
            </Card>
        </main>
    );
}
