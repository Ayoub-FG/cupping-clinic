import { faqs } from "@/services/landing/data/faqs";
import Tag from "../tag";
import FaqAccordion from "../faq-accordion";
import { Section } from "../section";

export function Faqs() {
    return (
        <Section id="faqs" className="py-24">
            <div className="container mx-auto px-6">
                <div className="flex flex-col gap-12 items-center">
                    <Tag>FAQs</Tag>

                    <h3 className="text-6xl text-white font-medium text-center">
                        أسئلة شائعة حول{" "}
                        <span className="text-lime-400">Nuvi</span>
                    </h3>

                    <FaqAccordion faqs={faqs} />
                </div>
            </div>
        </Section>
    );
}
