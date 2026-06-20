'use client'
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap/all";
import '../styles/hero.css'

export default function Home() {
  return (
  <div className="">
    {/*hero section */}
    <div className="Hero_section">
      <h1 className="Hero_name">
        <strong>Abhianv</strong><br />Mudugu
      </h1>
      <div className="Job_title">Fullstack Software Developer</div>
      <p className="Hero_description">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestias pariatur quos quas eaque animi rem ab similique, corrupti laborum. Placeat perferendis saepe eaque similique officiis veritatis beatae cumque illo quia.</p>
      <div className="Hero_buttons">
        <button className="Hero_button Hero_primary">View Projects</button>
        <button className="Hero_button Hero_ghost">Read Blog</button>
      </div>
      <div className="Hero_links">
        <div>Github</div>
        <div>LinkedIn</div>
        <div>Email</div>
      </div>
    </div>

    {/*Featured projects */}

    <div>
      
    </div>
  </div>
  
  );
}
