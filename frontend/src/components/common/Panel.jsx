import React from 'react';

/**
 * Bordered card with a hairline header strip carrying a left and right label.
 */
const Panel = ({ label, meta, children }) => (
  <div className="border border-white/10 bg-white/[0.02]">
    <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
        {label}
      </span>
      {meta}
    </div>
    <ul className="divide-y divide-white/[0.06]">{children}</ul>
  </div>
);

export default Panel;
