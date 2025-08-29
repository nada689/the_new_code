'use client'

import BookNow from "../components/global/book_now";
import Footer from "../components/global/footer_sec";
import NavBar from "../components/global/nav_bar";
import Services from "../components/global/services_sec";
import Topbar from "../components/global/topbar_sec";

//Services Page
export default function Service() {
  return (
    <main>
      <Topbar />
      <NavBar />
      <Services/>
      <BookNow/>
      <Footer/>
    </main>
  );
}
