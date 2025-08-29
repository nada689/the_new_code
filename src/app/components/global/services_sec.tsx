'use client'
import Image from "next/image";

type Service = {
    title: string;
    img: string;
};

const services: Service[] = [
    {
        title: "برمجة وتصميم تطبيقات",
        img: "services1.png",
    },
    {
        title: "تصميم وبرمجة مواقع الإلكترونية",
        img: "services2.png",
    },
    {
        title: "UI/UX DESIGN",
        img: "services3.png",
    },
    {
        title: "تطوير سيستم شركات",
        img: "services4.png",
    },
    {
        title: "برمجة الألعاب",
        img: "services5.png",
    },
    {
        title: "GRAPHIC DESIGN",
        img: "services6.png",
    },
];
//Services component
export default function Services() {
    return (
        <div>
            <h1 className="text-4xl w-fit mx-auto p-5">خدماتنا</h1>
            <div className={"flex-wrap justify-around  flex flex-row items-center max-lg:w-full mx-auto"}>
                {services.map((service, index) => (
                    <div key={index} className="w-[31%] max-lg:w-[45%] max-md:w-[95%] mt-5">
                        <div className="rounded-3xl relative">
                            <div className="layout bg-black rounded-3xl">
                            <Image
                                src={`/img/services/${service.img}`}
                                width={400}
                                height={400}
                                alt={"services"}
                                className="w-full h-[250px] rounded-3xl max-lg:w-full opacity-[0.6]"
                            />
                            </div>
                            <h1 className="text-2xl  mx-auto absolute w-fit inset-x-0 top-[40%] z-30 text-white">{service.title}</h1>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    )
}