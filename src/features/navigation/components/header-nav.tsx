"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useActiveSection } from "@/hooks/use-active-section";
import { sectionIds, type SectionId } from "@/config/sections";

interface HeaderNavProps {
  labels: Record<SectionId, string>;
  navLabel: string;
  openLabel: string;
  closeLabel: string;
}

/** Desktop link list with active-section indicator, plus the mobile menu. Fragment: the parent flex row orders the pieces. */
export function HeaderNav({ labels, navLabel, openLabel, closeLabel }: HeaderNavProps) {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav aria-label={navLabel} className="order-2 ms-auto hidden lg:block">
        <ul className="flex items-center gap-7">
          {sectionIds.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className="nav-link" aria-current={active === id ? "true" : undefined}>
                {labels[id]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="order-4 lg:hidden">
        <button
          type="button"
          className="icon-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? closeLabel : openLabel}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        {open ? (
          <nav id="mobile-menu" aria-label={navLabel} className="menu-panel">
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {labels[id]}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </>
  );
}
