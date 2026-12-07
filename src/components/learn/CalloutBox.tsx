import { AlertTriangle, Info, Lightbulb, ShieldAlert } from 'lucide-react';
import type { CalloutSpec } from '../../types/curriculum';

export function CalloutBox({ callout }: { callout: CalloutSpec }) {
  const Icon =
    callout.variant === 'danger'
      ? ShieldAlert
      : callout.variant === 'warning'
        ? AlertTriangle
        : callout.variant === 'tip'
          ? Lightbulb
          : Info;

  return (
    <div className={`callout callout-${callout.variant}`}>
      <div className="callout-title">
        <Icon size={15} />
        <span>{callout.title}</span>
      </div>
      <div>{callout.body}</div>
    </div>
  );
}
