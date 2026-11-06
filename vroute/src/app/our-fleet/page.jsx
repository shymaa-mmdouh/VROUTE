import NavbarApp from "@/component/Navbar";
import OurFleetCard from "@/component/OurFleetCard";
import "@/styles/OurFleet.css";


export default function OurFleet() {
  return (
    <div >
      <NavbarApp />
     <OurFleetCard limit={19}/>
    </div>
  )
}
