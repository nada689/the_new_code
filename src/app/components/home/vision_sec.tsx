'use client'
import Image from "next/image";

type About = {
    title: string;
    span: string;
    content: string;
    img: string;
    order: string;
    class: string;
};
//vision and mission section
export default function About({ about }: { about: About }) {
    return (
        <div className={`${about.class}`}>
            <div className={`w-3/4 mx-auto py-10 max-lg:px-20 max-sm:px-5 max-lg:flex-wrap max-lg:justify-center flex flex-${about.order} items-center max-lg:w-full`}>
                <div >
                    <Image
                        src={`/img/home/${about.img}`}
                        width={900}
                        height={450}
                        alt={"about"}
                        className="w-full text-center"
                    />
                </div>
                <div className="text-right">
                    <h1 className="text-4xl font-bold">{about.title}<span className="text-main">{about.span}</span></h1>
                    <p className="mt-5">{about.content}</p>
                </div>
            </div>
        </div>
    )
}