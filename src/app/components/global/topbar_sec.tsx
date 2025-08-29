import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";

//top bar section 
export default function Topbar() {
  return (
    <div className={"bg-main flex justify-between items-center flex-wrap p-3 max-md:justify-center"}>
      <div className="flex flex-row-reverse gap-2.5 text-foreground items-center">
        <div className="text-xl"> :تابعنا على الصفحات</div>
        <div className="flex gap-2 flex-wrap text-grey flex-row-reverse items-center">
          <a href="https://www.instagram.com/">
            <FontAwesomeIcon
              icon={fab.faInstagram}
              width={30}
              height={30}
              className="rounded-full bg-white p-1"
            /></a>
          <a href="https://www.facebook.com/">
            <FontAwesomeIcon
              icon={fab.faFacebookF}
              width={30}
              height={30}
              className="rounded-full bg-white p-1"
            /></a>
          <a href="https://x.com/">
            <FontAwesomeIcon
              icon={fab.faTwitter}
              width={30}
              height={30}
              className="rounded-full bg-white p-1"
            />
          </a>

        </div>
      </div>
      <div className="flex flex-row gap-2.5 text-foreground items-center">
        <div className="flex gap-2 flex-wrap items-center">
          <FontAwesomeIcon icon={fas.faPhone} className="w-5" />
          1220000000000
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <FontAwesomeIcon icon={far.faEnvelope} className="w-5" />
          thenewcode@gmail.com
        </div>
      </div>
    </div>
  );
}
