"use client";
import Image from "next/image";

//about image component
export default function AboutImg() {
    return (
        <div>
            <Image
                src="/img/about/about_img.png"
                width={150}
                height={150}
                alt={"About"}
                className="w-full rounded-t-[60px] h-[600px] opacity-[0.9] max-lg:h-auto"
            />
        </div>
    );
}
