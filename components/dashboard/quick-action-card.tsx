import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";
interface QuickActionCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
}
export function QuickActionCard({
    title,
    description,
    icon: Icon,
}: QuickActionCardProps) {
    return (
        <Card className="bg-primary/80 hover:bg-primary transition-all duration-300 cursor-pointer items-start">
            <CardContent className="flex flex-row items-center justify-center gap-4">
                <span className="bg-secondary rounded-lg p-4">
                    <Icon className="text-primary" />
                </span>

                <div className="">
                    {/* Action Title */}
                    <span className="text-background text-xl font-bold">
                        {title}
                    </span>

                    {/* Action Description */}
                    <p className="text-background text-xs">{description}</p>
                </div>
            </CardContent>
        </Card>
    );
}
