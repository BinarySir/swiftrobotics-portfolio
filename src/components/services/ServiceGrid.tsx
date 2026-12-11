import type { Service } from '../../types'
import { ServiceCard } from './ServiceCard'

export function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  )
}
