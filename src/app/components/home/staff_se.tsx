'use client'
import { fab } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";

type Staff = {
    name: string;
    job: string;
    content: string;
    img: string;
    links: string[];
};
const staffs: Staff[] = [
    {
        name: "عمر عادل",
        job: "front-end",
        content: "متميز، متخصص في بناء واجهات مستخدم تفاعلية وسلسة باستخدام أحدث التقنيات، ملتزم بتقديم تجربة مستخدم مميزة وتصاميم متجاوبة تلبي تطلعات العملاء",
        img: "staff_img.jpg",
        links: ["https://www.facebook.com/", "https://www.linkedin.com/", "https://t.me/+2111111111111"]
    }, {
        name: "عبدالله",
        job: "Mobile app",
        content: "شغوف بابتكار حلول برمجية فعّالة وذات جودة عالية، يسعى دائمًا لتطوير تجارب المستخدم وتحويل الأفكار إلى تطبيقات عملية تلبي احتياجات العملاء",
        img: "staff_img.jpg",
        links: ["https://www.facebook.com/", "https://www.linkedin.com/", "https://t.me/+2111111111111"]
    },
    {
        name: "الاء النتشة",
        job: "Design UX-UI",
        content: "مبدعة تركز على خلق تجارب مستخدم سلسة وجذابة. تجمع بين الفن والتقنية لتحويل الأفكار إلى تصاميم واقعية تلبي احتياجات المستخدم وتعزز من تفاعلهم مع المنتجات الرقمية",
        img: "staff_img.jpg",
        links: ["https://www.facebook.com/", "https://www.linkedin.com/", "https://t.me/+21111155555"]
    },    {
        name: "عمر عادل",
        job: "front-end",
        content: "متميز، متخصص في بناء واجهات مستخدم تفاعلية وسلسة باستخدام أحدث التقنيات، ملتزم بتقديم تجربة مستخدم مميزة وتصاميم متجاوبة تلبي تطلعات العملاء",
        img: "staff_img.jpg",
        links: ["https://www.facebook.com/", "https://www.linkedin.com/", "https://t.me/+2111111111111"]
    }, {
        name: "عبدالله",
        job: "Mobile app",
        content: "شغوف بابتكار حلول برمجية فعّالة وذات جودة عالية، يسعى دائمًا لتطوير تجارب المستخدم وتحويل الأفكار إلى تطبيقات عملية تلبي احتياجات العملاء",
        img: "staff_img.jpg",
        links: ["https://www.facebook.com/", "https://www.linkedin.com/", "https://t.me/+2111111111111"]
    },
    {
        name: "الاء النتشة",
        job: "Design UX-UI",
        content: "مبدعة تركز على خلق تجارب مستخدم سلسة وجذابة. تجمع بين الفن والتقنية لتحويل الأفكار إلى تصاميم واقعية تلبي احتياجات المستخدم وتعزز من تفاعلهم مع المنتجات الرقمية",
        img: "staff_img.jpg",
        links: ["https://www.facebook.com/", "https://www.linkedin.com/", "https://t.me/+21111155555"]
    }
];

//company staff section
export default function Staff() {
    return (
        <div>
            <h1 className="text-4xl w-fit mx-auto p-5 mt-5">فريق العمل</h1>
            <div className="flex-wrap justify-around flex flex-row-reverse items-center max-lg:w-full mb-5">
                {staffs.map((staff, index) => (
                    <div key={index} className="text-center text-foreground w-[31%] mt-15 max-lg:w-[45%] max-md:w-[95%] ">
                        <div className="bg-main relative pt-10 rounded-3xl shadow-xl/ p-5 h-64 max-md:h-auto">
                            <Image
                                src={`/img/staff/${staff.img}`}
                                width={80}
                                height={80}
                                alt={"staff"}
                                className="rounded-full staff_img mx-auto absolute shadow-xl/20"
                            />
                            <h1 className="text-2xl font-bold">{staff.name}</h1>
                            <p className="mt-2 text-[#3FE3F3] font-bold">{staff.job}</p>
                            <p className="mt-2">{staff.content}</p>
                            <div className="mt-2 flex gap-2 flex-wrap text-grey flex-row items-center justify-center">
                                <a href={staff.links[0]}>
                                    <FontAwesomeIcon
                                        icon={fab.faFacebookF}
                                        width={30}
                                        height={30}
                                        className="bg-white p-1"
                                    /></a>
                                <a href={staff.links[1]}>
                                    <FontAwesomeIcon
                                        icon={fab.faLinkedinIn}
                                        width={30}
                                        height={30}
                                        className="bg-white p-1"
                                    /></a>
                                <a href={staff.links[2]}>
                                    <FontAwesomeIcon
                                        icon={fab.faTelegram}
                                        width={30}
                                        height={30}
                                        className="bg-white p-1"
                                    /></a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}