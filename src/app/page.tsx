import ExperienceClient from "@/components/ExperienceClient";

export default function Home() {
  return (
    <main className="fixed inset-0 w-screen h-screen">
      <ExperienceClient />
      <div className="pointer-events-none fixed bottom-6 left-1/2 -translate-x-1/2 z-10 select-none text-center">
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/50">
          Scroll para caminhar · Clique em um quadro
        </p>
      </div>
    </main>
  );
}
