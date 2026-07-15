import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PagePlaceholder({
  title,
  description,
  devNote,
}: {
  title: string;
  description: string;
  devNote?: string;
}) {
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-[60vh] max-w-3xl px-6 py-24">
        <h1 className="font-display text-3xl font-extrabold text-paper">
          {title}
        </h1>
        <p className="mt-4 text-paper/60">{description}</p>
        {devNote && (
          <div className="mt-10 rounded-xl border border-dashed border-line p-5 text-sm text-paper/40">
            <p className="font-bold text-paper/60">ملاحظة للمطور:</p>
            <p className="mt-1">{devNote}</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
