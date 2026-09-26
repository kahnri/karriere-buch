"use client";

import React, { useState } from "react";
import {
  X,
  CreditCard,
  Receipt,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  FileText,
  Printer,
  Calendar,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { useAuth, isAuthorizedDeveloper } from "@/context/AuthContext";
import { Translations } from "@/locales";

interface BillingModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
}

export function BillingModal({ isOpen, onClose, t }: BillingModalProps) {
  const { user } = useAuth();
  const [loadingPortal, setLoadingPortal] = useState(false);
  const [portalError, setPortalError] = useState<string | null>(null);

  if (!isOpen || !user) return null;

  const isDev = isAuthorizedDeveloper(user.email);
  const isPro = user.isPremium && user.plan !== "free";

  // Financial breakdown calculation based on active tier
  const planPrices: Record<string, { total: number; nameDe: string; nameTr: string; nameEn: string }> = {
    career: { total: 9.99, nameDe: "Karriere-Report (Einmalig)", nameTr: "Kariyer Raporu", nameEn: "Career Report" },
    semester: { total: 9.99, nameDe: "Semester-Pass (Pro All-Access)", nameTr: "Dönemlik Pro Paket", nameEn: "Semester Pass" },
    master: { total: 9.99, nameDe: "Master-Hunter (Jahreszugang)", nameTr: "Master & Yurt Dışı Paketi", nameEn: "Master Hunter" },
    free: { total: 0, nameDe: "Kostenloser Basis-Zugang", nameTr: "Ücretsiz Plan", nameEn: "Free Access" },
  };

  const currentTier = planPrices[user.plan] || planPrices.semester;
  const grossTotal = isDev ? 0 : currentTier.total;
  const vatRate = 0.19; // 19% German MwSt.
  const netAmount = (grossTotal / (1 + vatRate)).toFixed(2);
  const vatAmount = (grossTotal - parseFloat(netAmount)).toFixed(2);

  const handleOpenStripePortal = async () => {
    setLoadingPortal(true);
    setPortalError(null);

    try {
      const res = await fetch("/api/billing/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          sessionId: user.stripeSessionId,
        }),
      });

      const data = await res.json();

      if (data.ok && data.url) {
        window.location.href = data.url;
      } else {
        setPortalError(
          data.error ||
            "Das Stripe-Kundenportal ist momentan noch im Setup-Modus. Ihre Zahlungsbestätigung ist unten aufgeführt."
        );
      }
    } catch (err: any) {
      setPortalError(err.message || "Verbindung zum Rechnungsportal fehlgeschlagen.");
    } finally {
      setLoadingPortal(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150 font-sans">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#161616] border border-[#E6E0D2] dark:border-[#2D2D2D] rounded-3xl shadow-2xl overflow-hidden text-[#121212] dark:text-[#F5F5F5] transition-colors">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[#E6E0D2] dark:border-[#2D2D2D] bg-[#F8F6F0] dark:bg-[#1A1A1A] flex items-center justify-between transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700/60 flex items-center justify-center text-amber-900 dark:text-amber-300 shadow-xs">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#121212] dark:text-white">
                Abonnement & Rechnungen
              </h3>
              <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                Offizielle Zahlungsnachweise & MwSt.-Aufstellung
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#737373] dark:text-[#A3A3A3] hover:text-[#121212] dark:hover:text-white hover:bg-[#F1EDE2] dark:hover:bg-[#262626] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Active Subscription Summary Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50/30 dark:from-amber-950/20 dark:to-[#1A1A1A] border border-amber-200/80 dark:border-amber-800/50 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  Aktiver Plan
                </span>
                <h4 className="text-base font-extrabold text-[#121212] dark:text-white mt-0.5">
                  {user.planName || currentTier.nameDe}
                </h4>
                <p className="text-xs text-[#666666] dark:text-[#A3A3A3] mt-0.5 font-mono">
                  {user.email}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Aktiv</span>
              </span>
            </div>

            <div className="pt-2 border-t border-amber-200/60 dark:border-amber-800/40 flex items-center justify-between text-xs text-[#555555] dark:text-[#B3B3B3]">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Aktiviert am:</span>
              </span>
              <span className="font-semibold text-[#121212] dark:text-white">
                {new Date(user.createdAt || Date.now()).toLocaleDateString("de-DE", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* German Tax & Price Breakdown (Rechnungsdetails) */}
          <div className="p-4 rounded-2xl bg-[#F8F6F0] dark:bg-[#202020] border border-[#E6E0D2] dark:border-[#2C2C2C] space-y-2.5">
            <div className="flex items-center justify-between text-xs font-bold text-[#121212] dark:text-white pb-2 border-b border-[#E6E0D2] dark:border-[#2D2D2D]">
              <span>Zahlungsaufstellung (Deutschland / DACH)</span>
              <span className="text-[10px] font-mono text-[#888888]">ISO EUR (€)</span>
            </div>

            <div className="flex items-center justify-between text-xs text-[#666666] dark:text-[#A3A3A3]">
              <span>Nettobetrag:</span>
              <span className="font-mono">{netAmount} €</span>
            </div>

            <div className="flex items-center justify-between text-xs text-[#666666] dark:text-[#A3A3A3]">
              <span>19% MwSt. (Umsatzsteuer):</span>
              <span className="font-mono">{vatAmount} €</span>
            </div>

            <div className="pt-2 border-t border-[#E6E0D2] dark:border-[#2D2D2D] flex items-center justify-between text-sm font-black text-[#121212] dark:text-white">
              <span>Gesamtbetrag (Brutto):</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {grossTotal.toFixed(2)} €
              </span>
            </div>

            {user.stripeSessionId && (
              <div className="pt-2 text-[10px] text-[#888888] font-mono truncate">
                Transaktions-Ref: {user.stripeSessionId}
              </div>
            )}
          </div>

          {portalError && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{portalError}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-2 pt-1">
            {/* Open Official Stripe Customer Portal */}
            <button
              onClick={handleOpenStripePortal}
              disabled={loadingPortal}
              className="w-full py-3 px-4 rounded-2xl bg-[#121212] dark:bg-white hover:bg-[#2A2A2A] dark:hover:bg-[#EAEAEA] text-white dark:text-[#121212] text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer disabled:opacity-60"
            >
              <CreditCard className="w-4 h-4" />
              <span>
                {loadingPortal
                  ? "Stripe Portal wird geladen..."
                  : "Offizielles Stripe-Kundenportal öffnen"}
              </span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </button>

            {/* Print / Save Receipt Button */}
            <button
              onClick={handlePrint}
              className="w-full py-2.5 px-4 rounded-2xl border border-[#D5D0C5] dark:border-[#333333] hover:bg-[#F8F6F0] dark:hover:bg-[#262626] text-xs font-semibold text-[#444444] dark:text-[#CCCCCC] flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Zahlungsbeleg drucken / als PDF sichern</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[11px] text-[#888888] text-center pt-2 border-t border-[#F1EDE2] dark:border-[#262626]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Vollständig DSGVO-konforme Abrechnung über Stripe Payments Europe Ltd.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
