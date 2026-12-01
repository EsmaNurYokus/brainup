import ContactForm from "@/app/components/ContactForm";

export const metadata = { title: "İletişim — BrainUp" };

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold text-slate-800">İletişim</h1>
      <p className="mt-1 text-sm text-slate-600">
        Önerilerin, geri bildirimlerin ya da hata raporların için bize yaz.
      </p>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <ContactForm />
      </div>
    </div>
  );
}
