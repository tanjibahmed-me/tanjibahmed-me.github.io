import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { siteConfig } from "@/data/config";

export const FAQ = () => (
  <section id="faq" className="py-20 sm:py-28">
    <div className="wrap grid gap-8 md:grid-cols-[5fr_7fr] lg:gap-20">
      <h2 className="section-title">Before you ask</h2>
      <Accordion type="single" collapsible className="border-t">
        {siteConfig.faqs.map((faq) => (
          <AccordionItem key={faq.question} value={faq.question}>
            <AccordionTrigger className="py-5 text-left text-lg font-medium hover:text-link hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
