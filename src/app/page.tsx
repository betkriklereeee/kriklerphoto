import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";

export default function HomePage() {
  return (
    <main className="bg-canvas min-h-screen">
      <Nav />
      <Hero />
      <CategoryGrid />

      <footer className="border-t border-white/10 py-10 text-center">
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/20">
          © {new Date().getFullYear()} Krikler Photo
        </p>
      </footer>
    </main>
  );
}
