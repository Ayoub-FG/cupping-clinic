import { Button } from "@/components/ui/button";
import { Section } from "../section";

export function Hero() {
    return (
        <Section className="relative overflow-hidden min-h-dvh">
            <div className="container mx-auto space-y-8 flex flex-col items-center p-2">
                {/* Badge */}
                <div className="flex justify-center">
                    <div className="rounded-full px-4 py-2 bg-linear-to-r from-purple-400 to-pink-400 text-neutral-950 font-semibold">
                        كل ما تحتاجه لإدارة عيادتك في مكان واحد
                    </div>
                </div>

                {/* Title */}
                <h1 className="text-white text-6xl md:text-7xl lg:text-8xl text-center max-w-3xl">
                    أدر عيادتك بسهولة، وركّز على مرضاك
                </h1>

                {/* Description */}
                <p className="font-medium text-white/50 text-center max-w-2xl text-xl">
                    منصة متكاملة تساعدك على إدارة المرضى، الجلسات، الخدمات
                    والمدفوعات من مكان واحد - ببساطة وبدون تعقيد.
                </p>

                {/* Form */}
                <form className="flex w-full max-w-lg rounded-full border border-white/15 p-2">
                    <input
                        type="email"
                        placeholder="أدخل إيمايلك..."
                        className="min-w-0 flex-1 bg-transparent px-4 outline-0"
                    />

                    <Button
                        variant="sign-up"
                        className="h-10 shrink-0 px-4"
                        type="submit"
                    >
                        ابدأ مجانًا
                    </Button>
                </form>
            </div>
        </Section>
    );
}
