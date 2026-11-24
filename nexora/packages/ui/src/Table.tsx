import type { ReactNode } from 'react';

export interface TableProps {
  children: ReactNode;
  className?: string;
}

export function Table({ children, className = '' }: TableProps) {
  return (
    <div className={`overflow-x-auto rounded border border-slate-200 bg-white shadow-sm ${className}`}>
      <table className="w-full border-collapse text-[11px]">{children}</table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead className="border-b border-slate-200 bg-slate-50 text-left">{children}</thead>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function Th({ children, align = 'left' }: { children: ReactNode; align?: 'left' | 'right' }) {
  return (
    <th
      className={`px-3 py-2 font-bold uppercase tracking-wider text-slate-500 ${align === 'right' ? 'text-right' : 'text-left'}`}
    >
      {children}
    </th>
  );
}

export function Tr({ children, striped }: { children: ReactNode; striped?: boolean }) {
  return (
    <tr className={`border-b border-slate-100 ${striped ? 'bg-slate-50/60' : 'bg-white'}`}>
      {children}
    </tr>
  );
}

export function Td({
  children,
  align = 'left',
  mono,
}: {
  children: ReactNode;
  align?: 'left' | 'right';
  mono?: boolean;
}) {
  return (
    <td
      className={`px-3 py-2 ${align === 'right' ? 'text-right' : 'text-left'} ${mono ? 'font-mono tabular-nums' : ''}`}
    >
      {children}
    </td>
  );
}
