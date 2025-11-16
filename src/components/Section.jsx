// src/components/Section.jsx
import React from 'react';

function SectionBase(
  { id, title, icon: Icon, children, className = '', ...props },
  ref
) {
  return (
    <section
      id={id}
      ref={ref}
      className={`space-y-4 scroll-mt-24 ${className}`}
      {...props}
    >
      {(title || Icon) && (
        <div className="flex items-center gap-2">
          {Icon ? <Icon className="h-5 w-5 opacity-70" aria-hidden /> : null}
          {title ? (
            <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
          ) : null}
        </div>
      )}
      {children}
    </section>
  );
}

const Section = React.forwardRef(SectionBase);
export default Section;
