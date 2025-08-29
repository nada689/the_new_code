import Form from "next/form";
import emailjs from "emailjs-com";
import { useRef } from "react";

//ContactForm component
export default function ContactForm() {
    const formRef = useRef<HTMLFormElement>(null);
    //function to send emails
    function sendEmail(e: { preventDefault: () => void; }) {
        e.preventDefault();
        if (!formRef.current) return;
        emailjs
            .sendForm(
                "service_qwtoczk",      // Your service ID
                "template_8zwh1yk",     // Your template ID
                formRef.current,
                "K2rNbzGbR8yL4Y0e0"     // Your public key
            )
            .then(
                () => {
                    alert("Email Sent Successfully");
                },
                (error) => {
                    console.log(error.text);
                }
            );
    }

    return (
        <Form action={"#"} ref={formRef} onSubmit={sendEmail} className="gradient_form w-[90%] mx-auto mb-10 rounded-md">
            <h1 className="mb-5 py-5 w-[90%] mx-auto text-center text-main text-4xl font-bold">تواصل معنا</h1>
            <div className="flex flex-wrap flex-row-reverse justify-evenly text-right w-[90%] mx-auto mb-5">
                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label htmlFor="first_name" className="text-right text-2xl">الاسم الاول</label>
                    <input
                        name="first_name"
                        placeholder="الاسم الاول"
                        minLength={2}
                        maxLength={10}
                        className="text-right bg-white shadow-md rounded-md pr-5 h-[40px] mt-5"
                    />
                </div>
                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label htmlFor="last_name" className="text-right text-2xl">الاسم الثاني</label>
                    <input
                        className="text-right bg-white shadow-md rounded-md pr-5 h-[40px] mt-5"
                        name="last_name"
                        placeholder="الاسم الثاني"
                        minLength={2}
                        maxLength={10}
                    />
                </div>
            </div>


            <div className="flex flex-wrap flex-row-reverse justify-evenly text-right w-[90%] mx-auto mb-5">
                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label htmlFor="email" dir="rtl" className="text-2xl">البريد الإلكتروني<span className="text-red-600">*</span></label>
                    <input id="email" name="email" className="text-right bg-white shadow-md rounded-md pr-5 h-[40px] mt-5" type="email" placeholder="thenewcode@gmail.com" required />
                </div>
                <div className="flex flex-col mx-auto text-right w-[40%] max-md:w-[90%]">
                    <label htmlFor="number" className="text-2xl">رقم الهاتف</label>
                    <input id="number" name="number" className="text-right bg-white shadow-md rounded-md pr-5 h-[40px] mt-5" placeholder="+966562313214" minLength={1}
                        maxLength={13} />
                </div>
            </div>
            <div className="flex flex-col mx-auto text-right w-[82%] max-md:w-[90%]">
                <label htmlFor="message" className="text-2xl mb-5" dir="rtl">نص الرسالة <span className="text-red-600">*</span></label>
                <textarea id="message" name="message" className="w-full text-right bg-white shadow-md rounded-md pt-5 pr-5" dir="rtl" maxLength={140} minLength={5} rows={5} placeholder="اكتب كافة تفاصيل طلبك" required></textarea>
            </div>
            <div className="w-1/2 mx-auto max-md:w-[90%] pb-5">
                <button type="submit" className="gradient_btn shadow-2xl text-white rounded-2xl py-3 w-full mt-10 text-xl">ارسل طلبك</button>
            </div>
        </Form>
    );
}
