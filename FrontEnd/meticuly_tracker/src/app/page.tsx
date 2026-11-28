"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import AuditLogTable from "@/components/AuditLogTable";
import CreateOrderModal from "@/components/CreateOrderModal";
import KanbanBoard from "@/components/KanbanBoard";
import ResourceInventory from "@/components/ResourceInventory";
import { getTranslations, type Language } from "@/locales/translations";
import { manufacturingApi } from "@/services/api";
import type { ManufacturingOrder, Resource, ResourceLog } from "@/types/manufacturing";
import Swal from "sweetalert2";

type DashboardSection = "overview" | "production" | "resources" | "audit-log";

async function showErrorAlert(error: unknown, language: Language, fallbackMessage: string) {
  const copy = getTranslations(language);
  const message = error instanceof Error ? error.message : fallbackMessage;
  const details = copy.formatError(message);
  const text = message.toLowerCase().includes("fetch")
    ? `${details}\n${copy.backendHint(process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:5099")}`
    : details;

  await Swal.fire({
    icon: "error",
    title: copy.requestError,
    text,
    confirmButtonText: copy.alertConfirm,
  });
}

async function fetchDashboardData() {
  const [resources, orders, logs] = await Promise.all([
    manufacturingApi.getResources(),
    manufacturingApi.getOrders(),
    manufacturingApi.getRecentLogs(),
  ]);
  return { resources, orders, logs };
}

export default function Home() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [orders, setOrders] = useState<ManufacturingOrder[]>([]);
  const [logs, setLogs] = useState<ResourceLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCreatingOrder, setIsCreatingOrder] = useState(false);
  const [pendingOrderId, setPendingOrderId] = useState<number | null>(null);
  const [pendingDeleteOrderId, setPendingDeleteOrderId] = useState<number | null>(null);
  const [pendingResourceId, setPendingResourceId] = useState<number | null>(null);
  const [language, setLanguage] = useState<Language>("th");
  const languageRef = useRef(language);
  const [activeSection, setActiveSection] = useState<DashboardSection>("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const copy = getTranslations(language);

  async function refreshDashboard() {
    try {
      const data = await fetchDashboardData();
      setResources(data.resources);
      setOrders(data.orders);
      setLogs(data.logs);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    void fetchDashboardData()
      .then((data) => {
        if (!active) return;
        setResources(data.resources);
        setOrders(data.orders);
        setLogs(data.logs);
      })
      .catch((error: unknown) => {
        if (!active) return;
        void showErrorAlert(error, languageRef.current, "Could not load manufacturing data.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    languageRef.current = language;
    document.documentElement.lang = language;
  }, [language]);

  const completedOrders = useMemo(
    () => orders.filter((order) => order.currentStep === 4).length,
    [orders],
  );
  const activeOrders = orders.length - completedOrders;
  const lowStockCount = resources.filter(
    (resource) => resource.maxStock > 0 && resource.currentStock / resource.maxStock <= 0.25,
  ).length;

  async function handleAdvance(orderId: number) {
    setPendingOrderId(orderId);
    try {
      await manufacturingApi.advanceOrder(orderId);
      await refreshDashboard();
    } catch (error) {
      await showErrorAlert(error, language, "Could not advance this order.");
    } finally {
      setPendingOrderId(null);
    }
  }

  async function handleDeleteOrder(order: ManufacturingOrder) {
    const productName = order.productName?.trim() || copy.noProductName;
    const result = await Swal.fire({
      title: copy.confirmDeleteOrder(productName),
      text: copy.messageConfirmDeleteOrder,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#10B981",
      cancelButtonColor: "#6B7280",
      confirmButtonText: copy.confirmAction,
      cancelButtonText: copy.cancel,
    });
    if (!result.isConfirmed) return;

    setPendingDeleteOrderId(order.id);
    try {
      await manufacturingApi.deleteOrder(order.id);
      await refreshDashboard();
    } catch (error) {
      await showErrorAlert(error, language, "Could not delete this order.");
    } finally {
      setPendingDeleteOrderId(null);
    }
  }

  async function handleRestock(resourceId: number) {
    setPendingResourceId(resourceId);
    try {
      await manufacturingApi.restockResource(resourceId);
      await refreshDashboard();
    } catch (error) {
      await showErrorAlert(error, language, "Could not restock this resource.");
    } finally {
      setPendingResourceId(null);
    }
  }

  async function handleCreateOrder(patientName: string, productName: string): Promise<boolean> {
    setIsCreatingOrder(true);
    try {
      await manufacturingApi.createOrder(patientName, productName);
      await refreshDashboard();
      if (activeSection === "overview") {
        setActiveSection("production");
      }
      return true;
    } catch (error) {
      await showErrorAlert(error, language, "Could not create this order.");
      return false;
    } finally {
      setIsCreatingOrder(false);
    }
  }

  async function handleRefresh() {
    setIsLoading(true);
    try {
      await refreshDashboard();
    } catch (error) {
      await showErrorAlert(error, language, "Could not load manufacturing data.");
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        {isSidebarOpen && (
          <button
            type="button"
            aria-label={copy.closeMenu}
            className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        <aside
          id="dashboard-sidebar"
          className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 shrink-0 flex-col border-r border-slate-200 bg-white p-6 transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:z-auto ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <a className="flex items-center gap-3" href="#" aria-label={`Meticuly ${copy.manufacturing} dashboard`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-sm font-bold text-white">
                M
              </span>
              <span>
                <span className="block text-sm font-bold tracking-wide text-slate-900">METICULY</span>
                <span className="block text-xs leading-5 text-slate-500">{copy.siteTitle}</span>
              </span>
            </a>
            <button
              type="button"
              aria-label={copy.closeMenu}
              onClick={() => setIsSidebarOpen(false)}
              className="rounded-lg px-2 py-1 text-xl leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            >
              ×
            </button>
          </div>
          <nav className="mt-12 space-y-2" aria-label={copy.dashboard}>
            {(
              [
                { id: "overview", label: copy.dashboard, icon: "▦" },
                { id: "production", label: copy.productionBoard, icon: "◫" },
                { id: "resources", label: copy.resources, icon: "◉" },
                { id: "audit-log", label: copy.auditTrail, icon: "≡" },
              ] as const
            ).map((item) => {
              const isActive = activeSection === item.id;

              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsSidebarOpen(false);
                  }}
                  aria-current={isActive ? "page" : undefined}
                  aria-pressed={isActive}
                  className={`w-full text-left flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                    isActive
                      ? "border-emerald-700 bg-emerald-50 font-semibold text-emerald-800"
                      : "border-transparent font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4">
              <div className="flex items-center gap-3 lg:hidden">
                <button
                  type="button"
                  aria-label={isSidebarOpen ? copy.closeMenu : copy.openMenu}
                  aria-expanded={isSidebarOpen}
                  aria-controls="dashboard-sidebar"
                  onClick={() => setIsSidebarOpen((open) => !open)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-lg text-slate-700 shadow-sm"
                >
                  {isSidebarOpen ? "×" : "☰"}
                </button>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-700 text-sm font-bold text-white">
                  M
                </span>
                <span className="text-sm font-bold tracking-wide">METICULY</span>
              </div>
              <div className="hidden lg:block">
                <p className="text-xs font-medium text-slate-400">{copy.breadcrumb}</p>
                <h1 className="mt-0.5 text-base font-semibold">{copy.siteTitle}</h1>
              </div>
              <div className="ml-auto flex items-center gap-3">
                <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
                  <span className="sr-only">{copy.languageLabel}</span>
                  <select
                    aria-label={copy.languageLabel}
                    className="cursor-pointer bg-transparent font-semibold text-slate-700 outline-none"
                    onChange={(event) => setLanguage(event.target.value === "th" ? "th" : "en")}
                    value={language}
                  >
                    <option value="en">English</option>
                    <option value="th">ภาษาไทย</option>
                  </select>
                </label>
                <div className="hidden text-right sm:block">
                  <p className="text-xs font-medium text-slate-700">{copy.team}</p>
                  <p className="text-[11px] text-slate-400">{copy.workspace}</p>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                  MT
                </div>
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1320px] space-y-6 p-4 sm:p-6 lg:p-8">
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => void handleRefresh()}
                disabled={isLoading}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
              >
                {isLoading ? copy.refreshing : copy.refresh}
              </button>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(true)}
                className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800"
              >
                <span aria-hidden="true" className="mr-2">+</span>
                {copy.createOrder}
              </button>
            </div>
            {isLoading ? (
              <div className="space-y-6" aria-label={copy.loadingDashboard} aria-busy="true">
                <div className="h-56 animate-pulse rounded-2xl bg-white shadow-sm" />
                <div className="h-80 animate-pulse rounded-2xl bg-white shadow-sm" />
              </div>
            ) : activeSection === "overview" ? (
              <section className="space-y-5">
                <div>
                  <p className="text-sm font-medium text-emerald-700">{copy.liveOverview}</p>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    {copy.overviewTitle}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    {copy.overviewDescription}
                  </p>
                </div>
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label={copy.productionMetrics}>
                  <MetricCard label={copy.totalOrders} value={orders.length} accent="emerald" detail={copy.acrossAllSteps} />
                  <MetricCard label={copy.inProduction} value={activeOrders} accent="blue" detail={copy.currentlyInWorkflow} />
                  <MetricCard label={copy.completed} value={completedOrders} accent="violet" detail={copy.readyForDelivery} />
                  <MetricCard
                    label={copy.lowStockAlerts}
                    value={lowStockCount}
                    accent={lowStockCount > 0 ? "amber" : "emerald"}
                    detail={lowStockCount > 0 ? copy.lowStockThreshold : copy.allResourcesHealthy}
                  />
                </section>
              </section>
            ) : activeSection === "resources" ? (
              <ResourceInventory
                resources={resources}
                pendingResourceId={pendingResourceId}
                onRestock={(resourceId) => void handleRestock(resourceId)}
                language={language}
              />
            ) : activeSection === "production" ? (
              <KanbanBoard
                orders={orders}
                pendingOrderId={pendingOrderId}
                pendingDeleteOrderId={pendingDeleteOrderId}
                onAdvance={(orderId) => void handleAdvance(orderId)}
                onDelete={(order) => void handleDeleteOrder(order)}
                language={language}
              />
            ) : (
              <AuditLogTable logs={logs} language={language} />
            )}
          </div>
        </div>
      </div>

      <CreateOrderModal
        isOpen={isCreateModalOpen}
        isSubmitting={isCreatingOrder}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={handleCreateOrder}
        existingCaseNumbers={orders.map((order) => order.patientName)}
        language={language}
      />
    </main>
  );
}

interface MetricCardProps {
  label: string;
  value: number;
  accent: "emerald" | "blue" | "violet" | "amber";
  detail: string;
}

function MetricCard({ label, value, accent, detail }: MetricCardProps) {
  const accentClasses = {
    emerald: "bg-emerald-50 text-emerald-700",
    blue: "bg-blue-50 text-blue-700",
    violet: "bg-violet-50 text-violet-700",
    amber: "bg-amber-50 text-amber-700",
  };

  return (
    <article className="rounded-2xl border border-slate-400 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`h-2.5 w-2.5 rounded-full ${accentClasses[accent]}`} aria-hidden="true" />
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{detail}</p>
    </article>
  );
}
