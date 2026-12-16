"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "../Shared";

const navItems = ["Home", "Agenda", "Speakers", "Attend", "Partner", "Networking"];

const subMenus: Record<string, string[]> = {
  Agenda: ["Overview", "Day 1 · Diagnostics", "Day 2 · Care Delivery", "Five Pillars", "Why Dubai, Why June", "Call for Speakers"],
  Attend: ["Overview", "Delegate Pass", "Sponsor & Exhibit", "Media Partner", "Association & Ecosystem Partner"],
  Networking: ["Overview", "Attendee App", "AI Matchmaking", "Photo Gallery"],
};

function getNavHref(item: string) {
  if (item === "Home") return "/dubai/healthcare/";
  if (item === "Attend") return "/dubai/healthcare/attend/";
  if (item === "Agenda") return "/dubai/healthcare/agenda/";
  if (item === "Speakers") return "/dubai/healthcare/speakers/";
  if (item === "Partner") return "/dubai/healthcare/partners/";
  if (item === "Networking") return "/dubai/healthcare/networking/";
  return `/dubai/healthcare/#${item.toLowerCase()}`;
}

type HeaderProps = {
  activeItem?: string;
  subNavItems?: string[];
  activeSubNavItem?: string;
};

function getActiveFromPath(pathname: string): string {
  const cleanPath = pathname.startsWith("/dubai/healthcare")
    ? pathname.slice("/dubai/healthcare".length)
    : pathname;

  if (cleanPath === "" || cleanPath === "/" || cleanPath === "/home") return "Home";
  if (cleanPath.startsWith("/attend")) return "Attend";
  if (cleanPath.startsWith("/agenda")) return "Agenda";
  if (cleanPath.startsWith("/speakers") || cleanPath.startsWith("/speaker-enquiry")) return "Speakers";
  if (
    cleanPath.startsWith("/partners") ||
    cleanPath.startsWith("/sponsorship-enquiry") ||
    cleanPath.startsWith("/association-enquiry") ||
    cleanPath.startsWith("/media-enquiry")
  )
    return "Partner";
  if (cleanPath.startsWith("/networking")) return "Networking";
  return "Home";
}

function getSubNavItemFromPath(pathname: string, hash = ""): string {
  const cleanPath = pathname.startsWith("/dubai/healthcare")
    ? pathname.slice("/dubai/healthcare".length)
    : pathname;

  // Attend sub-pages
  if (cleanPath.startsWith("/attend/delegate")) return "Delegate Pass";
  if (cleanPath.startsWith("/attend/sponsor")) return "Sponsor & Exhibit";
  if (cleanPath.startsWith("/attend/media-partner")) return "Media Partner";
  if (cleanPath.startsWith("/attend/association-partner")) return "Association & Ecosystem Partner";
  if (cleanPath === "/attend" || cleanPath === "/attend/") return "Overview";
  // Agenda sub-pages
  if (cleanPath.startsWith("/agenda/the-2030-vision") || cleanPath.startsWith("/agenda/why-dubai"))
    return "Why Dubai, Why June";
  if (cleanPath.startsWith("/agenda/themes")) return "Five Pillars";
  if (cleanPath.startsWith("/agenda/call-for-speakers")) return "Call for Speakers";
  if (cleanPath.startsWith("/agenda/agenda")) return hash === "#day-2" ? "Day 2 · Care Delivery" : "Day 1 · Diagnostics";
  if (cleanPath.startsWith("/agenda")) return "Overview";
  // Partner top-level page (no dropdown)
  if (cleanPath.startsWith("/partners")) return "";
  // Networking sub-pages
  if (cleanPath.startsWith("/networking/attendee-app")) return "Attendee App";
  if (cleanPath.startsWith("/networking/ai-matchmaking")) return "AI Matchmaking";
  if (cleanPath.startsWith("/networking/photo-gallery")) return "Photo Gallery";
  if (cleanPath.startsWith("/networking")) return "Overview";
  return "";
}

function getSubNavHref(parentItem: string, subItem: string) {
  if (parentItem === "Agenda") {
    if (subItem === "Overview") return "/dubai/healthcare/agenda/";
    if (subItem === "Why Dubai, Why June") return "/dubai/healthcare/agenda/the-2030-vision/";
    if (subItem === "Agenda" || subItem === "Day 1 · Diagnostics" || subItem === "Day 1 Agenda · Diagnostics") return "/dubai/healthcare/agenda/agenda/#day-1";
    if (subItem === "Day 2 · Care Delivery" || subItem === "Day 2 Agenda · Care Delivery") return "/dubai/healthcare/agenda/agenda/#day-2";
    if (subItem === "Five Pillars") return "/dubai/healthcare/agenda/themes/";
    if (subItem === "Call for Speakers") return "/dubai/healthcare/agenda/call-for-speakers/";
  }
  if (parentItem === "Attend") {
    if (subItem === "Overview") return "/dubai/healthcare/attend/";
    if (subItem === "Delegate Pass") return "/dubai/healthcare/attend/delegate/";
    if (subItem === "Sponsor & Exhibit") return "/dubai/healthcare/attend/sponsor/";
    if (subItem === "Media Partner") return "/dubai/healthcare/attend/media-partner/";
    if (subItem === "Association & Ecosystem Partner" || subItem === "Association Partner") return "/dubai/healthcare/attend/association-partner/";
  }
  if (parentItem === "Partner") {
    if (subItem === "Overview") return "/dubai/healthcare/partners/";
    if (subItem === "Sponsors") return "/dubai/healthcare/partners/#sponsors";
    if (subItem === "Exhibitors") return "/dubai/healthcare/partners/#exhibitors";
    if (subItem === "Ecosystem") return "/dubai/healthcare/partners/#ecosystem";
    if (subItem === "Media") return "/dubai/healthcare/partners/#media";
    if (subItem === "Associations") return "/dubai/healthcare/partners/#associations";
  }
  if (parentItem === "Networking") {
    if (subItem === "Overview") return "/dubai/healthcare/networking/";
    if (subItem === "Attendee App") return "/dubai/healthcare/networking/attendee-app/";
    if (subItem === "AI Matchmaking") return "/dubai/healthcare/networking/ai-matchmaking/";
    if (subItem === "Photo Gallery") return "/dubai/healthcare/networking/photo-gallery/";
  }
  return `/dubai/healthcare/`;
}

export function Header({ activeItem, subNavItems, activeSubNavItem }: HeaderProps) {
  const pathname = usePathname();
  const [currentHash, setCurrentHash] = useState(() => (typeof window !== "undefined" ? window.location.hash : ""));
  const currentActiveItem = activeItem || getActiveFromPath(pathname);
  const currentSubNavItem = activeSubNavItem || getSubNavItemFromPath(pathname, currentHash);

  const [isOpen, setIsOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

  useEffect(() => {
    if (subMenus[currentActiveItem]) {
      setExpandedMobileItem(currentActiveItem);
    } else {
      setExpandedMobileItem(null);
    }
  }, [currentActiveItem]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleHashChange = () => setCurrentHash(window.location.hash);
      window.addEventListener("hashchange", handleHashChange);
      return () => window.removeEventListener("hashchange", handleHashChange);
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const filteredSubNavItems = subNavItems ? subNavItems.filter((item) => item !== "Agenda") : [];
  const hasPeristentSubnav = filteredSubNavItems.length > 0;

  const activeSubMenuOwner =
    hoveredItem && subMenus[hoveredItem]
      ? hoveredItem
      : currentActiveItem && subMenus[currentActiveItem]
      ? currentActiveItem
      : null;

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Backdrop blur overlay */}
      <div
        className={`fixed inset-0 bg-[#08121E]/60 backdrop-blur-sm z-20 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <header
        className={`group fixed top-0 left-0 right-0 z-30 w-full bg-[#08121E] border-b transition-[height,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "h-[52px] sm:h-[56px] xl:h-[60px] 2xl:h-[64px] border-[#0069B8]/35 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "h-[60px] sm:h-[64px] xl:h-[68px] 2xl:h-[72px] border-white/10"
        }`}
        onMouseLeave={() => setHoveredItem(null)}
      >
        <nav
          className="relative grid grid-cols-[auto_1fr_auto] items-center gap-3 max-w-[1320px] w-full h-full mx-auto px-4 sm:px-8 lg:px-10 max-[1200px]:grid-cols-[auto_1fr_auto] max-sm:grid-cols-[1fr_auto_auto]"
          aria-label="Primary navigation"
        >
          <Logo />

          {/* Desktop Navigation Links */}
          <div className="flex justify-center gap-[20px] xl:gap-[28px] text-[13.5px] xl:text-[14.5px] font-medium text-[#CCE1F1] max-[1200px]:hidden h-full items-center">
            {navItems.map((item) => {
              const isActive = item === currentActiveItem;
              const hasDropdown = Boolean(subMenus[item]);
              const isDropdownOpen = hasDropdown && hoveredItem === item;
              return (
                <div
                  key={item}
                  onMouseEnter={() => setHoveredItem(hasDropdown ? item : null)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="relative flex items-center h-full"
                >
                  <a
                    href={getNavHref(item)}
                    className={`inline-flex items-center gap-1.5 py-1 transition-colors duration-200 hover:text-white ${
                      isActive
                        ? "text-white border-b-2 border-[#009EAD]"
                        : isDropdownOpen
                        ? "text-white"
                        : "text-[#CCE1F1]"
                    }`}
                  >
                    <span>{item}</span>
                    {hasDropdown && (
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`transition-transform duration-200 ${
                          isDropdownOpen ? "rotate-180 text-[#33B1BD]" : "opacity-75"
                        }`}
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    )}
                  </a>

                  {/* Vertical Dropdown Panel (BRAND_GUIDELINES.md §5B) */}
                  {hasDropdown && (
                    <div
                      className={`absolute left-0 top-full pt-1 z-40 transition-all duration-200 ease-out ${
                        isDropdownOpen
                          ? "opacity-100 translate-y-0 pointer-events-auto visible"
                          : "opacity-0 -translate-y-1.5 pointer-events-none invisible"
                      }`}
                    >
                      <div className="min-w-[248px] py-2 rounded-[6px] bg-[#08121E]/98 border border-[#0069B8]/40 shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-md">
                        {subMenus[item].map((subItem) => {
                          const isSubActive =
                            item === currentActiveItem &&
                            subItem.toLowerCase() === currentSubNavItem.toLowerCase();
                          return (
                            <a
                              key={subItem}
                              href={getSubNavHref(item, subItem)}
                              onClick={() => setHoveredItem(null)}
                              className={`block px-4 py-2.5 text-[14px] leading-snug transition-colors duration-150 ${
                                isSubActive
                                  ? "bg-[#0069B8]/25 text-[#33B1BD] font-semibold"
                                  : "text-[#CCE1F1] hover:bg-[#002A4A] hover:text-[#33B1BD]"
                              }`}
                            >
                              {subItem}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Action Buttons — Primary Orange + Secondary Dark Outline */}
          <div className="flex items-center gap-[10px] whitespace-nowrap text-[13px] font-semibold max-[1200px]:justify-end max-[1200px]:mr-2 ml-1">
            <a
              className="bb-btn-primary !px-[15px] !py-0 !min-h-0 !h-9 sm:!h-10 !text-[12.5px] max-sm:!px-2.5 max-sm:!text-[11px]"
              href="/dubai/healthcare/attend/delegate/"
            >
              Apply for Delegate Pass
            </a>
            <a
              className="bb-btn-outline-dark !px-[15px] !py-0 !min-h-0 !h-9 sm:!h-10 !text-[12.5px] max-sm:!px-2.5 max-sm:!text-[11px] max-[520px]:hidden"
              href="/dubai/healthcare/sponsorship-enquiry/"
            >
              Enquire for Sponsorship
            </a>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="hidden max-[1200px]:flex flex-col justify-center items-center w-10 h-10 rounded-[4px] border border-[#66A5D4]/45 hover:border-[#33B1BD] bg-[#002A4A]/45 text-white transition-all duration-200 outline-none cursor-pointer active:scale-[0.98]"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <div className="relative w-4 h-3.5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-white rounded-[1px] transition-all duration-300 origin-left ${
                  isOpen ? "rotate-45 translate-x-[2px] translate-y-[-1px]" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-white rounded-[1px] transition-all duration-300 ${
                  isOpen ? "opacity-0 scale-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-white rounded-[1px] transition-all duration-300 origin-left ${
                  isOpen ? "-rotate-45 translate-x-[2px] translate-y-[1px]" : ""
                }`}
              />
            </div>
          </button>
        </nav>

        {/* Mobile Slide-Down Menu Overlay */}
        <div
          className={`absolute top-full mt-[6px] left-4 right-4 sm:left-8 sm:right-8 overflow-hidden border border-[#0069B8]/40 rounded-[6px] bg-[#08121E]/98 shadow-[0_18px_48px_rgba(0,0,0,0.65)] backdrop-blur-[24px] transition-all duration-300 ease-out ${
            isOpen
              ? "opacity-100 max-h-[82vh] translate-y-0 visible"
              : "opacity-0 max-h-0 -translate-y-4 invisible pointer-events-none"
          }`}
        >
          <div className="flex flex-col p-6 gap-6 overflow-y-auto max-h-[68vh]">
            <div className="flex flex-col gap-4 text-base font-medium">
              {navItems.map((item) => {
                const hasSubMenu = Boolean(subMenus[item]);
                const isExpanded = expandedMobileItem === item;

                return (
                  <div key={item} className="flex flex-col border-b border-white/10 pb-2 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between py-1">
                      <a
                        href={getNavHref(item)}
                        onClick={() => setIsOpen(false)}
                        className={`hover:text-[#33B1BD] transition-all duration-200 uppercase tracking-[0.12em] text-[13.5px] font-semibold ${
                          item === currentActiveItem ? "text-white" : "text-[#CCE1F1]"
                        }`}
                      >
                        {item}
                      </a>
                      {hasSubMenu && (
                        <button
                          onClick={() => setExpandedMobileItem(isExpanded ? null : item)}
                          className="flex items-center justify-center w-8 h-8 rounded-[4px] border border-[#66A5D4]/45 text-[#CCE1F1] hover:text-[#33B1BD] hover:border-[#33B1BD] transition-all cursor-pointer outline-none"
                          aria-label={`Toggle ${item} sub-menu`}
                        >
                          <span className="transform transition-transform duration-300 font-bold text-[16px]">
                            {isExpanded ? "−" : "+"}
                          </span>
                        </button>
                      )}
                    </div>

                    {hasSubMenu && (
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out pl-4 flex flex-col gap-2.5 ${
                          isExpanded ? "max-h-[340px] opacity-100 mt-2 pb-2" : "max-h-0 opacity-0 pointer-events-none"
                        }`}
                      >
                        {subMenus[item].map((subItem) => {
                          const isSubActive =
                            item === currentActiveItem &&
                            subItem.toLowerCase() === currentSubNavItem.toLowerCase();
                          return (
                            <a
                              key={subItem}
                              href={getSubNavHref(item, subItem)}
                              onClick={() => setIsOpen(false)}
                              className={`text-[14px] py-1 border-l-2 pl-3 transition-colors ${
                                isSubActive
                                  ? "text-[#33B1BD] font-bold border-[#009EAD]"
                                  : "border-[#0069B8]/40 text-[#99C3E3] hover:text-[#33B1BD]"
                              }`}
                            >
                              {subItem}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {hasPeristentSubnav && (
              <div className="flex flex-col gap-2 border-t border-white/10 pt-4">
                <p className="text-[11px] text-[#99C3E3] uppercase tracking-[0.14em] mb-1">
                  Jump to
                </p>
                {filteredSubNavItems.map((item) => {
                  const isSubActive =
                    item.toLowerCase() === currentSubNavItem.toLowerCase() ||
                    (activeSubNavItem && item.toLowerCase() === activeSubNavItem.toLowerCase()) ||
                    (currentHash && currentHash.slice(1).toLowerCase() === item.toLowerCase().replaceAll(" ", "-"));
                  return (
                    <a
                      key={item}
                      href={getSubNavHref(currentActiveItem ?? "", item)}
                      onClick={() => setIsOpen(false)}
                      className={`text-[13px] font-semibold transition-colors hover:text-[#33B1BD] ${
                        isSubActive ? "text-[#33B1BD] font-bold" : "text-[#CCE1F1]"
                      }`}
                    >
                      {item}
                    </a>
                  );
                })}
              </div>
            )}

            {/* Mobile Actions */}
            <div className="flex flex-col gap-3 mt-2">
              <a
                href="/dubai/healthcare/attend/delegate/"
                onClick={() => setIsOpen(false)}
                className="bb-btn-primary w-full text-center"
              >
                Apply for Delegate Pass
              </a>
              <a
                href="/dubai/healthcare/sponsorship-enquiry/"
                onClick={() => setIsOpen(false)}
                className="bb-btn-primary w-full text-center"
              >
                Enquire for Sponsorship
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
