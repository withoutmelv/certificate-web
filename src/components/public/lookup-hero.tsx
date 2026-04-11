import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Messages } from "@/lib/i18n/types";

export function LookupHero({
  messages,
}: {
  messages: Messages["public"]["home"];
}) {
  return (
    <main className="hero">
      <section className="hero__content">
        <p className="hero__eyebrow">{messages.eyebrow}</p>
        <h1>{messages.title}</h1>
        <p className="hero__copy">{messages.description}</p>
        <form action="/verify" className="hero__form">
          <label className="sr-only" htmlFor="certificateNo">
            {messages.inputPlaceholder}
          </label>
          <Input
            id="certificateNo"
            name="certificateNo"
            placeholder={messages.inputPlaceholder}
            required
          />
          <Button type="submit">{messages.submit}</Button>
        </form>
      </section>
      <section className="homepage-section">
        <div className="homepage-section__intro">
          <p className="homepage-section__eyebrow">{messages.companyEyebrow}</p>
          <h2>{messages.companyTitle}</h2>
          <p>{messages.companyDescription}</p>
        </div>
      </section>
      <section className="homepage-section homepage-section--partners">
        <div className="homepage-section__intro">
          <p className="homepage-section__eyebrow">{messages.partnersEyebrow}</p>
          <h2>{messages.partnersTitle}</h2>
        </div>
        <div className="partner-grid">
          {messages.partners.map((partner) => (
            <article className="partner-card" key={partner.name}>
              <p className="partner-card__category">{partner.category}</p>
              <h3>{partner.name}</h3>
              <p>{partner.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
