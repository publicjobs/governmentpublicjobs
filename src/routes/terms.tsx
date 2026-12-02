import { createFileRoute, Link } from "@tanstack/react-router";
import { Logo } from "@/components/app/Logo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Public Jobs Kenya" },
      { name: "description", content: "Terms of use for Public Jobs Kenya, including how job listings and government recruitment notices work." },
      { property: "og:title", content: "Terms & Conditions — Public Jobs Kenya" },
      { property: "og:description", content: "How Public Jobs Kenya works and what you agree to when you join." },
    ],
  }),
  component: Terms,
});

const SECTIONS: { h: string; p: string[] }[] = [
  { h: "1. About this service", p: ["Public Jobs Kenya is a free job discovery platform. Creating an account, browsing jobs and applying are free of charge. We do not charge joining fees, subscriptions, application fees or referral fees."] },
  { h: "2. Sample and illustrative listings", p: ["Some job listings on this site are sample listings created to show the kinds of roles, pay ranges and requirements common in each county. They are clearly marked as samples in their description and may not correspond to a real open vacancy.", "Listings posted by employers are reviewed before going live, but we cannot guarantee every employer. Always confirm a job directly with the employer before travelling or resigning from other work."] },
  { h: "3. Government jobs and recruitment", p: ["Government listings (National Police Service, Kenya Defence Forces, Kenya Prisons Service, KWS, KFS, NYS, TSC and county governments) are provided for guidance on typical requirements. Public Jobs Kenya is not affiliated with any government agency.", "Official government recruitment is FREE. It is announced only on the agency's official website and in national newspapers. Anyone asking you for money to secure a recruitment slot is a fraudster — report them to the DCI on 0800 722 203."] },
  { h: "4. Your account", p: ["You must give accurate details and be at least 18 years old. Keep your password private; we store it only in encrypted (hashed) form and can never show it to anyone, including admins. If you forget it, use the password reset link."] },
  { h: "5. Your data", p: ["Employers and admins see the details you share in your profile and applications. We only contact you by phone if you have allowed it. We never access your SMS or private messages."] },
  { h: "6. Referrals", p: ["Inviting friends is free and not paid. Referrers only see a referred person's first name, initial, location and join date."] },
  { h: "7. Changes", p: ["We may update these terms. Continued use of the site after an update means you accept the new terms."] },
];

function Terms() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link to="/auth"><Logo /></Link>
      <h1 className="mt-8 text-3xl font-bold">Terms &amp; Conditions</h1>
      <p className="mt-1 text-sm text-muted-foreground">Last updated 2 December 2026</p>
      <div className="mt-8 space-y-6">
        {SECTIONS.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-semibold">{s.h}</h2>
            {s.p.map((t) => <p key={t} className="mt-2 leading-relaxed text-muted-foreground">{t}</p>)}
          </section>
        ))}
      </div>
    </main>
  );
}
