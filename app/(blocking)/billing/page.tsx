import { CreditCard } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SignOutButton } from "../sign-out-button";

export default function BillingPage() {
    return (
        <main className="container mx-auto flex min-h-screen items-center justify-center">
            <Card className="max-w-lg w-full">
                <CardHeader className="items-center text-center">
                    <CreditCard className="size-12 text-primary" />
                    <CardTitle>انتهى الاشتراك</CardTitle>
                </CardHeader>

                <CardContent className="space-y-6 text-center">
                    <p className="text-muted-foreground">
                        انتهت صلاحية اشتراك العيادة، ولا يمكن استخدام النظام حتى
                        يتم تجديد الاشتراك.
                    </p>

                    <Button className="w-full">إدارة الاشتراك</Button>
                    <SignOutButton />
                </CardContent>
            </Card>
        </main>
    );
}
