import React from "react";
import Image from "next/image";

export default function Header(){
    return(
        <div className="w-full h-12">
            <div className="flex justify-between pl-2 pr-2 items-center" style={{"--spacing": "16px"} as React.CSSProperties}>
                <div className="logo">
                    <Image
                    className=""
                    src="/marklogsample.svg"
                    alt="logo.js logo"
                    width={100}
                    height={20}
                    priority
                    />
                </div>
                <div className="navigation flex justify-center items-center" style={{"width": "calc(100% - 100px)"} as React.CSSProperties}>
                    <ul className="navigation-list flex fit-content items-center gap-2" style={{"maxWidth": "fit-content", "--spacing": "4px"} as React.CSSProperties}>
                        <li className="nav-item pt-2 pl-4 pr-4 pb-2 rounded-full bg-white text-zinc-900 cursor-pointer hover:bg-sky-300 hover:text-white-900">show case</li>
                        <li className="nav-item pt-2 pl-4 pr-4 pb-2 rounded-full bg-white text-zinc-900 cursor-pointer hover:bg-sky-300">show case</li>
                        <li className="nav-item pt-2 pl-4 pr-4 pb-2 rounded-full bg-white text-zinc-900 cursor-pointer hover:bg-sky-300">show case</li>
                        <li className="nav-item pt-2 pl-4 pr-4 pb-2 rounded-full bg-white text-zinc-900 cursor-pointer hover:bg-sky-300">show case</li>
                        <li className="nav-item pt-2 pl-4 pr-4 pb-2 rounded-full bg-white text-zinc-900 cursor-pointer hover:bg-sky-300">Contact Us</li>
                    </ul>
                </div>
            </div>
        </div>
    )
} 