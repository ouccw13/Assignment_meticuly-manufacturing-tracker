"use client";

import type { ResourceLog } from "@/types/manufacturing";
import { getTranslations, type Language } from "@/locales/translations";
import { manufacturingSteps } from "@/types/manufacturing";
import { formatBangkokDateTime  } from "@/utils/datefomatters";

interface AuditLogTableProps {
  logs: ResourceLog[];
  language: Language;
}

export default function AuditLogTable({ logs, language }: AuditLogTableProps) {
  const copy = getTranslations(language);
  const locale = language === "th" ? "th-TH" : "en-US";

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="mt-1 text-lg font-semibold text-slate-900">{copy.consumptionLog}</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {copy.latest(logs.length)}
        </span>
      </div>
      {logs.length === 0 ? (
        <p className="rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          {copy.emptyLogs}
        </p>
      ) : (
        <div className="-mx-5 overflow-x-auto sm:-mx-6">
          <table className="w-full min-w-[640px] border-collapse border border-slate-300 text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
                <th className="border border-slate-300 px-5 py-3 font-semibold sm:px-6">{copy.timestamp}</th>
                <th className="border border-slate-300 px-5 py-3 font-semibold sm:px-6">{copy.order}</th>
                <th className="border border-slate-300 px-5 py-3 font-semibold sm:px-6">{copy.manufacturingStep}</th>
                <th className="border border-slate-300 px-5 py-3 font-semibold sm:px-6">{copy.resource}</th>
                <th className="border border-slate-300 px-5 py-3 text-right font-semibold sm:px-6">{copy.used}</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="text-slate-600">
                  <td className="whitespace-nowrap border border-slate-300 px-5 py-3.5 sm:px-6">
                  { formatBangkokDateTime(log.timestamp)  }
                  </td>
                  <td className="whitespace-nowrap border border-slate-300 px-5 py-3.5 font-medium text-slate-800 sm:px-6">
                    {log.orderCode}
                  </td>
                  <td className="border border-slate-300 px-5 py-3.5 sm:px-6">
                    {copy.steps[manufacturingSteps.findIndex((step) => step.name === log.stepName)]?.full ??
                      log.stepName}
                  </td>
                  <td className="border border-slate-300 px-5 py-3.5 sm:px-6">{copy.formatResource(log.resourceName)}</td>
                  <td className="whitespace-nowrap border border-slate-300 px-5 py-3.5 text-right font-semibold text-slate-800 sm:px-6">
                    {log.amountUsed.toLocaleString(locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
