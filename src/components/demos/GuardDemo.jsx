import { useState } from "react";
import { FiCheck, FiX } from "react-icons/fi";

// Fictional example data for the demo.
const users = [
  { id: "maya", label: "Maya — Admin", tenant: "Oakwood", role: "admin" },
  { id: "lee", label: "Lee — Agent", tenant: "Oakwood", role: "agent" },
  { id: "sam", label: "Sam — Agent", tenant: "Pinecrest", role: "agent" },
];

const resources = [
  { id: "call", label: "Call recording #102", tenant: "Oakwood", minRole: "agent" },
  { id: "score", label: "Secret Shopper score #7", tenant: "Oakwood", minRole: "admin" },
  { id: "email", label: "Email thread #55", tenant: "Pinecrest", minRole: "agent" },
  { id: "legacy", label: "Legacy call (tenant missing)", tenant: null, minRole: "agent" },
];

const rank = { agent: 1, admin: 2 };

/** The kind of check that leaks: role only, and "no tenant" is treated as public. */
function naiveCheck(user, res) {
  const steps = [{ ok: rank[user.role] >= rank[res.minRole], text: `role ${user.role} ≥ ${res.minRole}` }];
  return { allow: steps.every((s) => s.ok), steps };
}

/** Shared fail-closed guard: tenant must be known and match, then role. */
function guardCheck(user, res) {
  const steps = [];
  const hasTenant = res.tenant !== null;
  steps.push({ ok: hasTenant, text: hasTenant ? `resource tenant: ${res.tenant}` : "no tenant on resource → deny by default" });
  if (hasTenant) {
    const same = res.tenant === user.tenant;
    steps.push({ ok: same, text: same ? "same tenant as user" : `tenant mismatch (${user.tenant} ≠ ${res.tenant})` });
    if (same) steps.push({ ok: rank[user.role] >= rank[res.minRole], text: `role ${user.role} ≥ ${res.minRole}` });
  }
  return { allow: steps.every((s) => s.ok), steps };
}

function Verdict({ title, subtitle, result, shouldDeny }) {
  const leak = result.allow && shouldDeny;
  return (
    <div className={`rounded-2xl border bg-surface-solid p-4 ${leak ? "border-red-500/50" : "border-line"}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-muted">{subtitle}</p>
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            result.allow ? (leak ? "bg-red-500/10 text-red-500" : "bg-emerald-500/10 text-emerald-600") : "bg-surface-2 text-text"
          }`}
        >
          {result.allow ? <FiCheck aria-hidden="true" /> : <FiX aria-hidden="true" />}
          {result.allow ? (leak ? "ALLOWED — data leak" : "Allowed") : "Denied"}
        </span>
      </div>
      <ol className="mt-3 space-y-1.5 font-mono text-[0.7rem]">
        {result.steps.map((step) => (
          <li key={step.text} className={`flex items-center gap-2 ${step.ok ? "text-muted" : "text-red-500"}`}>
            {step.ok ? <FiCheck aria-hidden="true" className="shrink-0 text-emerald-600" /> : <FiX aria-hidden="true" className="shrink-0" />}
            {step.text}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Picker({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-medium text-muted">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              value === o.id ? "border-text bg-text text-bg" : "border-line-strong text-muted hover:text-text"
            }`}
          >
            {o.label}
            {o.tenant !== undefined ? <span className="opacity-60"> · {o.tenant ?? "—"}</span> : null}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Mirrors the multi-tenant fixes I shipped on Flair Dialer: pick a user and a
 * resource, and compare a role-only check with a shared fail-closed guard.
 */
function GuardDemo() {
  const [userId, setUserId] = useState("sam");
  const [resId, setResId] = useState("call");
  const user = users.find((u) => u.id === userId);
  const res = resources.find((r) => r.id === resId);
  const correct = guardCheck(user, res);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Picker label="Signed-in user" options={users} value={userId} onChange={setUserId} />
        <Picker label="Requested resource" options={resources} value={resId} onChange={setResId} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Verdict title="Role-only check" subtitle="Before: checks role, forgets the tenant" result={naiveCheck(user, res)} shouldDeny={!correct.allow} />
        <Verdict title="Fail-closed guard" subtitle="After: one shared guard, deny by default" result={correct} shouldDeny={!correct.allow} />
      </div>
      <pre className="overflow-x-auto rounded-2xl bg-[#0f0f1a] p-4 font-mono text-[0.72rem] leading-relaxed text-[#d6d6e7]">
        <code>{`function assertCanAccess(user, resource) {
  if (!resource.tenantId) throw new Forbidden("no tenant"); // fail closed
  if (resource.tenantId !== user.tenantId) throw new Forbidden("cross-tenant");
  if (!hasRole(user, resource.minRole)) throw new Forbidden("role");
}`}</code>
      </pre>
    </div>
  );
}

export default GuardDemo;
