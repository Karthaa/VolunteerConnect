import { requireViewer } from "@/lib/viewer";
import { adminUsers } from "@/lib/data/admin";
import { setUserAccess } from "@/lib/actions/admin";
import { DashHeader } from "@/components/AppShell";
import { Avatar, EmptyState } from "@/components/ui";
import { formatDate, placeLabel } from "@/lib/format";

export default async function AdminUsers({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const v = await requireViewer("/admin/users", ["admin"]);
  const { q = "" } = await searchParams;
  const users = await adminUsers(v, q.slice(0, 80));
  return (
    <>
      <DashHeader title="Users" description="Change account type or suspend an account. Suspended users cannot apply, publish or confirm records." />
      <form className="mb-6 flex max-w-md gap-2" role="search"><input name="q" defaultValue={q} className="input" placeholder="Search by name" aria-label="Search users" /><button className="btn-secondary">Search</button></form>
      {users.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-line text-xs uppercase tracking-wide text-muted"><tr><th className="px-5 py-3">Name</th><th className="px-5 py-3">Joined</th><th className="px-5 py-3">Account type</th><th className="px-5 py-3">Access</th></tr></thead>
            <tbody className="divide-y divide-line">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-5 py-3"><div className="flex items-center gap-3"><Avatar name={u.full_name || "?"} className="h-9 w-9 text-xs" /><div><p className="font-medium text-ink">{u.full_name || "(no name)"}</p><p className="text-muted">{placeLabel(u.city, u.state)}</p></div></div></td>
                  <td className="px-5 py-3 text-ink-soft">{formatDate(u.created_at)}</td>
                  <td className="px-5 py-3">
                    <form action={setUserAccess} className="flex gap-2">
                      <input type="hidden" name="id" value={u.id} />
                      <select name="role" defaultValue={u.role} className="input w-36 py-1.5" aria-label={`Account type for ${u.full_name}`} disabled={v.isDemo || u.id === v.id}>
                        <option value="volunteer">Volunteer</option><option value="organisation">Organisation</option><option value="admin">Admin</option>
                      </select>
                      <button className="btn-ghost btn-sm" disabled={v.isDemo || u.id === v.id}>Save</button>
                    </form>
                  </td>
                  <td className="px-5 py-3">
                    <form action={setUserAccess}>
                      <input type="hidden" name="id" value={u.id} /><input type="hidden" name="suspended" value={u.is_suspended ? "0" : "1"} />
                      <button className={u.is_suspended ? "btn-secondary btn-sm" : "btn-danger btn-sm"} disabled={v.isDemo || u.id === v.id}>{u.is_suspended ? "Reinstate" : "Suspend"}</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <EmptyState title="No users found" />}
    </>
  );
}
