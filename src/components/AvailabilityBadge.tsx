import type { ReactNode } from 'react'

interface AvailabilityBadgeProps { children: ReactNode }

export default function AvailabilityBadge({ children }: AvailabilityBadgeProps) {
  return (
    <div className="availability">
      <span className="status-dot"></span>
      {children}
    </div>
  )
}