"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

export default function Sidebar(
    {onClick}: {onClick: () => {}},
) {
    return (
        <aside className="relative grid grid-cols grid-col-1 px-3 py-2">
            <button onClick={onClick} className="hover:cursor-pointer">
                <X className="w-9 h-9" />
            </button>
            <Link href="/historia">História</Link>

            <Link href="/instituicao">Conheça-nos</Link>

            <Link href="/cursos">Nossos cursos</Link>

            <Link href="/equipa">Nossa Equipa</Link>

            <Link href="/blog">Blog</Link>
        </aside>
    );
}
