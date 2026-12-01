import { prisma } from "@/app/lib/db";
import { getCurrentUser } from "@/app/lib/dal";
import { deleteUserAction, toggleUserRoleAction } from "@/app/actions/admin";

export const metadata = { title: "Kullanıcılar — Yönetici" };

export default async function Page() {
  const me = await getCurrentUser();
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">Kullanıcılar</h1>
      <p className="mt-1 text-sm text-slate-500">{users.length} kullanıcı</p>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-3 py-2">Ad Soyad</th>
              <th className="px-3 py-2">E-posta</th>
              <th className="px-3 py-2">Rol</th>
              <th className="px-3 py-2">Kayıt</th>
              <th className="px-3 py-2 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const benMi = me?.id === u.id;
              const toggle = toggleUserRoleAction.bind(null, u.id);
              const sil = deleteUserAction.bind(null, u.id);
              return (
                <tr key={u.id} className="border-t border-slate-100">
                  <td className="px-3 py-2 font-medium text-slate-800">
                    {u.adSoyad}
                    {benMi && (
                      <span className="ml-2 rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-700">
                        sen
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-slate-600">{u.email}</td>
                  <td className="px-3 py-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs ${
                        u.rol === "admin"
                          ? "bg-rose-50 text-rose-700"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {u.rol}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-500">
                    {new Date(u.createdAt).toLocaleDateString("tr-TR")}
                  </td>
                  <td className="px-3 py-2">
                    <div className="flex justify-end gap-2">
                      {!benMi && (
                        <>
                          <form action={toggle}>
                            <button
                              type="submit"
                              className="rounded-md border border-slate-300 px-2 py-1 text-xs hover:bg-slate-50"
                            >
                              {u.rol === "admin" ? "Admin'i kaldır" : "Admin yap"}
                            </button>
                          </form>
                          <form action={sil}>
                            <button
                              type="submit"
                              className="rounded-md border border-rose-300 px-2 py-1 text-xs text-rose-700 hover:bg-rose-50"
                            >
                              Sil
                            </button>
                          </form>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
