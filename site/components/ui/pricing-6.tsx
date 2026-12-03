import { Check, LayoutTemplate, Monitor, ShoppingBag, type LucideIcon } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import type { Dictionary } from "@/lib/i18n";
import { formatText } from "@/lib/language";

type PricingCopy = Dictionary["pricing"];
type ServiceId = keyof PricingCopy["plans"];
type Plan6 = PricingCopy["plans"][ServiceId] & {
  id: ServiceId;
  icon: LucideIcon;
  price: string;
  priceNote?: string;
  featured?: boolean;
};

function PlanCard({ plan, quote, quoteFor, delay }: { plan: Plan6; quote: string; quoteFor: string; delay: number }) {
  const Icon = plan.icon;
  return (
    <article id={plan.id} className="plan-card" data-featured={plan.featured}>
      <div className="plan-body">
        <Icon size={25} strokeWidth={1.6} aria-hidden="true" />
        <div>
          <h3 data-text-reveal="service" data-text-observer="service" data-text-delay={delay}>{plan.name}</h3>
          <p data-text-reveal="service" data-text-observer="service" data-text-delay={delay}>{plan.description}</p>
        </div>
        <div className="plan-price">
          {plan.priceNote && <small>{plan.priceNote}</small>}
          <strong>{plan.price}</strong>
        </div>
        <ActionLink
          href="#contato"
          tone={plan.featured ? "light" : "primary"}
          aria-label={formatText(quoteFor, { service: plan.name })}
        >
          {quote}
        </ActionLink>
      </div>
      <ul>
        {plan.features.map((feature) => (
          <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Pricing6({ copy, quote }: { copy: PricingCopy; quote: string }) {
  const plans: Plan6[] = [
    { id: "landing-page", icon: LayoutTemplate, price: "R$ 670", ...copy.plans["landing-page"] },
    { id: "institucional", icon: Monitor, price: "R$ 870", featured: true, ...copy.plans.institucional },
    { id: "e-commerce", icon: ShoppingBag, price: "R$ 1.550", priceNote: copy.startingAt, ...copy.plans["e-commerce"] },
  ];


  return (
    <section id="servicos" className="pricing-section section-pad" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="section-heading pricing-heading" data-text-trigger="words">
          <div>
            <p className="eyebrow" data-text-reveal="copy">{copy.label}</p>
            <h2 id="pricing-title" className="section-title" data-text-reveal="words" data-text-anchor>
              {copy.title}<br className="pricing-break-mobile" />{" "}{copy.connector}<br className="pricing-break-desktop" /> <em>{copy.emphasis}</em>
            </h2>
          </div>
          <p data-text-reveal="words" data-text-stagger="32" data-text-delay="180">{copy.description}</p>
        </div>
        <div className="plan-grid">
          {plans.map((plan, index) => <PlanCard key={plan.id} plan={plan} quote={quote} quoteFor={copy.quoteFor} delay={[0, 80, 150][index]} />)}
        </div>
        <p className="payment-note" data-text-reveal="copy">{copy.payment}</p>
      </div>
    </section>
  );
}
