import React, { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { copyText } from '@/utils/clipboard';

interface Props {
  /** Text to copy (already plain text) or a getter evaluated on click. */
  text: string | (() => string);
  /** Optional label shown next to the icon. */
  label?: string;
  title?: string;
  className?: string;
}

/**
 * One copy button for the whole site: works even when the Clipboard API is
 * unavailable (legacy fallback) and shows success or failure honestly.
 */
export default function CopyButton({ text, label, title = 'Copy', className }: Props) {
  const [state, setState] = useState<'idle' | 'ok' | 'fail'>('idle');

  async function go() {
    const value = typeof text === 'function' ? text() : text;
    const ok = await copyText(value);
    setState(ok ? 'ok' : 'fail');
    setTimeout(() => setState('idle'), 2000);
  }

  return (
    <button
      onClick={go}
      title={title}
      aria-label={title}
      className={cn(
        'inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-medium transition-all',
        state === 'ok' && 'bg-green-100 dark:bg-green-900/30 text-green-600 border-green-200',
        state === 'fail' && 'bg-red-100 dark:bg-red-900/30 text-red-600 border-red-200',
        state === 'idle' && 'bg-[var(--surface-2)] text-[var(--text-muted)] border-transparent hover:border-[var(--border)]',
        className,
      )}
    >
      {state === 'ok' ? <Check size={11} /> : state === 'fail' ? <X size={11} /> : <Copy size={11} />}
      {label !== undefined && (
        <span>{state === 'ok' ? 'Copied' : state === 'fail' ? 'Failed' : label}</span>
      )}
    </button>
  );
}
