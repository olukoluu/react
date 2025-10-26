import Hero from "../components/Hero";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Header />
      <main className="flex-1 relative">
        <Hero />        
          <svg
            className="absolute left-0 right-0 bottom-0"
            viewBox="0 0 1440 120"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <path
              fill="#ff5500"
              d="M0,32 C240,112 480,0 720,32 C960,64 1200,0 1440,32 L1440 120 L0 120 Z"
            ></path>
          </svg>
      </main>
      <Footer />
    </div>
  );
}
