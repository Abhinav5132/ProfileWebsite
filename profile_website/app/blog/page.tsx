'use client'
import { useParams } from "next/navigation"
import { useEffect } from "react"
import Image from "next/image"


export default function BlogPage(){
    const {blogId, blogName} = useParams()
    
    const title = "Building My Watch List"
    const content = `Lorem ipsum dolor sit amet consectetur adipisicing elit. 
    Accusamus dignissimos totam perferendis nobis, explicabo molestias quidem fuga, 
    illum repudiandae debitis adipisci. Voluptatibus minima provident corrupti consectetur natus aspernatur nesciunt hic.`
    const image = "/image.png";

    return (
        <>
            <header>
                <h1>Abhinav Mudugu</h1>
            </header>
            <main>
                <div>
                    <Image src={image} alt="Image displaying the project" width={600} height={300} loading="eager"></Image>
                </div>
                <div>
                    {content}
                </div>
            </main>
        </>
    )
}