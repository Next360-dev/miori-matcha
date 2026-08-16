import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";

export default function Home() {
  return (
    <div className="bg-neutral-background overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Showcase />
      </main>
    </div>
  );
}
