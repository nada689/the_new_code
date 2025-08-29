import { addDoc, collection, updateDoc } from "firebase/firestore";
import { db } from "@/app/Firebase"
import Form from "next/form";
import { useRef } from "react";
import { useRouter } from "next/navigation";

//ReviewsForm component
export default function Reviews() {
    const formRef = useRef<HTMLFormElement>(null);
    const router = useRouter();
    //function to add reviews
    async function sendReveiw(e: { preventDefault: () => void; }) {
        e.preventDefault();
        if (!formRef.current) return "error";
        try {
            // Add document to Firestore collection
            const docRef = await addDoc(collection(db, "reviews"), {
                name: formRef.current.name_full.value || "",
                job: formRef.current.job.value || "",
                rate: formRef.current.rate.value || 0,
                gender: formRef.current.gender.value || "male",
                message: formRef.current.message.value || "",
            });
            await updateDoc(docRef, {
                id: docRef.id,
            });
            console.log("Document has been written");
            router.push("/"); 
        } catch (error) {
            console.error("Error adding document: ", error);
        }

    }

    return (
        <Form action={"#"} ref={formRef} onSubmit={sendReveiw} className="gradient_form w-[90%] mx-auto mb-10 rounded-md">
            <h1 className="mb-5 py-5 w-[90%] mx-auto text-center text-main text-4xl font-bold">رأيك يهمنا</h1>
            <div className="flex flex-wrap flex-row-reverse justify-evenly text-right w-[90%] mx-auto mb-5">
                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label htmlFor="name_full" dir="rtl" className="text-right text-2xl">الاسم<span className="text-red-600">*</span></label>
                    <input
                        id="name_full"
                        name="name_full"
                        placeholder="الاسم"
                        minLength={2}
                        maxLength={10}
                        required
                        className="text-right bg-white shadow-md rounded-md pr-5 h-[40px] mt-5"
                    />
                </div>
                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label htmlFor="job" dir="rtl" className="text-2xl">الوظيفة</label>
                    <input id="job" name="job" required minLength={2}
                        className="text-right bg-white shadow-md rounded-md pr-5 h-[40px] mt-5" placeholder="Business Man" />
                </div>
            </div>


            <div className="flex flex-wrap flex-row-reverse justify-evenly text-right w-[90%] mx-auto mb-5">
                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label htmlFor="rate" dir="rtl" className="text-2xl">التقييم<span className="text-red-600">*</span></label>
                    <input id="rate" type="number" name="rate"  className="text-right bg-white shadow-md rounded-md pr-5 h-[40px] mt-5" required placeholder="5" min={0}
                        max={5} />
                </div>

                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label className="text-2xl mb-3" dir="rtl">النوع <span className="text-red-600">*</span></label>
                    <div className="flex flex-row-reverse gap-5">
                        <label className="flex items-center gap-2 text-xl">
                            <input
                                type="radio"
                                name="gender"
                                value="male"
                                defaultChecked
                                required
                            />
                            ذكر
                        </label>
                        <label className="flex items-center gap-2 text-xl">
                            <input
                                type="radio"
                                name="gender"
                                value="female"
                            />
                            أنثى
                        </label>
                    </div>
                </div>

            </div>
            <div className="flex flex-col mx-auto text-right w-[82%] max-md:w-[90%]">
                <label htmlFor="message" className="text-2xl mb-5" dir="rtl">نص الرسالة <span className="text-red-600">*</span></label>
                <textarea id="message" name="message" className="w-full text-right bg-white shadow-md rounded-md pt-5 pr-5" dir="rtl" maxLength={140} minLength={5} rows={5} placeholder="اكتب رأيك" required></textarea>
            </div>
            <div className="w-1/2 mx-auto max-md:w-[90%] pb-5">
                <button type="submit" className="gradient_btn shadow-2xl text-white rounded-2xl py-3 w-full mt-10 text-xl">ارسال</button>
            </div>
        </Form>
    );
}
