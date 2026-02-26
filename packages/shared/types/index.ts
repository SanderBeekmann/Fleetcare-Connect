export type UserRole = 'fleetowner' | 'operator' | 'servicepartner' | 'admin';

export type TicketStatus =
  | 'new'
  | 'matched'
  | 'accepted'
  | 'in_progress'
  | 'completed'
  | 'invoiced';

export type TicketPriority = 'critical' | 'high' | 'normal' | 'low';
