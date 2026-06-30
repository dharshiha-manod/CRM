/**
 * ============================================================
 * components/Sidebar.jsx — Standalone CRM version
 * ============================================================
 */

import "../styles/Sidebar.css";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Users, HeartHandshake, Search, ChevronDown } from "lucide-react";
import { hasFeature, FEATURES, getPlanLabel } from "../planAccess";
import { usePermissions } from "../context/PermissionsContext";
import { FEATURE_PERM_MAP } from "../featurePermissionMap";

const navItems = [
  
  {
    label: "CRM", icon: HeartHandshake, path: "/crm", feature: FEATURES.CRM,
    children: [
      { label: "Dashboard",  path: "/crm" },
      { label: "Leads",      path: "/crm/leads" },
      { label: "Follow Ups", path: "/crm/follow-ups" },
      { label: "Campaigns",  path: "/crm/campaigns" },
      { label: "Proposals",  path: "/crm/proposals" },
      { label: "Templates",  path: "/crm/templates" },
      { label: "Contacts",   path: "/crm/contacts-login" },
      { label: "Reports",    path: "/crm/reports" },
      { label: "Sources",    path: "/crm/sources" },
      { label: "Settings",   path: "/crm/settings" },
    ],
  },
];

function childMatches(c, pathname) {
  return pathname === c.path || pathname.startsWith(c.path + "/");
}

function checkActive(item, pathname) {
  if (item.children) return item.children.some((c) => childMatches(c, pathname));
  if (item.path === "/") return pathname === "/";
  return pathname.startsWith(item.path);
}

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [search, setSearch] = useState("");

  const { hasPermission, loaded, isAdmin, userName, userRole, userAvatar } = usePermissions();
  const planLabel = getPlanLabel();

  const visibleItems = navItems.filter((it) => hasFeature(it.feature));

  const q = search.toLowerCase().trim();
  const filtered = q
    ? visibleItems.filter(
        (it) =>
          it.label.toLowerCase().includes(q) ||
          it.children?.some((c) => c.label.toLowerCase().includes(q))
      )
    : visibleItems;

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C8.2 2 5 4.8 5 9c0 5.8 7 13 7 13s7-7.2 7-13c0-4.2-3.2-7-7-7z" fill="white" opacity="0.9"/>
            <circle cx="12" cy="9" r="2.5" fill="rgba(26,61,43,0.7)"/>
          </svg>
        </div>
        <div>
          <div className="sidebar-logo-text">Manod CRM</div>
          <div className="sidebar-logo-sub">Customer Management</div>
        </div>
      </div>

      <div className="sidebar-search">
        <span className="sidebar-search-icon"><Search size={14} /></span>
        <input
          className="sidebar-search-input"
          placeholder="Search menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <nav className="sidebar-nav">
        {filtered.map((item) => {
          const Icon = item.icon;
          const active = checkActive(item, location.pathname);
          const open = openMenu === item.label;

          return (
            <div key={item.label} className="sidebar-item-wrapper">
              {item.children ? (
                <div
                  className={`sidebar-item${active ? " active" : ""}`}
                  onClick={() => setOpenMenu(open ? null : item.label)}
                >
                  <span className="sidebar-item-icon">{Icon && <Icon size={16} strokeWidth={1.8} />}</span>
                  <span className="sidebar-item-label">{item.label}</span>
                  <span className={`sidebar-chevron${open ? " rotated" : ""}`}>
                    <ChevronDown size={13} strokeWidth={2.2} />
                  </span>
                </div>
              ) : (
                <Link to={item.path} className={`sidebar-item${active ? " active" : ""}`}>
                  <span className="sidebar-item-icon">{Icon && <Icon size={16} strokeWidth={1.8} />}</span>
                  <span className="sidebar-item-label">{item.label}</span>
                </Link>
              )}

              {item.children && open && (
                <div className="sidebar-submenu">
                  {item.children
                    .filter((c) => !q || c.label.toLowerCase().includes(q))
                    .map((child) => {
                      const ca = childMatches(child, location.pathname);
                      return (
                        <Link key={child.label} to={child.path} className={`sidebar-subitem${ca ? " active" : ""}`}>
                          <span className="sidebar-subitem-dot" />
                          {child.label}
                        </Link>
                      );
                    })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div
        className="sidebar-user"
        onClick={() => navigate("/profile")}
        style={{ cursor: "pointer", borderRadius: "10px" }}
      >
        <div className="sidebar-user-avatar">{userAvatar || "U"}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="sidebar-user-name" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {userName || "User"}
          </div>
          <div className="sidebar-user-role">{userRole || "—"}</div>
        </div>
      </div>
    </aside>
  );
}