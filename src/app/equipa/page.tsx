import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { teamMembers } from "@/mock/team.mock";
import TeamMember from "@/types/team";
import { Users } from "lucide-react";

export const metadata: Metadata = {
    title: "Equipa São Domingos",
    description: "Os profissionais responsáveis por transformar o seu futuro",
};

export default function Team() {
    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-amber-100 to-amber-200 text-orange-700 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Nossa Equipa
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                        Conheça os profissionais dedicados que fazem do Centro de Formação São Domingos um lugar de excelência.
                    </p>
                </div>
            </section>

            {/* Team Members Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Nossos Colaboradores
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Profissionais experientes e apaixonados por educação, prontos para guiar o seu sucesso.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {teamMembers.map((member: TeamMember) => (
                            <div
                                key={member.id}
                                className="bg-gray-50 rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-300"
                            >
                                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-orange-700">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                    {member.name}
                                </h3>
                                <p className="text-orange-700 font-medium mb-3">
                                    {member.role}
                                </p>
                                <p className="text-gray-700 text-sm">
                                    {member.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-orange-700 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Junte-se à Nossa Equipa
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        Acreditamos no poder da educação para transformar vidas. Se você compartilha dessa paixão, venha fazer parte do nosso time!
                    </p>
                    <Link
                        href="/contacto" // Assuming a contact page exists or will be created
                        className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
                    >
                        Fale Connosco
                    </Link>
                </div>
            </section>
        </div>
    );
}
