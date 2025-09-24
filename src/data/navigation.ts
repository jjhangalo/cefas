import Navigation from "@/type/navigation";

export const navigation: Navigation[] = [
    {
        name: "Nossa História",
        href: "/historia",
        current: (path) => path === "/historia"
    },
    {
        name: "Encontre-os",
        href: "/instituicao",
        current: (path) => path === "/instituicao"
    },
    {
        name: "Nossos Cursos",
        href: "/cursos",
        current: (path) => path === "/cursos"
    },
    {
        name: "Nossa Equipa",
        href: "/equipa",
        current: (path) => path === "/equipa"
    },
];
