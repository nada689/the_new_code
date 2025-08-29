'use client'
import Topbar from "./components/global/topbar_sec";
import NavBar from "./components/global/nav_bar";
import Slider from "./components/home/slider_sec";
import About from "./components/home/vision_sec";
import Title from "./components/home/about_title";
import Services from "./components/global/services_sec";
import Staff from "./components/home/staff_se";
import Start from "./components/home/start_projet";
import Footer from "./components/global/footer_sec";
import { Suspense, useEffect, useState } from "react";
import Hero from "./components/home/hero_sec";
import Loading from "./components/global/loading_page";

//Home Page
export default function Home() {

  type About = {
    title: string;
    span: string;
    content: string;
    img: string;
    order: string;
    class: string;
  };

  const vision: About = {
    title: "خطوتك الأولى",
    span: " نحو القمة",
    content:
      "كوننا روّاد التقنية، نعمل لنجعل كل عميل رائدًا في مجاله، ونرتقي بمشاريعه نحو آفاق النجاح، لنكون خياره الأول في تقنية المعلومات ونحافظ على ريادتنا في عالم البرمجة.",
    img: "vision.png",
    order: "row",
    class: "vision_box",
  };
  const gool: About = {
    title: "اهدافك",
    span: " هي اهدافنا",
    content:
      "في واقعك، نجمع نخبة من الخبراء في مجالات متعددة لنحوّل الأفكار إلى إنجازات ملموسة. نعمل بشغف وإتقان لتمكين قدرات عملائنا، ودعم مشاريعهم لتتصدر المنافسة وتصبح معيارًا للتميز. رؤيتنا واضحة: نحول أحلامك إلى واقع يلامس القمة.",
    img: "gool.png",
    order: "row-reverse",
    class: "about_box",
  };
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasLoaded = localStorage.getItem("hasLoaded");
    
    if (!hasLoaded) {
      setTimeout(() => {
        setLoading(false);
        localStorage.setItem("hasLoaded", "true");
      }, 2000);
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <Loading />;
  }
  return (
    <main>
      <Suspense fallback={<Loading />} >
        <Topbar />
        <NavBar />
        <Hero />
        <Title />
        <About about={vision} />
        <About about={gool} />
        <Services />
        <Staff />
        <Start />
        <Slider />
        <Footer />
      </Suspense>
    </main>
  );
}
