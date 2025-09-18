import {memo} from "react";
import Link from "next/link";

export const FooterLink = memo(
    function FooterLink({text, url, icon, social = true, classes = ""}: {
        text: string,
        url: string,
        classes?: string,
        social: boolean,
        icon: React.ReactNode
    }) {
        return (
            <div className={`flex items-center space-x-1 ${classes}`}>
                {icon}
                <Link
                    className="hover:underline"
                    href={url} target="_blank"
                    rel={social ? "noopener noreferer" : ""}
                >
                    {text}
                </Link>
            </div>
        );
    }
);
