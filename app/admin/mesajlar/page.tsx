import { prisma } from "@/app/lib/db";
import { deleteMessageAction } from "@/app/actions/admin";

export const metadata = { title: "İletişim Mesajları — Yönetici" };

export default async function Page() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800">İletişim Mesajları</h1>
      <p className="mt-1 text-sm text-slate-500">{messages.length} mesaj</p>

      <div className="mt-6 grid gap-3">
        {messages.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-500">
            Henüz mesaj yok.
          </div>
        )}
        {messages.map((m) => {
          const sil = deleteMessageAction.bind(null, m.id);
          return (
            <div
              key={m.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{m.konu}</p>
                  <p className="text-xs text-slate-500">
                    {m.adSoyad} • {m.email} •{" "}
                    {new Date(m.createdAt).toLocaleString("tr-TR")}
                  </p>
                </div>
                <form action={sil}>
                  <button
                    type="submit"
                    className="rounded-md border border-rose-300 px-2 py-1 text-xs text-rose-700 hover:bg-rose-50"
                  >
                    Sil
                  </button>
                </form>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm text-slate-700">
                {m.mesaj}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
