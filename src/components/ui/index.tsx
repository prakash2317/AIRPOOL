"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X, Sparkles } from "lucide-react";

// ============================================================
// TYPES
// ============================================================

export type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  type: ToastType;
  message: string;
  title?: string;
  duration?: number;
}

// ============================================================
// TOAST CONTEXT & HOOK
// ============================================================

const ToastContext = React.createContext<{
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
} | null>(null);

let toastCounter = 0;
let messageCounter = 0;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = `toast-${++toastCounter}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => removeToast(id), toast.duration ?? 4000);
  }, [removeToast]);

  const icons = {
    success: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
    error:   <AlertCircle  className="w-4 h-4 text-red-500 shrink-0" />,
    info:    <Info         className="w-4 h-4 text-blue-500 shrink-0" />,
    warning: <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />,
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            {icons[t.type]}
            <div className="flex-1">
              {t.title && <div className="font-semibold text-xs mb-0.5">{t.title}</div>}
              <div>{t.message}</div>
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="opacity-50 hover:opacity-100 transition ml-2 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = React.useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}

// ============================================================
// BUTTON COMPONENTS
// ============================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  size?: "sm" | "md" | "lg";
}

export function PrimaryButton({
  children,
  loading,
  icon,
  fullWidth,
  size = "md",
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const sizes = {
    sm: "px-4 py-2 text-xs rounded-xl",
    md: "px-5 py-2.5 text-sm rounded-xl",
    lg: "px-6 py-3.5 text-sm rounded-2xl",
  };
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`
        interactive-btn inline-flex items-center justify-center gap-2 font-semibold
        bg-[#f7c948] hover:bg-[#ffd76a] active:bg-[#f1bc2f]
        text-[#090d14] shadow-[0_12px_30px_-10px_rgba(247,201,72,0.45)]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-[#090d14]/30 border-t-[#090d14] rounded-full animate-spin" />
          <span>Loading…</span>
        </>
      ) : (
        <>
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
}

export function SecondaryButton({
  children,
  loading,
  icon,
  fullWidth,
  size = "md",
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const sizes = {
    sm: "px-4 py-2 text-xs rounded-xl",
    md: "px-5 py-2.5 text-sm rounded-xl",
    lg: "px-6 py-3.5 text-sm rounded-2xl",
  };
  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`
        interactive-btn inline-flex items-center justify-center gap-2 font-semibold
        bg-[#0f1722] hover:bg-[#152336] active:bg-[#0b1420]
        text-[#f5f7fa] border border-[#f7c948]/25 hover:border-[#f7c948]/45
        shadow-[0_10px_25px_-14px_rgba(0,0,0,.6)]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-slate-400/40 border-t-[#f7c948] rounded-full animate-spin" />
      ) : (
        <>
          {icon && <span className="shrink-0">{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
}

export function DangerButton({ children, ...props }: ButtonProps) {
  return (
    <PrimaryButton
      {...props}
      className={`!bg-[#E34D59] hover:!bg-red-700 !shadow-none ${props.className ?? ""}`}
    >
      {children}
    </PrimaryButton>
  );
}

// ============================================================
// INPUT FIELD
// ============================================================

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  suffix?: React.ReactNode;
}

export function InputField({
  label,
  error,
  hint,
  icon,
  suffix,
  className = "",
  id,
  ...props
}: InputFieldProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-white">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9aa8ba] pointer-events-none">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={`
            ap-input
            ${icon ? "pl-10" : ""}
            ${suffix ? "pr-10" : ""}
            ${error ? "!border-[#E34D59] !ring-0 focus:!ring-[rgba(227,77,89,.15)]" : ""}
            ${className}
          `}
          {...props}
        />
        {suffix && (
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9aa8ba]">
            {suffix}
          </span>
        )}
      </div>
      {error && <p className="text-xs text-[#E34D59] font-medium">{error}</p>}
      {hint && !error && <p className="text-xs text-[#9aa8ba]">{hint}</p>}
    </div>
  );
}

// ============================================================
// SELECT FIELD
// ============================================================

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
}

export function SelectField({
  label,
  error,
  hint,
  icon,
  children,
  className = "",
  id,
  ...props
}: SelectFieldProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className="space-y-1.5">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[#182230]">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#667085] pointer-events-none z-10">
            {icon}
          </span>
        )}
        <select
          id={inputId}
          className={`
            ap-input appearance-none pr-8
            ${icon ? "pl-10" : ""}
            ${error ? "!border-[#E34D59]" : ""}
            ${className}
          `}
          {...props}
        >
          {children}
        </select>
        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#667085]">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>
      {error && <p className="text-xs text-[#E34D59] font-medium">{error}</p>}
      {hint && !error && <p className="text-xs text-[#667085]">{hint}</p>}
    </div>
  );
}

// ============================================================
// STATUS BADGE
// ============================================================

type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral" | "navy";

export function StatusBadge({
  children,
  variant = "neutral",
  dot = false,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
}) {
  const dotColors: Record<BadgeVariant, string> = {
    success: "bg-[#34d399]",
    warning: "bg-[#fbbf24]",
    danger: "bg-[#f87171]",
    info: "bg-[#7cc4ff]",
    neutral: "bg-[#9aa8ba]",
    navy: "bg-[#f7c948]",
  };
  return (
    <span className={`badge badge-${variant}`}>
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
}

// ============================================================
// AIRPLANE LOADER & MOTION VISUALS
// ============================================================

export function AirplaneLoader({
  message = "Calibrating RGIA Flight Coordinates & Groups...",
  subMessage = "Rajiv Gandhi International Airport (HYD) Terminal 1",
  compact = false,
}: {
  message?: string;
  subMessage?: string;
  compact?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center justify-center ${compact ? "p-4 space-y-3" : "py-10 px-6 space-y-5 text-center animate-page-enter"}`}>
      {/* Flight Radar Visual with Banking Airplane */}
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Pulsing Concentric Radar Rings */}
        <div className="absolute inset-0 rounded-full border border-[#f7c948]/20 animate-pulse-ring" />
        <div className="absolute inset-2.5 rounded-full border border-[#f7c948]/30" />
        <div className="absolute inset-5 rounded-full border border-dashed border-[#7cc4ff]/30 animate-radar" />

        {/* Ambient Center Glow */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#090e17] via-[#101b2a] to-[#1c2e47] border border-[#f7c948]/40 flex items-center justify-center shadow-[0_0_28px_rgba(247,201,72,0.22)]">
          <div className="animate-plane-fly">
            <svg
              className="w-7 h-7 text-[#f7c948]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
            </svg>
          </div>
        </div>

        {/* Orbiting Beacon Blip */}
        <div className="absolute top-1 right-2.5 w-2 h-2 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399] animate-pulse" />
      </div>

      <div className="space-y-1 max-w-sm">
        <div className="text-sm font-bold text-[#f5f7fa] tracking-tight">
          {message}
        </div>
        {subMessage && (
          <p className="text-xs text-[#9aa8ba] font-mono tracking-wide">
            {subMessage}
          </p>
        )}
      </div>

      {/* Flight Telemetry Status Bar */}
      <div className="flex items-center gap-3 text-[10px] font-mono text-[#f7c948] bg-[#0c1320] px-3.5 py-1.5 rounded-full border border-[#f7c948]/20 shadow-inner">
        <span className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-ping" />
          RADAR 128.45 MHz
        </span>
        <span className="text-[#9aa8ba]">•</span>
        <span>ALT 10,000 FT</span>
        <span className="text-[#9aa8ba]">•</span>
        <span className="text-[#7cc4ff]">HYD ORR</span>
      </div>
    </div>
  );
}

// ============================================================
// STAT CARD
// ============================================================

export function StatCard({
  label,
  value,
  change,
  icon,
  color = "blue",
  loading = false,
}: {
  label: string;
  value: string | number;
  change?: string;
  icon?: React.ReactNode;
  color?: "blue" | "green" | "red" | "orange" | "purple";
  loading?: boolean;
}) {
  const colors = {
    blue: "bg-[#0d2033] text-[#7cc4ff]",
    green: "bg-[#11261d] text-[#34d399]",
    red: "bg-[#2b1717] text-[#f87171]",
    orange: "bg-[#2d2614] text-[#fbbf24]",
    purple: "bg-[#22172d] text-[#c084fc]",
  };
  return (
    <div className="interactive-card bg-[#0b1220] border border-[#f7c948]/15 rounded-2xl p-5 shadow-[0_12px_30px_-16px_rgba(0,0,0,0.8)]">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9aa8ba]">{label}</span>
        {icon && (
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colors[color]} shadow-sm`}>
            {icon}
          </div>
        )}
      </div>
      {loading ? (
        <div className="skeleton h-8 w-24 mt-1" />
      ) : (
        <div className="text-2xl font-bold text-[#f5f7fa] mt-1 tracking-tight">{value}</div>
      )}
      {change && (
        <div className={`text-xs font-medium mt-1 ${change.startsWith("+") ? "text-[#34d399]" : "text-[#9aa8ba]"}`}>
          {change}
        </div>
      )}
    </div>
  );
}

// ============================================================
// EMPTY STATE
// ============================================================

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      {icon && (
        <div className="w-16 h-16 rounded-2xl bg-[#090e17] border border-[#f7c948]/20 flex items-center justify-center text-[#f7c948] mb-4 shadow-[0_0_24px_rgba(247,201,72,0.14)]">
          {icon}
        </div>
      )}
      <h3 className="text-base font-bold text-white mb-2">{title}</h3>
      {description && <p className="text-sm text-[#9aa8ba] max-w-xs">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

// ============================================================
// LOADING SKELETON
// ============================================================

export function LoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4 animate-fade-in">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="bg-[#0f1722] rounded-2xl border border-[#f7c948]/15 p-5 space-y-3">
          <div className="skeleton h-4 w-1/3" />
          <div className="skeleton h-3 w-2/3" />
          <div className="skeleton h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}

// ============================================================
// MODAL
// ============================================================

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel bg-[#0f1722] border border-[#f7c948]/25 text-[#f5f7fa]" onClick={(e) => e.stopPropagation()}>
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#f7c948]/15">
            <h3 className="text-base font-bold text-white">{title}</h3>
            <button onClick={onClose} className="p-1 rounded-lg hover:bg-[#121c2b] text-[#9aa8ba] hover:text-white transition">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="p-6">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-[#f7c948]/15 bg-[#090e17] rounded-b-3xl">{footer}</div>}
      </div>
    </div>
  );
}

// ============================================================
// CONFIRMATION DIALOG
// ============================================================

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  danger = false,
  loading = false,
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  danger?: boolean;
  loading?: boolean;
}) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      {description && <p className="text-sm text-[#667085] mb-6">{description}</p>}
      <div className="flex items-center gap-3 justify-end">
        <SecondaryButton onClick={onClose}>Cancel</SecondaryButton>
        {danger ? (
          <DangerButton loading={loading} onClick={onConfirm}>{confirmLabel}</DangerButton>
        ) : (
          <PrimaryButton loading={loading} onClick={onConfirm}>{confirmLabel}</PrimaryButton>
        )}
      </div>
    </Modal>
  );
}

// ============================================================
// CARD CONTAINERS
// ============================================================

export function Card({
  children,
  className = "",
  padding = "p-6",
  hoverEffect = true,
}: {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  hoverEffect?: boolean;
}) {
  return (
    <div
      className={`bg-[#0b1220] border border-[#f7c948]/15 rounded-2xl shadow-[0_12px_32px_-18px_rgba(0,0,0,0.85)] ${
        hoverEffect ? "interactive-card" : ""
      } ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

export function SectionCard({
  title,
  subtitle,
  action,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <div className="flex items-start justify-between mb-6">
        <div>
          <h2 className="text-base font-bold text-[#f5f7fa]">{title}</h2>
          {subtitle && <p className="text-sm text-[#9aa8ba] mt-0.5">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      {children}
    </Card>
  );
}

// ============================================================
// PAGE HEADER
// ============================================================

export function PageHeader({
  title,
  subtitle,
  action,
  badge,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  badge?: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div>
        {badge && (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#f7c948]/10 text-[#f7c948] border border-[#f7c948]/15 mb-2">
            {badge}
          </span>
        )}
        <h1 className="text-2xl sm:text-3xl font-bold text-[#f5f7fa] tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-[#9aa8ba] mt-1">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// ============================================================
// STEP PROGRESS
// ============================================================

export function StepProgress({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <div className="flex items-start gap-0">
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                i < current
                  ? "bg-[#246BFD] text-white"
                  : i === current
                  ? "bg-[#246BFD] text-white ring-4 ring-[#EAF2FF]"
                  : "bg-[#E4E9F0] text-[#667085]"
              }`}
            >
              {i < current ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
            </div>
            <span
              className={`text-xs font-medium whitespace-nowrap ${
                i <= current ? "text-[#246BFD]" : "text-[#667085]"
              }`}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={`h-0.5 flex-1 mt-4 mx-1 transition-all ${
                i < current ? "bg-[#246BFD]" : "bg-[#E4E9F0]"
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ============================================================
// SEARCH FIELD
// ============================================================

export function SearchField({
  value,
  onChange,
  placeholder = "Search…",
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <svg
        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085] pointer-events-none"
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="ap-input pl-10 pr-4"
      />
    </div>
  );
}

// ============================================================
// NOTIFICATION PANEL
// ============================================================

export function NotificationPanel({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const notifications = [
    {
      id: "1",
      type: "success",
      title: "Ride Confirmed",
      message: "Your shared cab APL-84920 is confirmed. Meet at Pillar 14.",
      time: "2 min ago",
    },
    {
      id: "2",
      type: "info",
      title: "SmartMatch Found",
      message: "AI matched you with 2 co-passengers to Gachibowli corridor.",
      time: "15 min ago",
    },
    {
      id: "3",
      type: "warning",
      title: "Flight Delay Alert",
      message: "IndiGo 6E 532 delayed by 20 min. Your booking auto-adjusted.",
      time: "1 hr ago",
    },
  ];

  if (!open) return null;

  return (
    <div className="absolute right-0 top-12 w-80 bg-[#0b1220] rounded-2xl border border-[#f7c948]/10 shadow-[0_18px_38px_rgba(0,0,0,0.4)] z-50 overflow-hidden animate-slide-up">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#f7c948]/10">
        <h3 className="text-sm font-bold text-[#f5f7fa]">Notifications</h3>
        <button onClick={onClose} className="text-[#9aa8ba] hover:text-[#f5f7fa] transition">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="divide-y divide-[#f7c948]/5">
        {notifications.map((n) => (
          <div key={n.id} className="px-4 py-3 hover:bg-[#111d2d] transition cursor-pointer">
            <div className="flex items-start gap-3">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  n.type === "success" ? "bg-[#11261d] text-[#34d399]"
                  : n.type === "warning" ? "bg-[#2d2614] text-[#fbbf24]"
                  : "bg-[#0d2033] text-[#7cc4ff]"
                }`}
              >
                {n.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : n.type === "warning" ? (
                  <AlertTriangle className="w-4 h-4" />
                ) : (
                  <Info className="w-4 h-4" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-[#f5f7fa]">{n.title}</div>
                <p className="text-xs text-[#9aa8ba] mt-0.5 leading-relaxed">{n.message}</p>
                <div className="text-[10px] text-[#7d8aa0] mt-1">{n.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-4 py-3 border-t border-[#f7c948]/10 text-center">
        <button className="text-xs font-semibold text-[#f7c948] hover:text-[#ffd76a] transition">
          View all notifications
        </button>
      </div>
    </div>
  );
}

// ============================================================
// AIRPLANE LOADER
// ============================================================

export function AirportPlaneLoader({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-[#f7c948] ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#f7c948]/30 bg-[#111d2d]">
        <span className="absolute inset-0 animate-pulse bg-[#f7c948]/10" />
        <svg viewBox="0 0 64 64" className="relative h-6 w-6 animate-float" fill="none" aria-label="Airport plane loader">
          <path d="M7 33.5L50 20l8 5-15 7 7 15-8 1-8-14-10 4-4 14-7-3 4-15-8-4Z" fill="currentColor" />
        </svg>
      </div>
      <div className="flex gap-1.5">
        <span className="bounce-dot h-2 w-2 rounded-full bg-[#f7c948]" />
        <span className="bounce-dot h-2 w-2 rounded-full bg-[#f7c948]" />
        <span className="bounce-dot h-2 w-2 rounded-full bg-[#f7c948]" />
      </div>
    </div>
  );
}

// AI PASSENGER ASSISTANT
// ============================================================

export function AIAssistantWidget({ role = "PASSENGER" }: { role?: "PASSENGER" | "DRIVER" | "ADMIN" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      sender: "assistant",
      text: "Hi! I’m your Airpool travel assistant. I can help with bookings, pickup points, matching, and fare clarity.",
    },
  ]);

  const quickReplies = [
    "Show my booking",
    "Where is pickup?",
    "Help with my fare",
    "Change destination",
  ];

  const sendMessage = async (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;

    const userMessage = { id: `user-msg-${++messageCounter}`, sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await response.json();
      const answer = typeof data?.answer === "string" ? data.answer : "I’m here to help with your Airpool ride. Ask me about your booking, pickup, or fare.";

      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-assistant`, sender: "assistant", text: answer },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: `${Date.now()}-assistant`, sender: "assistant", text: "I’m having trouble reaching the travel assistant right now, but your booking details are still available in the app. Try again in a moment." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  if (role !== "PASSENGER") return null;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen ? (
        <div className="w-[360px] max-w-[calc(100vw-2rem)] rounded-[28px] border border-[#f7c948]/15 bg-[#0b1220] shadow-[0_24px_64px_rgba(0,0,0,0.4)] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#f7c948]/10 bg-[#0c1824] text-white">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-[#f7c948] text-[#090d14] flex items-center justify-center text-[10px] font-black">AI</div>
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#34d399] border-2 border-[#0c1824]" />
              </div>
              <div>
                <div className="text-sm font-bold text-[#f5f7fa]">Airpool AI</div>
                <div className="text-[10px] text-[#9aa8ba]">Travel assistant online</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-[#9aa8ba] hover:text-white transition">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-3 bg-[#101827] border-b border-[#f7c948]/10">
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => void sendMessage(reply)}
                  className="px-2.5 py-1.5 rounded-full bg-[#0b1220] border border-[#f7c948]/15 text-[11px] font-medium text-[#f5f7fa] hover:bg-[#111d2d] hover:border-[#f7c948]/35 transition"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[320px] overflow-y-auto bg-[#0b1220] p-3 space-y-3">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    message.sender === "user"
                      ? "bg-[#f7c948] text-[#090d14] rounded-br-md"
                      : "bg-[#101827] text-[#f5f7fa] border border-[#f7c948]/10 rounded-bl-md"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#101827] border border-[#f7c948]/10 rounded-2xl rounded-bl-md px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#f7c948] animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-[#f7c948] animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-2 h-2 rounded-full bg-[#f7c948] animate-bounce" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-[#f7c948]/10 p-3 bg-[#0d1623]">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    void sendMessage(input);
                  }
                }}
                placeholder="Ask about your ride…"
                className="ap-input flex-1 text-sm"
              />
              <PrimaryButton size="sm" onClick={() => void sendMessage(input)}>
                Send
              </PrimaryButton>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 rounded-full bg-[#f7c948] text-[#090d14] shadow-[0_22px_44px_rgba(247,201,72,0.25)] px-4 py-3 hover:-translate-y-0.5 transition"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#0f1722] text-[#f7c948]">
            <Sparkles className="w-4 h-4" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[#34d399] border-2 border-[#0f1722]" />
          </div>
          <div className="text-left">
            <div className="text-sm font-black">AI Help</div>
            <div className="text-[10px] text-[#1a1a1a]">Need route support?</div>
          </div>
        </button>
      )}
    </div>
  );
}

