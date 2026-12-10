import { OrderStatus } from '@prisma/client';
import { Icon } from '@/components/ui/icon';
import type { TimelineStep } from '@/lib/orders/types';

const badgeStyles: Record<OrderStatus, string> = {
  PENDING_PAYMENT: 'bg-light-secondary-container text-light-on-secondary-container',
  PAID: 'bg-honey/15 text-light-primary',
  PROCESSING: 'bg-light-secondary-container text-light-on-secondary-container',
  SHIPPED: 'bg-honey/15 text-light-primary',
  DELIVERED: 'bg-success/12 text-success',
  CANCELLED: 'bg-light-error-container text-light-on-error-container',
};

export function OrderStatusBadge({ status, label }: { status: OrderStatus; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-honey/40 px-3 py-1 font-label text-label-sm ${badgeStyles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-honey" aria-hidden />
      {label}
    </span>
  );
}

function stepIcon(step: TimelineStep, index: number) {
  if (step.done) return 'check';
  if (step.active) return index === 2 ? 'local_shipping' : 'check';
  return index === 3 ? 'home' : 'check';
}

export function OrderTimeline({ steps }: { steps: TimelineStep[] }) {
  const doneCount = steps.filter((step) => step.done).length;
  const delivered = doneCount === steps.length;
  const progress = delivered ? 100 : (doneCount / Math.max(1, steps.length - 1)) * 100;

  return (
    <div className="relative grid w-full grid-cols-4 items-start gap-1 text-center md:gap-2">
      <div
        className="absolute left-8 right-8 top-4 h-0.5 bg-light-outline-variant/60 md:left-12 md:right-12"
        aria-hidden
      />
      <div
        className="absolute right-8 top-4 h-0.5 bg-light-primary [--track-inset:64px] md:right-12 md:[--track-inset:96px]"
        style={{ width: `calc((100% - var(--track-inset)) * ${progress / 100})` }}
        aria-hidden
      />

      {steps.map((step, index) => (
        <div key={step.label} className="relative z-10 flex flex-col items-center gap-1.5">
          <span
            className={
              step.done || step.active
                ? `flex h-8 w-8 items-center justify-center rounded-full bg-light-primary text-light-on-primary ${
                    step.active ? 'ring-4 ring-honey/25' : ''
                  }`
                : 'flex h-8 w-8 items-center justify-center rounded-full border-2 border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant'
            }
          >
            <Icon name={stepIcon(step, index)} className="text-[16px]" />
          </span>
          <span
            className={
              step.active
                ? 'font-label text-label-sm font-semibold text-light-primary'
                : step.done
                  ? 'font-label text-label-sm text-light-on-surface'
                  : 'font-label text-label-sm text-light-on-surface-variant'
            }
          >
            {step.label}
          </span>
          <span
            className={
              step.active
                ? 'font-label text-label-sm tabular-nums text-light-secondary'
                : 'font-label text-label-sm tabular-nums text-light-on-surface-variant'
            }
          >
            {step.date ?? '—'}
          </span>
        </div>
      ))}
    </div>
  );
}
