import Link from "next/link";
import {
  Trash2,
  Smartphone,
  Mail,
  ShieldAlert,
  CheckCircle2,
  Scale,
  ArrowRight,
  Clock,
} from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export function SpecsDeleteAccountContent() {
  const steps = [
    {
      step: "Step 1",
      title: "Open the Specs App",
      description:
        "Launch the Specs app on your Android device and sign in to the account you want to delete.",
    },
    {
      step: "Step 2",
      title: "Open Your User Profile",
      description:
        "Navigate to your User Profile (Account / Profile screen) from the main navigation.",
    },
    {
      step: "Step 3",
      title: "Tap Delete Account",
      description:
        "Scroll to the bottom of your profile screen and tap Delete Account.",
    },
    {
      step: "Step 4",
      title: "Confirm Permanent Deletion",
      description:
        "Review the notice, type or confirm if prompted, and tap Permanently Delete Account to complete.",
    },
  ];

  const deletedItems = [
    "User profile and account details",
    "Google / email authentication link",
    "Workspace data and team settings",
    "Client profiles and contact records",
    "Body measurements and custom templates",
    "Custom & retail orders and production history",
    "Invoices, payment logs, and expenses",
    "Synced cloud backups",
  ];

  return (
    <div className="py-16 md:py-24 px-4 container mx-auto max-w-4xl font-sans">
      {/* Header Section */}
      <div className="mb-10 md:mb-12">
        <div className="w-12 md:w-16 h-1.5 bg-[#990000] rounded-full mb-6" />
        <div className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-[#990000] bg-red-50 w-fit px-3.5 py-1.5 rounded-full mb-4">
          <Smartphone className="w-4 h-4 shrink-0" />
          Specs by Synboom Limited • Google Play Data Safety
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#000066] mb-4 tracking-tight">
          Specs — Account &amp; Data Deletion
        </h1>
        <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-3xl">
          This page explains how users of the{" "}
          <strong className="text-slate-900">Specs</strong> mobile application,
          developed and published by{" "}
          <strong className="text-slate-900">Synboom Limited</strong>, can
          permanently delete their account and associated data at any time.
        </p>
      </div>

      <div className="space-y-6 md:space-y-8">
        {/* Section 1: Self-Service In-App Deletion */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 md:gap-4 mb-6 border-b border-slate-100 pb-4 md:pb-6">
            <div className="p-2.5 md:p-3 bg-red-50 rounded-xl shrink-0">
              <Trash2 className="w-5 h-5 md:w-6 md:h-6 text-[#990000]" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#000066]">
                How to Permanently Delete Your Account (In-App)
              </h2>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                Recommended self-service method inside the Specs Android app
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {steps.map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#990000] bg-red-100/70 px-2.5 py-0.5 rounded-full">
                  {item.step}
                </span>
                <h3 className="text-sm md:text-base font-bold text-[#000066]">
                  {item.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-xs md:text-sm leading-relaxed">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p>
              <strong>Important Notice:</strong> Account deletion is{" "}
              <strong>immediate and irreversible</strong>. Once confirmed, your
              account cannot be recovered and all associated cloud data is
              permanently erased.
            </p>
          </div>
        </section>

        {/* Section 2: Alternative Request Method */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 md:gap-4 mb-6 border-b border-slate-100 pb-4 md:pb-6">
            <div className="p-2.5 md:p-3 bg-slate-50 rounded-xl shrink-0">
              <Mail className="w-5 h-5 md:w-6 md:h-6 text-[#000066]" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#000066]">
                Alternative Request Method (No App Access)
              </h2>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                If you have uninstalled Specs or can no longer sign in
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm md:text-base text-slate-600 leading-relaxed">
            <p>
              If you no longer have access to the Specs app on your device, you
              can request permanent account and data deletion by emailing{" "}
              <a
                href="mailto:support@synboomlimited.com?subject=Delete%20Specs%20Account"
                className="font-semibold text-[#000066] underline hover:text-[#990000]"
              >
                support@synboomlimited.com
              </a>{" "}
              from your <strong>registered email address</strong> with the
              subject line:{" "}
              <strong className="text-slate-900">
                &ldquo;Delete Specs Account&rdquo;
              </strong>
              .
            </p>
            <p className="text-xs md:text-sm text-slate-500">
              For your security, we verify ownership using your registered email
              before processing manual deletion requests.
            </p>

            <div className="pt-2">
              <a href="mailto:support@synboomlimited.com?subject=Delete%20Specs%20Account">
                <Button
                  variant="brandRed"
                  className="py-5 px-6 rounded-full font-semibold inline-flex items-center gap-2 shadow-sm"
                >
                  <Mail className="w-4 h-4" />
                  Email Deletion Request
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Section 3: Data Deleted vs. Data Retained & Retention Period */}
        <section className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 md:gap-4 mb-6 border-b border-slate-100 pb-4 md:pb-6">
            <div className="p-2.5 md:p-3 bg-slate-50 rounded-xl shrink-0">
              <Clock className="w-5 h-5 md:w-6 md:h-6 text-[#000066]" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-[#000066]">
                Data Deleted vs. Data Retained &amp; Retention Period
              </h2>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5">
                Clear breakdown of what is erased and what may be retained
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Permanently Deleted */}
            <div className="p-5 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-3">
              <div className="flex items-center gap-2 text-[#000066] font-bold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <h3>Permanently Deleted</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                Deleted <strong>immediately</strong> for in-app requests, or
                within <strong>30 days</strong> of verification for email
                requests:
              </p>
              <ul className="space-y-2 text-xs md:text-sm text-slate-700">
                {deletedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Retained Only Where Legally Required */}
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-[#000066] font-bold text-base">
                <Scale className="w-5 h-5 text-[#000066] shrink-0" />
                <h3>Retained Only Where Legally Required</h3>
              </div>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                No personal profile, client measurement, or studio workspace
                data is retained after deletion.
              </p>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                Only minimal{" "}
                <strong className="text-slate-900">
                  billing or subscription transaction records
                </strong>{" "}
                may be retained for the minimum period required for tax, fraud
                prevention, or statutory legal compliance.
              </p>
            </div>
          </div>
        </section>

        {/* Related Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs md:text-sm text-slate-500">
          <span>
            Developer: <strong className="text-[#000066]">Synboom Limited</strong> (RC: 9283940)
          </span>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-[#000066] hover:text-[#990000] font-medium underline underline-offset-4"
            >
              Master Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-[#000066] hover:text-[#990000] font-medium underline underline-offset-4"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
