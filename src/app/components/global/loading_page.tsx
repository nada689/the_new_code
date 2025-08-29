"use client";
import Image from "next/image";
import Aos from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

//loading page
export default function Loading() {
    useEffect(() => {
        Aos.init();
    }, []);
    return (
        <div className="loading_page text-center h-screen text-foreground">
            <h1 data-aos="fade-right" data-aos-easing="ease-in-sine" className="text-6xl pt-20 mb-5 max-md:text-3xl font-bold">واقعك</h1>
            <h2 data-aos="fade-right" data-aos-delay="500" data-aos-easing="ease-in-sine" className="text-5xl mb-5 max-md:text-2xl font-bold">The New Code</h2>
            <Image
                src="/img/home/loading.gif"
                width={200}
                height={100}
                unoptimized
                alt={"Loading...."}
                className="mx-auto"
            />
            <p data-aos="fade-down" data-aos-delay="1000" data-aos-easing="ease-in-sine" className="text-3xl">تحويل افكارك إلى واقع</p>
        </div>
    );
}

