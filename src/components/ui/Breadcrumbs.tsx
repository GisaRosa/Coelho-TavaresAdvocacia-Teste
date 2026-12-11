import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{
  items: BreadcrumbItem[];
  tone?: 'dark' | 'light';
}> = ({ items, tone = 'dark' }) => {
  const fullItems: BreadcrumbItem[] = [{ label: 'Início', to: '/' }, ...items];

  const linkColor =
    tone === 'dark'
      ? 'text-white/70 hover:text-gold'
      : 'text-navy/65 hover:text-navy';
  const activeColor = tone === 'dark' ? 'text-gold' : 'text-navy font-semibold';
  const iconColor = tone === 'dark' ? 'text-gold/50' : 'text-navy/40';

  return (
    <nav aria-label="Navegação estrutural" className="mb-6">
      <ol className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.14em]">
        {fullItems.map((item, idx) => {
          const isLast = idx === fullItems.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              {idx > 0 && <ChevronRight className={`h-3.5 w-3.5 ${iconColor}`} aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link to={item.to} className={`transition-colors duration-200 py-1 ${linkColor}`}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined} className={`py-1 ${activeColor}`}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
