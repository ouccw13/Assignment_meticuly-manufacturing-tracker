"use client";

import { manufacturingSteps, type ManufacturingOrder } from "@/types/manufacturing";
import { getTranslations, type Language } from "@/locales/translations";

interface KanbanBoardProps {
  orders: ManufacturingOrder[];
  pendingOrderId: number | null;
  pendingDeleteOrderId: number | null;
  onAdvance: (orderId: number) => void;
  onDelete: (order: ManufacturingOrder) => void;
  language: Language;
}

export default function KanbanBoard({
  orders,
  pendingOrderId,
  pendingDeleteOrderId,
  onAdvance,
  onDelete,
  language,
}: KanbanBoardProps) {
  const copy = getTranslations(language);
  const locale = language === "th" ? "th-TH" : "en-US";
  const completedOrders = orders.filter((order) => order.currentStep === 4).length;
  const inProductionOrders = orders.length - completedOrders;

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <BoardSummaryCard label={copy.summaryAllOrders} value={orders.length} locale={locale} borderClass="border-red-400" />
        <BoardSummaryCard label={copy.summaryInProduction} value={inProductionOrders} locale={locale} borderClass="border-yellow-400" />
        <BoardSummaryCard label={copy.summaryCompleted} value={completedOrders} locale={locale} borderClass="border-emerald-500" />
      </div>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            {copy.productionPipeline}
          </p>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">{copy.manufacturingBoard}</h2>
        </div>
        <p className="text-sm text-slate-500">{copy.activeOrders(orders.length)}</p>
      </div>

      <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:-mx-6 sm:px-6">
        <div className="grid min-w-[1000px] grid-cols-4 gap-4">
          {manufacturingSteps.map((step, index) => {
            const stepCopy = copy.steps[index];
            const stepOrders = orders.filter((order) => order.currentStep === step.number);

            return (
              <div key={step.number} className="min-w-0">
                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">{stepCopy.short}</h3>
                      <p className="text-[11px] text-slate-400">{stepCopy.full}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
                    {stepOrders.length} {copy.worksUnit}
                  </span>
                </div>

                <div className="space-y-3">
                  {stepOrders.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-200 px-3 py-7 text-center text-xs text-slate-400">
                      {copy.noOrdersInStep}
                    </div>
                  ) : (
                    stepOrders.map((order) => (
                      <article key={order.id} className="rounded-xl border border-slate-400 bg-white p-4 shadow-sm">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[11px] font-semibold tracking-wide text-emerald-700">
                            {order.orderCode}
                          </span>
                          <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-500">
                            {copy.step(step.number)}
                          </span>
                        </div>
                        <h4 className="mt-3 text-xs text-slate-900">
                          {copy.titleProductName}: {order.productName?.trim() || copy.noProductName}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500">
                          {copy.customerLabel}: {order.patientName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {copy.created(new Date(order.createdAt).toLocaleDateString(locale))}
                        </p>
                        {index < manufacturingSteps.length - 1 ? (
                          <div className="mt-4 space-y-2">
                            <button
                              type="button"
                              onClick={() => onAdvance(order.id)}
                              disabled={pendingOrderId === order.id || pendingDeleteOrderId === order.id}
                              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-wait disabled:opacity-60"
                            >
                              {pendingOrderId === order.id
                                ? copy.advancing
                                : copy.advanceOrderLabel(order.currentStep)}
                            </button>
                            {order.currentStep === 1 && (
                              <button
                                type="button"
                                onClick={() => onDelete(order)}
                                disabled={pendingDeleteOrderId === order.id || pendingOrderId === order.id}
                                className="w-full rounded-lg border border-rose-350 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-50 disabled:cursor-wait disabled:opacity-60"
                              >
                                {pendingDeleteOrderId === order.id ? copy.deletingOrder : copy.deleteOrder}
                              </button>
                            )}
                          </div>
                        ) : (
                          <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-center text-xs font-semibold text-emerald-700">
                            {copy.manufacturingComplete}
                          </p>
                        )}
                      </article>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function BoardSummaryCard({
  label,
  value,
  locale,
  borderClass,
}: {
  label: string;
  value: number;
  locale: string;
  borderClass: string;
}) {
  return (
    <div className={`flex items-center justify-between rounded-xl border ${borderClass} bg-white px-4 py-3`}>
      <span className="text-sm font-medium text-slate-600">{label}</span>
      <span className="text-xl font-bold tabular-nums text-slate-900">{value.toLocaleString(locale)}</span>
    </div>
  );
}
