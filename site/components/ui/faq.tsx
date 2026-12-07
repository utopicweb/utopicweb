import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FaqItem {
  /** Used as the React key and the accordion value; falls back to `item-<index>`. */
  id?: string;
  question: ReactNode;
  answer: ReactNode;
}

interface FaqProps extends Omit<
  ComponentProps<"section">,
  "title" | "defaultValue"
> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  items?: FaqItem[];
  /** "split" puts the header on the left and the questions on the right on large screens. */
  layout?: "stacked" | "split";
  /** "single" keeps one answer open at a time; "multiple" lets several stay open. */
  type?: "single" | "multiple";
  /** Item value(s) open on first render: an item's `id`, or `item-<index>`. */
  defaultValue?: string | string[];
  /** Shown under the header, e.g. a link to contact. Pass `null` to hide. */
  footer?: ReactNode;
}

function Faq({
  className,
  eyebrow,
  title,
  description,
  items = [],
  layout = "split",
  type = "single",
  defaultValue,
  footer,
  ...props
}: FaqProps) {
  const split = layout === "split";
  const hasHeader =
    eyebrow != null || title != null || description != null || footer != null;

  const entries = items.map((item, index) => (
    <AccordionItem
      key={item.id ?? index}
      value={item.id ?? `item-${index}`}
      data-slot="faq-item"
    >
      <AccordionTrigger data-slot="faq-question" className="faq-question">
        <span data-text-reveal="blur" data-text-observer="question">{item.question}</span>
      </AccordionTrigger>
      <AccordionContent
        data-slot="faq-answer"
        className="faq-answer"
      >
        <div data-text-reveal="blur" data-text-observer="standard">{item.answer}</div>
      </AccordionContent>
    </AccordionItem>
  ));

  const listClassName = cn(
    "w-full",
    !split && "mx-auto max-w-3xl",
    !split && hasHeader && "mt-12",
  );

  return (
    <section
      data-slot="faq"
      data-text-trigger="faq"
      data-layout={layout}
      className={cn("faq-section", className)}
      {...props}
    >
      <div
        data-slot="faq-container"
        className={cn(
          "wrap",
          split && "faq-split",
        )}
      >
        {hasHeader ? (
          <div
            data-slot="faq-header"
            className={cn("max-w-2xl", !split && "mx-auto text-center")}
          >
            {eyebrow != null ? (
              <p
                data-slot="faq-eyebrow"
                data-text-reveal="blur"
                className="eyebrow"
              >
                {eyebrow}
              </p>
            ) : null}
            {title != null ? (
              <h2
                data-slot="faq-title"
                data-text-reveal="blur"
                className={cn(
                  "section-title",
                  eyebrow != null && "mt-2",
                )}
              >
                {title}
              </h2>
            ) : null}
            {description != null ? (
              <p
                data-slot="faq-description"
                data-text-reveal="blur"
                className="text-muted-foreground mt-4 text-lg text-pretty"
              >
                {description}
              </p>
            ) : null}
            {footer != null ? (
              <p
                data-slot="faq-footer"
                className="text-muted-foreground mt-6 text-sm"
              >
                {footer}
              </p>
            ) : null}
          </div>
        ) : null}
        {type === "multiple" ? (
          <Accordion
            type="multiple"
            data-slot="faq-list"
            className={listClassName}
            defaultValue={
              defaultValue === undefined
                ? undefined
                : Array.isArray(defaultValue)
                  ? defaultValue
                  : [defaultValue]
            }
          >
            {entries}
          </Accordion>
        ) : (
          <Accordion
            type="single"
            collapsible
            data-slot="faq-list"
            className={listClassName}
            defaultValue={
              Array.isArray(defaultValue) ? defaultValue[0] : defaultValue
            }
          >
            {entries}
          </Accordion>
        )}
      </div>
    </section>
  );
}

export { Faq, type FaqItem, type FaqProps };
export default Faq;
