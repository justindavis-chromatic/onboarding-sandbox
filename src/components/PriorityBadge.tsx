import type { Priority } from '../types'
import './PriorityBadge.css'

const LABELS: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
}

export interface PriorityBadgeProps {
  priority: Priority
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return <span className={`badge badge--${priority}`}>{LABELS[priority]}</span>
}
