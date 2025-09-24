// noinspection JSDeprecatedSymbols

"use client";

import Image from "next/image"
import {
    GalleryVerticalEnd as Gallery,
    GraduationCap,
    GraduationCapIcon as GraduationBoard,
    Mail,
    Map,
    Phone,
    PhoneOutgoing as WhatsApp
} from "lucide-react";
import {FooterLink} from "@/components/ui/link";

export default function Footer() {
    return (
        <footer className="bg-gray-700 text-white px-6 py-12">
            <div className="flex flex-col">
                <div className="flex flex-row space-x-2 justify-center md:justify-start items-center">
                    <GraduationCap className="h-12 w-12 text-amber-500"/>
                    <div>
                        <h1 className="text-xl font-bold">São Domingos</h1>
                        <p className="text-xs text-gray-200">Centro de Formação</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 space-y-2">
                    {/* Social Links */}
                    <div className=" space-y-2 mt-4 grid sm:justify-center md:justify-start">
                        <h3 className="text-start font-medium text-xl mb-1">Redes Sociais</h3>
                        <FooterLink
                            text="Instagram"
                            url="#"
                            social={true}
                            icon={
                                <Image
                                    src={"/image/instagram.png"}
                                    alt={"Ícone Instagram"}
                                    width={75} height={75}
                                    className={"w-5 h-5"}
                                />
                            }
                        />
                        <FooterLink
                            text={"Facebook"}
                            url={"#"}
                            social={true}
                            icon={
                                <Image
                                    src={"/image/facebook.png"}
                                    alt={"Ícone Facebook"}
                                    width={75} height={75}
                                    className={"w-5 h-5"}
                                />
                            }
                        />

                        <FooterLink
                            text={"LinkedIn"}
                            url={"#"}
                            social={true}
                            icon={
                                <Image
                                    src={"/image/linkedin.png"}
                                    alt={"Ícone LinkedIn"}
                                    width={75} height={75}
                                    className={"w-5 h-5"}
                                />
                            }
                        />
                    </div>

                    {/* Contact Links */}
                    <div className="space-y-2 mt-4 grid justify-end sm:justify-center md:justify-start">
                        <h3 className="text-end sm:text-start font-medium text-xl mb-1">Contactos</h3>
                        <FooterLink
                            text={"Telefone"}
                            url={"tel:+244945515954"}
                            social={false}
                            icon={<Phone className="w-5 h-5"/>}
                        />
                        <FooterLink
                            text={"WhatsApp"}
                            url={"https://wa.me/+244945515954"}
                            social={true}
                            icon={<WhatsApp className="w-5 h-5"/>}
                        />
                        <FooterLink
                            text={"Email"}
                            url={"mailto:centrofsd@ofmcap.com"}
                            social={true}
                            icon={<Mail className="w-5 h-5"/>}
                        />
                    </div>

                    {/* Useful Links */}
                    <div className="space-y-2 mt-4 grid justify-start sm:justify-center md:justify-start">
                        <h3 className="font-medium text-xl mb-1">Links Úteis</h3>

                        <FooterLink
                            text={"Localização"}
                            url={"#"} social={false}
                            icon={<Map className="w-5 h-5"/>}
                        />

                        <FooterLink
                            text={"Galeria"}
                            url={"#"} social={false}
                            icon={<Gallery className="w-5 h-5"/>}
                        />

                        <FooterLink
                            text={"Quadro de Formação"}
                            url={"#"} social={false}
                            icon={<GraduationBoard className="w-5 h-5"/>}
                        />
                    </div>

                    {/* Quick Access */}
                    <div className="space-y-2 mt-4 grid justify-end sm:justify-center md:justify-start">
                        <h3 className="text-end sm:text-start font-medium text-xl mb-1">Acesso Rápido</h3>

                        <FooterLink
                            text={"PlayStore"}
                            url={"#"} social={false}
                            classes={"justify-end sm:justify-start"}
                            icon={
                                <Image
                                    src="/image/play-store.png"
                                    alt={"Ícone PlayStore"}
                                    width={75} height={75}
                                    className={"w-5 h-5"}
                                />
                            }/>

                        <FooterLink
                            text={"App Store"}
                            url={"#"} social={false}
                            classes={"justify-end sm:justify-start"}
                            icon={
                                <Image
                                    src={"/image/app-store.png"}
                                    alt={"Ícone AppStore"}
                                    width={75} height={75}
                                    className={"w-5 h-5"}
                                />
                            }/>
                    </div>
                </div>
            </div>
        </footer>
    );
}
