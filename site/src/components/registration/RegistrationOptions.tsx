import { registrationOptions } from '../../config/registration'
import { RegistrationCard } from './RegistrationCard'

export function RegistrationOptions() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {registrationOptions.map((o, i) => (
        <RegistrationCard key={o.id} option={o} index={i} />
      ))}
    </div>
  )
}
