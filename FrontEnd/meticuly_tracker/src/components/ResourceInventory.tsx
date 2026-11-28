"use client";

import type { Resource } from "@/types/manufacturing";
import { getTranslations, type Language } from "@/locales/translations";

interface ResourceInventoryProps {
  resources: Resource[];
  pendingResourceId: number | null;
  onRestock: (resourceId: number) => void;
  language: Language;
}

export default function ResourceInventory({
  resources,
  pendingResourceId,
  onRestock,
  language,
}: ResourceInventoryProps) {
  const copy = getTranslations(language);
  const locale = language === "th" ? "th-TH" : "en-US";
  const lowStockCount = resources.filter(
    (resource) => resource.maxStock > 0 && resource.currentStock / resource.maxStock <= 0.25,
  ).length;

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            {copy.materialsCapacity}
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">{copy.resourceInventory}</h2>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {copy.tracked(resources.length)}
          </span>
          {lowStockCount > 0 && (
            <span
              aria-live="polite"
              className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800"
            >
              {copy.lowStockBadge(lowStockCount)}
            </span>
          )}
        </div>
      </div>

      {resources.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          {copy.noResources}
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {resources.map((resource) => {
            const percentage =
              resource.maxStock > 0
                ? Math.min(100, Math.max(0, (resource.currentStock / resource.maxStock) * 100))
                : 0;
            const isLow = percentage <= 25;

            return (
              <article key={resource.id} className="rounded-xl border border-slate-400 bg-slate-50/70 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium text-slate-800">{copy.formatResource(resource.name)}</h3>
                    <p className="mt-1 text-xs text-slate-500">{copy.availableStock}</p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      isLow ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {isLow ? copy.low : copy.healthy}
                  </span>
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-semibold tracking-tight text-slate-900">
                    {resource.currentStock.toLocaleString(locale)}
                  </span>
                  <span className="text-sm text-slate-500">{copy.formatUnit(resource.unit)}</span>
                  <span className="ml-auto text-xs text-slate-400">
                    {copy.of} {resource.maxStock.toLocaleString(locale)}
                  </span>
                </div>
                <div
                  className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"
                  role="progressbar"
                  aria-label={copy.resourceStock(copy.formatResource(resource.name))}
                  aria-valuemin={0}
                  aria-valuemax={resource.maxStock}
                  aria-valuenow={resource.currentStock}
                >
                  <div
                    className={`h-full rounded-full transition-all ${
                      isLow ? "bg-amber-500" : "bg-emerald-500"
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onRestock(resource.id)}
                  disabled={pendingResourceId === resource.id || resource.currentStock >= resource.maxStock}
                  className="mt-4 w-full rounded-lg border-2 border-emerald-600 bg-white px-3 py-2 text-sm font-medium text-emerald-700 transition hover:border-emerald-700 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:border-slate-400 disabled:bg-slate-100 disabled:text-slate-600 disabled:opacity-100"
                >
                  {pendingResourceId === resource.id
                    ? copy.restocking
                    : resource.currentStock >= resource.maxStock
                      ? copy.stockAtCapacity
                      : copy.restockToCapacity}
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
