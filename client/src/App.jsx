import React from "react";
import Navbar from "./components/nav/Navbar";
import Footer from "./components/body/Footer";
import SectionOne from "./components/body/SectionOne";
import SectionTwo from "./components/body/SectionTwo";
import SectionThree from "./components/body/SectionThree";
import Sidebar from "./components/nav/Sidebar";
import useMediaQuery from "./components/util/useMediaQuery";
import { useColorContext } from "./context/ColorContext";
import { ReactLenis } from "lenis/react";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
  const { colorScheme } = useColorContext();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <ReactLenis root>
      <div className={`${colorScheme.bg} min-h-screen flex-grow`}>
        {!isDesktop && <Navbar />}
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          {isDesktop && <Sidebar />}
          <main className="pt-24 pb-16 lg:pt-12 space-y-16 lg:space-y-24">
            <section id="about">
              <SectionOne />
            </section>
            <section id="projects">
              <SectionTwo />
            </section>
            <section id="connect">
              <SectionThree />
            </section>
          </main>
        </div>
        <div className={colorScheme.bg}>
          <Footer />
        </div>
      </div>
      <Analytics />
      <SpeedInsights />
    </ReactLenis>
  );
}

export default App;
