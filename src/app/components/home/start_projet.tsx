"use client";
import Image from "next/image";
import Link from 'next/link';

//start your poject with us section
export default function Start() {
    return (
        <>
            <div className="w-full py-15">
                <div className={"relative my-32 w-full"}>
                    <Image
                        src="/img/home/project_start.png"
                        width={1400}
                        height={300}
                        className={"w-full h-[320px]"}
                        alt={"home"}
                    />
                    <Image
                        src="/img/home/rocket.png"
                        width={1400}
                        height={880}
                        className={"w-[50%] absolute -top-2/3 right-0 max-lg:-top-1/5 max-md:hidden"}
                        alt={"rocket"}
                    />
                    <div className={"absolute text-foreground w-1/2 inset-x-30  top-1/5 text-center max-md:w-11/12 max-md:inset-x-0 max-md:mx-auto"}>
                        <div>
                            <h1 className="text-5xl mb-5 max-md:text-4xl">لتبدأ معنا قصة نجاحك</h1>
                            <Link href={"/contact"}><input type="button" value="ابدأ مشروعك" className="gradient_btn shadow-2xl rounded-2xl py-3 w-1/2 mt-10 text-xl" />
                            </Link>
                        </div>

                    </div>
                </div>

            </div>
        </>
    );
}