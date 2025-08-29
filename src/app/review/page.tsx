'use client'
import Reviews from "../components/global/reviews_sec";
import Footer from "../components/global/footer_sec";
import NavBar from "../components/global/nav_bar";
import Topbar from "../components/global/topbar_sec";

//Reviews Page
export default function Review() {
  return (
    <main>
      <Topbar />
      <NavBar />
      <Reviews/>
      <Footer/>
    </main>
  );
}
