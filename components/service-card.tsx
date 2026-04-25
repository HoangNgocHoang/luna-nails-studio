import type { ServiceItem } from "@/lib/site-data";

export function ServiceCard({ service }: { service: ServiceItem }) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-badge">{service.tag}</span>
        <strong>{service.price}</strong>
      </div>
      <h3>{service.name}</h3>
      <p>{service.description}</p>
      <div className="service-meta-row">
        <span>{service.duration}</span>
        <span>{service.group}</span>
      </div>
    </article>
  );
}
