import type { ReactNode } from 'react';

export type CardProps = {
  children: ReactNode;
  title: string;
};
export function Card({ children, title }: CardProps) {
  return (
    <div className="card">
      <span>{title}</span>
      {children}
    </div>
  );
}
