"use client";

import Link from "next/link";

//book now component
export default function BookNow() {
    return (
        <div className="w-[90%] text-center mx-auto py-10">
            <h1 className="text-3xl mb-5 max-md:text-2xl text-main font-bold">هل أنت مستعد لأعمال أفضل وأكثر إنتاجية؟</h1>
            <p>توقف عن القلق بشأن مشاكل التكنولوجيا. ركز على عملك. دعونا نقدم الدعم الذي تستحقه</p>
            <Link href={"/contact"}><input type="button" value="اتصل الان" className="gradient_btn shadow-2xl rounded-2xl py-3 w-1/4 text-white mt-10 text-xl max-md:w-[60%]" />
            </Link>
        </div>
    );
}
