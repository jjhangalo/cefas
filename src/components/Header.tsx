"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { useState, useEffect, useCallback } from "react";

export function Header() {
    const [showSidebar, setShowSidebar] = useState<boolean>(false);
    const onClick = useCallback(() => { setShowSidebar(true) }, []);
    const closeSidebar = useCallback(() => setShowSidebar(false), []);

    useEffect(() => {
        window.addEventListener("Escape", () => { setShowSidebar(false); })
    }, []);


    return (
        <>
            <header className="flex bg-blue-100 flex-row flex-nowrap px-3 items-center justify-between">
                <Link href="/">
                    <Image src="/logo.png" alt="Centro de Formação São Domingos" width="128" height="21" />
                </Link>

                <button className="hover:cursor-pointer" onClick={onClick}>
                    <Menu className="md:hidden w-9 h-9" />
                </button>

                <ul className="hidden md:flex gap-2 items-center text-sm">
                    <li className="px-4 py-2 rounded-md hover:bg-gray-300">
                        <Link href="/historia">História</Link>
                    </li>
                    <li className="px-4 py-2 rounded-md hover:bg-gray-300">
                        <Link href="/instituicao">Conheça-nos</Link>
                    </li>
                    <li className="px-4 py-2 rounded-md hover:bg-gray-300">
                        <Link href="/cursos">Nossos cursos</Link>
                    </li>
                    <li className="px-4 py-2 rounded-md hover:bg-gray-300">
                        <Link href="/equipa">Nossa Equipa</Link>
                    </li>
                    <li className="px-4 py-2 rounded-md hover:bg-blue-300">
                        <Link href="/blog">Blog</Link>
                    </li>
                </ul>
            </header>
            
            {showSidebar && <Sidebar onClick={closeSidebar} />}
        </>
    );
}
