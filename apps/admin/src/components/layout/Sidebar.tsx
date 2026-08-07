import {
  Bot,
  Brain,
  Bus,
  CalendarDays,
  FileText,
  GraduationCap,
  Home,
  Menu,
  School,
  Settings,
  Sparkles,
  Users,
  WalletCards,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

type SidebarProps = {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
};

const navigationItems = [
  {
    label: "Home",
    to: "/",
    icon: Home,
  },
  {
    label: "AI Brain",
    to: "/brain",
    icon: Brain,
  },
{
  label: "Organizations",
  to: "/organizations",
  icon: School,
},
  {
    label: "Students",
    to: "/students",
    icon: GraduationCap,
  },

  {
  label: "Grades",
  to: "/grades",
  icon: GraduationCap,
},
  {
    label: "Teachers",
    to: "/teachers",
    icon: Users,
  },
  {
    label: "Transportation",
    to: "/transportation",
    icon: Bus,
  },
  {
    label: "Fees",
    to: "/fees",
    icon: WalletCards,
  },
  {
    label: "Activities",
    to: "/activities",
    icon: Sparkles,
  },
  {
    label: "Events",
    to: "/events",
    icon: CalendarDays,
  },
  {
    label: "Documents",
    to: "/documents",
    icon: FileText,
  },
  {
    label: "Robot",
    to: "/robot",
    icon: Bot,
  },
];

export function Sidebar({
  mobileOpen = false,
  onMobileClose,
}: SidebarProps) {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onMobileClose}
          style={{
            position: "fixed",
            inset: 0,
            border: "none",
            background: "rgba(15, 23, 42, 0.45)",
            zIndex: 40,
          }}
          className="nova-sidebar-overlay"
        />
      )}

      <aside
        className={`nova-sidebar ${
          mobileOpen ? "nova-sidebar--open" : ""
        }`}
      >
        <div className="nova-sidebar__header">
          <div className="nova-sidebar__brand">
            <div className="nova-sidebar__logo">
              <Brain size={24} />
            </div>

            <div>
              <div className="nova-sidebar__name">
                NOVA
              </div>

              <div className="nova-sidebar__subtitle">
                School AI
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close menu"
            onClick={onMobileClose}
            className="nova-sidebar__close"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="nova-sidebar__navigation">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={onMobileClose}
                className={({ isActive }) =>
                  `nova-sidebar__link ${
                    isActive
                      ? "nova-sidebar__link--active"
                      : ""
                  }`
                }
              >
                <Icon size={19} />

                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="nova-sidebar__footer">
          <NavLink
            to="/settings"
            onClick={onMobileClose}
            className={({ isActive }) =>
              `nova-sidebar__link ${
                isActive
                  ? "nova-sidebar__link--active"
                  : ""
              }`
            }
          >
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>

          <div className="nova-sidebar__school">
            <div className="nova-sidebar__school-logo">
              FS
            </div>

            <div className="nova-sidebar__school-info">
              <strong>Future School</strong>
              <span>AI Brain Ready</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export function SidebarMenuButton({
  onClick,
}: {
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label="Open navigation"
      onClick={onClick}
      className="nova-sidebar-menu-button"
    >
      <Menu size={22} />
    </button>
  );
}