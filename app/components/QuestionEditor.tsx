"use client";

import { useActionState, useState } from "react";
import {
  addQuestionAction,
  deleteQuestionAction,
  type QuizState,
} from "@/app/actions/quiz";

type Q = {
  id: number;
  soruMetni: string;
  sikA: string;
  sikB: string;
  sikC: string;
  sikD: string;
  dogruSik: "A" | "B" | "C" | "D";
};

export default function QuestionEditor({
  packId,
  initial,
}: {
  packId: number;
  initial: Q[];
}) {
  const bound = addQuestionAction.bind(null, packId);
  const [state, action, pending] = useActionState<QuizState, FormData>(
    bound,
    undefined,
  );
  const [formKey, setFormKey] = useState(0);

  async function handleDelete(qid: number) {
    if (!confirm("Bu soruyu silmek istediğine emin misin?")) return;
    await deleteQuestionAction(packId, qid);
  }

  const err = state?.errors;

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold text-slate-800">
          Sorular <span className="text-sm font-normal text-slate-500">({initial.length})</span>
        </h2>
        {initial.length === 0 ? (
          <p className="mt-2 rounded-md border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Henüz soru yok. Aşağıdaki formla ekle.
          </p>
        ) : (
          <ol className="mt-3 space-y-3">
            {initial.map((q, i) => (
              <li
                key={q.id}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium text-slate-800">
                    {i + 1}. {q.soruMetni}
                  </p>
                  <button
                    onClick={() => handleDelete(q.id)}
                    className="text-sm text-rose-600 hover:underline"
                  >
                    Sil
                  </button>
                </div>
                <ul className="mt-2 grid gap-1 text-sm text-slate-700 sm:grid-cols-2">
                  {(["A", "B", "C", "D"] as const).map((h) => {
                    const text = q[`sik${h}` as "sikA" | "sikB" | "sikC" | "sikD"];
                    const dogru = q.dogruSik === h;
                    return (
                      <li
                        key={h}
                        className={`rounded-md px-2 py-1 ${
                          dogru ? "bg-emerald-50 font-medium text-emerald-800" : ""
                        }`}
                      >
                        <strong>{h}.</strong> {text} {dogru && "✓"}
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-6">
        <h3 className="text-lg font-semibold text-slate-800">Yeni Soru Ekle</h3>
        <form
          key={formKey}
          action={async (fd) => {
            await action(fd);
            setFormKey((k) => k + 1);
          }}
          className="mt-4 space-y-3"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700">Soru Metni</label>
            <textarea
              name="soruMetni"
              rows={2}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
              required
            />
            {err?.soruMetni && <p className="mt-1 text-sm text-rose-600">{err.soruMetni[0]}</p>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {(["A", "B", "C", "D"] as const).map((h) => (
              <div key={h}>
                <label className="block text-sm font-medium text-slate-700">{h} Şıkkı</label>
                <input
                  name={`sik${h}`}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
                  required
                />
                {err?.[`sik${h}`] && <p className="mt-1 text-sm text-rose-600">{err[`sik${h}`][0]}</p>}
              </div>
            ))}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Doğru Şık</label>
            <select
              name="dogruSik"
              defaultValue="A"
              className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 sm:w-32"
            >
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
            </select>
          </div>
          {state?.message && (
            <p className={`rounded-md px-3 py-2 text-sm ${state.ok ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
              {state.message}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="rounded-md bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {pending ? "Ekleniyor..." : "Soru Ekle"}
          </button>
        </form>
      </section>
    </div>
  );
}
