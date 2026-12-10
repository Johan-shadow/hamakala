import { OrderStatus } from '@prisma/client';
import { Check, Clock } from 'lucide-react';
import type { TimelineStep } from '@/lib/orders/types';

const badgeStyles: Record<OrderStatus, string> = {
  PENDING_PAYMENT: 'bg-light-secondary-container text-light-on-secondary-container',
  PAID: 'bg-success/12 text-success',
  PROCESSING: 'bg-light-secondary-container text-light-on-secondary-container',
  SHIPPED: 'bg-light-secondary-container text-light-on-secondary-container',
  DELIVERED: 'bg-success/12 text-success',
  CANCELLED: 'bg-light-error-container text-light-on-error-container',
};

export function OrderStatusBadge({ status, label }: { status: OrderStatus; label: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-label text-label-sm ${badgeStyles[status]}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {label}
    </span>
  );
}

export function OrderTimeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="flex flex-col" aria-label="مراحل سفارش">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <li key={step.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={
                  step.done
                    ? 'flex h-7 w-7 items-center justify-center rounded-full bg-success text-white'
                    : step.active
                      ? 'flex h-7 w-7 items-center justify-center rounded-full bg-honey text-light-primary'
                      : 'flex h-7 w-7 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant'
                }
              >
                {step.done ? (
                  <Check className="h-3.5 w-3.5" aria-hidden />
                ) : step.active ? (
                  <Clock className="h-3.5 w-3.5" aria-hidden />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
                )}
              </span>
              {!isLast ? (
                <span
                  className={
                    step.done ? 'my-1 h-9 w-0.5 rounded-full bg-success/60' : 'my-1 h-9 w-0.5 rounded-full bg-light-outline-variant/70'
                  }
                  aria-hidden
                />
              ) : null}
            </div>

            <div className="flex flex-col pb-4 pt-0.5">
              <span
                className={
                  step.done || step.active
                    ? 'font-label text-label-lg text-light-on-surface'
                    : 'font-label text-label-lg text-light-on-surface-variant'
                }
              >
                {step.label}
              </span>
              <span className="font-body text-label-sm tabular-nums text-light-on-surface-variant">
                {step.date ?? 'در انتظار'}
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
