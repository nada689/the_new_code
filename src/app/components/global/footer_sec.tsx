'use client'
import Link from 'next/link';

//Footer component
export default function Footer() {
    return (
        <>
            <footer className="gradient text-foreground pt-20 pb-2 px-20 w-full max-lg:p-2">
                <div className="flex flex-wrap justify-evenly flex-row-reverse text-right">
                    <div className="w-[24%] max-lg:w-1/2 max-md:w-[90%]">
                        <h2 className="text-[18px] font-black">واكب أحدث ابتكاراتنا، وتعرّف على مستجدات خدماتنا، واقرأ مقالات ملهمة تساعدك على الارتقاء بمشاريعك نحو النجاح</h2>
                    </div>
                    <div className="w-[24%] flex flex-wrap flex-col max-lg:w-1/2 max-md:w-[90%]">
                        <h2 className="text-[18px] font-black">روابط المهمة</h2>
                        <Link
                            href={`#`}
                        >
                            تدريبات واقعك
                        </Link>
                        <Link
                            href={`#`}
                        >
                            فريق العمل
                        </Link>
                        <Link
                            href={`#`}
                        >
                            العملاء
                        </Link>
                        <Link
                            href={`#`}
                        >
                            المدونات
                        </Link>
                    </div>
                    <div className="w-[24%] flex flex-wrap flex-col max-lg:w-1/2 max-md:w-[90%]">
                        <h2 className="text-[18px] font-black">التواصل الاجتماعي</h2>
                        <Link
                            href={`#`}
                        >
                            واتساب
                        </Link>
                        <Link
                            href={`#`}
                        >
                            فيسبوك
                        </Link>
                        <Link
                            href={`#`}
                        >
                            لينكد ان
                        </Link>
                        <Link
                            href={`#`}
                        >
                            انتسغرام
                        </Link>
                    </div>
                    <div className="w-[24%] flex flex-wrap flex-col max-lg:w-1/2 max-md:w-[90%]">
                        <h2 className="text-[18px] font-black">مركز المساعدة</h2>
                        <Link
                            href={`#`}
                        >
                            اسئلة شائعة
                        </Link>
                        <Link
                            href={`#`}
                        >
                            تواصل معنا
                        </Link>
                        <Link
                            href={`#`}
                        >
                            الدليل الارشادي
                        </Link>
                    </div>
                </div>
                <div className="mt-5">
                    <hr />
                    <h2 className="text-[18px] font-black text-center">2025 thenewcode@gmail.com</h2>
                </div>
            </footer>
        </>
    )
}