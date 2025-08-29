'use client'

import ContactForm from "../components/contact/contact_form";
import ContactMap from "../components/contact/contact_map";
import Footer from "../components/global/footer_sec";
import NavBar from "../components/global/nav_bar";
import Topbar from "../components/global/topbar_sec";

//Contact us page
export default function Contact() {
  return (
    <main>
      <Topbar />
      <NavBar />
      <ContactForm/>
      <ContactMap />
      <Footer/>
    </main>
  );
}
