import { db } from '@/app/Firebase';
import { Carousel, Rate } from 'antd';
import { collection, getDocs } from 'firebase/firestore';
import Image from "next/image";
import Link from 'next/link';
import { useEffect, useState } from 'react';
type ReviewsList = {
    id: string;
    name: string;
    job: string;
    rate: number;
    message: string;
    gender: string;
}
//reviews section
export default function Slider() {
    const [reviews, setReviews] = useState<ReviewsList[]>([]);

    // Fetch reviews data
    async function Get_data() {
        try {
            setReviews([]); // Clear users array

            const querySnapshot = await getDocs(collection(db, "reviews"));

            const review: ReviewsList[] = [];

            querySnapshot.forEach((doc) => {

                review.push({
                    id: doc.id,
                    job: doc.data().job,
                    name: doc.data().name,
                    rate: doc.data().rate,
                    gender: doc.data().gender,
                    message: doc.data().message,
                });

            });

            setReviews(review);
        } catch (error) {
            console.error("Error retrieving data: ", error);
        }
    };
    useEffect(() => {
        Get_data();
    }, []);
    return (
        <div className="vision_box py-10">
            <div className="slider_rate relative w-[90%] mx-auto max-lg:w-[90%] max-lg:mx-auto ">
                <div className="z-30 slider_content absolute w-1/2 text-right right-0 max-md:w-[90%] max-lg:mx-auto">
                    <h2 className="text-main text-3xl font-bold">آراء العملاء عن تجربتهم معنا</h2>
                    <p className="text-2xl">اطلع على تجارب عملائنا السعداء، واكتشف كيف ساهمت خدماتنا في تعزيز نجاح مشاريعهم وتحقيق أهدافهم</p>
                    <Link href={"/review"}><input type="button" value="أضف رأيك" className="cursor-pointer text-foreground z-20 gradient_btn shadow-2xl rounded-2xl py-3 w-1/2 mt-10 text-xl" />
                    </Link>
                </div>
                <Carousel arrows dots={false} infinite={true} autoplay>
                    {reviews.map((review) => (
                        <div key={review.id} className="!w-[49%] bg-foreground shadow-md m-5 border-t-[10px] border-r-[10px] border-(--main) rounded-3xl p-10 max-md:!w-full max-md:p-5">
                            <div className="flex flex-row-reverse justify-around max-lg:flex-wrap max-md:justify-center">
                                <div>
                                    <div className="flex flex-row justify-between items-end">
                                        <div>
                                            <h3>{review.name}</h3>
                                            <h3>{review.job}</h3>
                                            <Rate defaultValue={review.rate} disabled />
                                        </div>
                                        <div>
                                            <Image
                                                src="/img/home/Quotation.png"
                                                width={100}
                                                height={100}
                                                alt="Quotation"
                                            />
                                        </div>
                                    </div>
                                    <p className="text-right">{review.message}</p>
                                </div>

                                <Image
                                    src={
                                        review.gender === "male"
                                            ? "/img/staff/staff_img.jpg"
                                            : "/img/home/rate.png"
                                    }
                                    width={150}
                                    height={240}
                                    className="rounded-2xl w-[200px] h-[240px]"
                                    alt={review.gender}
                                />
                            </div>
                        </div>
                    ))}
                </Carousel>
            </div>
        </div>
    )
};
