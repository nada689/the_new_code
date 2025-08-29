'use client'
import Image from "next/image";
import Link from 'next/link';
import { usePathname } from "next/navigation";

//header component
export default function NavBar() {
  const pathname = usePathname();

  type NavLink = {
    href: string;
    label: string;
  };
  const links: NavLink[] = [
    { href: "/", label: "الرئيسية" },
    { href: "/about", label: "عن الشركة" },
    { href: "/services", label: "الخدمات" },
    { href: "/projects", label: "أعمالنا" },
    { href: "/blogs", label: "المدونة" },
    { href: "/contact", label: "اطلب الأن" },
  ];
  return (
    <>
      <header className="bg-foreground mb-2 w-full max-sm:px-1">
        <nav className="flex flex-row-reverse items-center bg-white rounded-2xl w-full shadow-xl max-lg:justify-between">
          <Link
            href={`/`}
          >
            <Image
              src="/img/home/logo.png"
              width={150}
              height={150}
              alt={"home"}
            />
          </Link>
          <Image
            src="/img/home/menu.png"
            width={60}
            height={60}
            className={"hidden max-lg:block"}
            alt={"menu"}
            onClick={() => {
              const menu = document.querySelector(".menu_nav");
              menu?.classList.toggle("seen");
            }}
          />
          <div className="menu_nav justify-center w-full flex items-center flex-row-reverse flex-wrap gap-7 max-lg:hidden max-md:!top-[24%] max-sm:!top-[28%]">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? "text-main text-shadow-lg font-bold text-xl" : "text-xl text-shadow-md"}
              >
                {link.label}
              </Link>
            ))}

            <Link
              className={pathname === "/customer" ? "text-main font-bold text-shadow-lg flex items-center gap-4 max-sm:gap-1 flex-row-reverse text-xl" : "text-shadow-md flex items-center gap-4 max-sm:gap-1 flex-row-reverse text-xl"}
              href={`/customer`}
            >
              خدمة العملاء
              <Image
                src="/img/home/customer.png"
                width={50}
                height={50}
                alt={"customer"}
                className={"max-lg:hidden"}
              />
            </Link></div>

        </nav>
      </header>
    </>
  )
}