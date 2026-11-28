"use client";

import { useState, type FormEvent } from "react";
import { getTranslations, type Language } from "@/locales/translations";

interface CreateOrderModalProps {
  isOpen: boolean;
  isSubmitting: boolean;
  onClose: () => void;
  onCreate: (patientName: string, productName: string) => Promise<boolean>;
  existingCaseNumbers: string[];
  language: Language;
}

export default function CreateOrderModal({
  isOpen,
  isSubmitting,
  onClose,
  onCreate,
  existingCaseNumbers,
  language,
}: CreateOrderModalProps) {
  const [patientName, setPatientName] = useState("");
  const [productName, setProductName] = useState("");
  const copy = getTranslations(language);
  const normalizedPatientName = patientName.trim().toLocaleLowerCase();
  const isDuplicateCase =
    normalizedPatientName.length > 0 &&
    existingCaseNumbers.some(
      (caseNumber) => caseNumber.trim().toLocaleLowerCase() === normalizedPatientName,
    );

  if (!isOpen) return null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isDuplicateCase) return;

    const created = await onCreate(patientName.trim(), productName.trim());
    if (created) {
      setPatientName("");
      setProductName("");
      onClose();
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) onClose();
      }}
    >
      <section
        aria-labelledby="create-order-title"
        aria-modal="true"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        role="dialog"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700">
              {copy.newProductionJob}
            </p>
            <h2 id="create-order-title" className="mt-1 text-xl font-semibold text-slate-900">
              {copy.createOrder}
            </h2>
          </div>
          <button
            type="button"
            aria-label={copy.closeDialog}
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg px-2 py-1 text-xl leading-none text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            ×
          </button>
        </div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900" role="note">
          {copy.modalDescription}
        </div>
        <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm font-medium text-slate-700" htmlFor="patient-name">
            {copy.customerReference}
          </label>
          <input
            id="patient-name"
            autoFocus
            maxLength={100}
            minLength={1}
            onChange={(event) => setPatientName(event.target.value)}
            placeholder={copy.casePlaceholder}
            required
            value={patientName}
            aria-invalid={isDuplicateCase}
            aria-describedby={isDuplicateCase ? "duplicate-case-error" : undefined}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
          />
          {isDuplicateCase && (
            <div
              id="duplicate-case-error"
              className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm font-medium text-rose-800"
              role="alert"
            >
              {copy.duplicateCaseError(patientName.trim())}
            </div>
          )}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700" htmlFor="product-name">
              {copy.productName}
            </label>
            <input
              id="product-name"
              maxLength={150}
              minLength={1}
              onChange={(event) => setProductName(event.target.value)}
              placeholder={copy.productPlaceholder}
              required
              value={productName}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              {copy.cancel}
            </button>
            <button
              type="submit"
              disabled={isSubmitting || isDuplicateCase || !patientName.trim() || !productName.trim()}
              className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? copy.creating : copy.createOrderSubmit}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
