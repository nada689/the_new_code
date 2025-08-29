'use client'

import AboutImg from "../components/about/about_page_img";
import AboutTop from "../components/about/about_page_top";
import BookNow from "../components/global/book_now";
import Footer from "../components/global/footer_sec";
import NavBar from "../components/global/nav_bar";
import Topbar from "../components/global/topbar_sec";

//about us page
export default function About() {
  return (
    <main>
      <Topbar />
      <NavBar />
      <AboutTop />
      <BookNow />
      <AboutImg />
      <Footer />
    </main>
  );
}
