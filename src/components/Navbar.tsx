"use client";

import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface Navigation {
    name: string;
    href: string;
    current: (path: string) => boolean;
}

const navigation: Navigation[] = [
    { name: "Nossa História", href: "/historia", current: (path) => path === "/historia" },
    { name: "Encontre-os", href: "/instituicao", current: (path) => path === "/instituicao" },
    { name: "Nossos Cursos", href: "/cursos", current: (path) => path === "/cursos" },
    { name: "Nossa Equipa", href: "/equipa", current: (path) => path === "/equipa" },
];

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(" ");
}

export default function Example() {
    const path = usePathname();

    return (
        <Disclosure
            as="nav"
            className="relative bg-gray-800/50 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10"
        >
            <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                <div className="relative flex h-16 items-center justify-between">
                    {/* Botão mobile até md */}
                    <div className="absolute inset-y-0 left-0 flex items-center md:hidden">
                        <DisclosureButton
                            className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-200/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
                            <span className="absolute -inset-0.5" />
                            <span className="sr-only">Abrir menu principal</span>
                            <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                            <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
                        </DisclosureButton>
                    </div>

                    {/* Logo e links */}
                    <div className="flex flex-1 items-center justify-center md:items-center md:justify-between">
                        <div className="flex shrink-0 items-center">
                            <Link href="/">
                                <Image
                                    alt="Centro de Formação São Domingos"
                                    src="/logo.png"
                                    className="h-37 w-auto"
                                    width={100}
                                    height={100}
                                />
                            </Link>
                        </div>
                        <div className="hidden md:ml-6 md:block">
                            <div className="flex items-center justify-center space-x-4">
                                {navigation.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        aria-current={item.current(path) ? "page" : undefined}
                                        className={classNames(
                                            item.current(path)
                                                ? "bg-gray-950/50 text-white"
                                                : "text-gray-100 hover:bg-white/5 hover:text-white",
                                            "rounded-md px-3 py-2 text-sm font-medium"
                                        )}
                                    >
                                        {item.name}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Menu mobile */}
            <DisclosurePanel>
                <div className="space-y-1 px-2 pt-2 pb-3">
                    {navigation.map((item) => (
                        <DisclosureButton
                            key={item.name}
                            as="a"
                            href={item.href}
                            aria-current={item.current(path) ? "page" : undefined}
                            className={classNames(
                                item.current(path)
                                    ? "bg-gray-950/50 text-white"
                                    : "text-gray-300 hover:bg-white/5 hover:text-white",
                                "block rounded-md px-3 py-2 text-base font-medium"
                            )}
                        >
                            {item.name}
                        </DisclosureButton>
                    ))}
                </div>
            </DisclosurePanel>
        </Disclosure>
    );
}
