import FeatureCard from "@/components/landing/feature-card";
// import Tag from "@/components/Tag";

import { CreditCard, HeartPulse, Stethoscope, Users } from "lucide-react";
import { Section } from "../section";
import { Container } from "../container";
import Tag from "../tag";

export const features = [
    {
        title: "إدارة المرضى",
        description: "احتفظ بملفات مرضاك ومعلوماتهم منظمة وسهلة الوصول.",
        icon: Users,
    },
    {
        title: "إدارة الجلسات",
        description: "سجّل جلسات العلاج وتابع تفاصيلها بسهولة.",
        icon: HeartPulse,
    },
    {
        title: "الخدمات",
        description: "نظّم خدمات عيادتك وأسعارها في مكان واحد.",
        icon: Stethoscope,
    },
    {
        title: "المدفوعات",
        description:
            "تابع المدفوعات والإيرادات وحافظ على رؤية واضحة لأداء عيادتك.",
        icon: CreditCard,
    },
];

export default function Features() {
    return (
        <Section id="features">
            <Container className="flex flex-col gap-12 items-center">
                <Tag className="text-xl">مميزات</Tag>

                <h3 className="text-white text-2xl lg:text-6xl text-center">
                    كل ما تحتاجه لإدارة
                    <span className="text-lime-400 block">عيادتك</span>
                </h3>
                <p className="text-white/60 text-lg text-center">
                    من متابعة المرضى إلى إدارة الجلسات والخدمات والمدفوعات،
                    تمنحك{" "}
                    <span className="text-lime-400/60 font-bold">Nuvi</span>{" "}
                    الأدوات التي تحتاجها لتبقى عيادتك منظمة.
                </p>

                {/* Cards */}
                <div className="grid gap-8 max-w-5xl mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <FeatureCard
                                key={feature.title}
                                title={feature.title}
                                description={feature.description}
                                className="group"
                            >
                                <div className="flex mx-auto size-14 items-center justify-center rounded-2xl bg-lime-400/10 border border-white/20 transition-all duration-500 group-hover:border-white/40">
                                    <Icon className="size-7 text-lime-400/80 group-hover:text-lime transition-all duration-500" />
                                </div>
                            </FeatureCard>
                        );
                    })}
                </div>
            </Container>
        </Section>
    );
}
