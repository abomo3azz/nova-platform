import { useState } from "react";
import { Outlet } from "react-router-dom";

import { Sidebar } from "../components/layout/Sidebar";
import { SidebarMenuButton } from "../components/layout/Sidebar";

import "../styles/sidebar.css";

export default function DashboardLayout() {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f8fafc",
      }}
    >
      <Sidebar
        mobileOpen={mobileOpen}
        onMobileClose={() =>
          setMobileOpen(false)
        }
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <header
          style={{
            height: 72,
            background: "#fff",
            borderBottom:
              "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent:
              "space-between",
            padding: "0 24px",
            position: "sticky",
            top: 0,
            zIndex: 20,
          }}
        >
          <SidebarMenuButton
            onClick={() =>
              setMobileOpen(true)
            }
          />

          <div>
            <h2
              style={{
                margin: 0,
                fontSize: 20,
              }}
            >
              NOVA AI
            </h2>

            <small
              style={{
                color: "#64748b",
              }}
            >
              School Intelligence Platform
            </small>
          </div>

          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "#2563eb",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent:
                "center",
              fontWeight: 700,
            }}
          >
            A
          </div>
        </header>

        <main
          style={{
            flex: 1,
            padding: 24,
            overflow: "auto",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}