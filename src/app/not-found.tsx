import Link from "next/link";
import Navbar from "@/components/nav/Navbar";
import Footer from "@/components/footer/Footer";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-full">
      <Navbar />
      <main className="flex-1">
        <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-primary">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/90 via-primary/60 to-primary/90" />
          <div className="relative z-10 px-6 py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-white mx-auto mb-8">
              <ArrowRight className="h-8 w-8" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Page Not Found
            </h1>
            <p className="text-neutral-300 text-lg max-w-md mx-auto mb-10">
              The page you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link href="/">
              <button className="inline-flex items-center gap-2 px-8 py-4 bg-accent text-white font-medium rounded-xl hover:bg-accent/90 transition-colors">
                Return Home <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
