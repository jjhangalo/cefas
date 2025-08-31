import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog São Domingos",
    description: "Fique a par das notícias sobre o nosso centro de o mundo profissional afora",
}

export default function Blog() {
    return (
        <div className="page">
            <h3>Blog São Domingos</h3>
        </div>
    );
}
