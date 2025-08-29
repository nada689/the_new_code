"use client";
import Image from "next/image";
import Link from "next/link";
//landing section 
export default function Hero() {
  return (
    <>
      <div>
        <div className={"relative w-full h-full overflow-y-hidden"}>
          <Image
            src="/img/home/Hero_Iamge.png"
            width={1400}
            height={880}
            className={"w-full h-120"}
            alt={"home"}
          />
          <div className={"absolute text-foreground w-1/2 mx-auto inset-x-0 top-1/5 text-center max-lg:w-11/12 max-md:w-11/12"}>
            <h1 className="text-6xl mb-5 max-md:text-4xl">واقعك لتصميم وبرمجة المواقع والتطبيقات</h1>
            <p className="text-2xl max-md:text-xl">
              نحن مؤسسة تصميم وبرمجة مواقع وتطبيقات رقمية قائمة على نجاح تجربة
              المستخدم، نعمل على خلق حلول تصميمية وبرمجية مبتكرة
            </p>
            <Link href={"/contact"}>
              <input type="button" value="اتصل الان" className="bg-primary rounded-2xl py-3 w-2/6 mt-10 text-xl" />
            </Link>
          </div>
        </div>

      </div>
    </>
  );
}
