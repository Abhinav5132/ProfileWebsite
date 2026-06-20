import { redirect } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger, SplitText } from "gsap/all";
import './styles/title.css'

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export default function page(){
  redirect("/home");
}

export function Titlebar() {
  return (
    <div className="Title_bar_container">
      <div className="Title_bar_logo">
        AM
      </div>
      <div className="Title_bar_links">
        <div className="Title_bar_link">Projects</div>
        <div className="Title_bar_link">Blog</div>
        <div className="Title_bar_link">About</div>
        <div className="Title_bar_hire">Hire Me</div>
      </div>
    </div>
  );
}
