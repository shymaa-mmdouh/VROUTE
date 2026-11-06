import Image from "next/image"
import "@/styles/Home.css"
import Hero from "@/component/Hero";
import TailoredLogistics from "@/component/TailoredLogistics";
import OurServices from "@/component/OurServices";
import WareHouse from "@/component/WareHouse";
import YouCanTrust from "@/component/YouCanTrust";
import OurLeaders from "@/component/OurLeaders";
import OurFleetCard from "@/component/OurFleetCard";
import Footer from "@/component/Footer";
import JoinUs from "@/component/JoinUs";

export default function Home() {
  
  
  return (
    <div>
      <main >
        <section>
          {/* Hero Section */}
          <Hero/>
          <TailoredLogistics/>
          <OurServices/>
        </section>
        <section>
          <WareHouse/>
        </section>
        <section>
          <YouCanTrust/>
        </section>

        <section>
          <OurLeaders/>
        </section>
          
          <section>
            <OurFleetCard limit={3} />
          </section>
         
         <section>
          <JoinUs/>
         </section>

          <footer>
            <Footer/>
          </footer>
      </main>
    </div>
  )
}
