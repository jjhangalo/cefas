import {Award, GraduationCap, Heart, Users} from "lucide-react";
import type {Metadata} from "next";
import Link from "next/link";
import {LeadershipCard, MissionVisionValueCard} from "@/components/ui/cards";

export const metadata: Metadata = {
    title: "História São Domingos",
    description: "Conheça a academia que já formou milhares de profissionais a nível nacional",
};


export default function History() {
    return (
        <div className="min-h-screenn bg-gray-200">
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Nossa História
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                        Mais de duas décadas a formar profissionais qualificados e a transformar vidas em Angola
                    </p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                                Centro de Formação São Domingos
                            </h2>
                            <div className="space-y-6 text-lg text-gray-700">
                                <p>
                                    O Centro de Formação São Domingos surgiu nos anos de 2002
                                    titulado como um dos melhores centros a nível nacional. O
                                    centro contém características que o diferenciam de muitos outros.
                                </p>
                                <p>
                                    Com cursos interessantes e formadores capacitados em atender
                                    as demandas do mercado, o mesmo vem crescendo a cada época,
                                    sempre primando pela excelência no ensino e pela formação
                                    de profissionais qualificados.
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-center">
                            <div className="bg-blue-100 rounded-full p-8">
                                <GraduationCap className="h-32 w-32 text-blue-600"/>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Nossos Valores e Missão
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <MissionVisionValueCard
                            title="Amor ao próximo"
                            body="Primado pelo ensino e amor aor próximo, procuramos ajudar as pessoas que nos acompanham em diversas áreas razões sociais."
                            icon={<Heart className="h-8 w-8 text-blue-600"/>}
                        />
                        <MissionVisionValueCard
                            title="Diversidade de Ensino"
                            body="O centro trabalha nas mais diversas áreas de ensino, oferecendo formação completa e adaptada às necessidades do mercado."
                            icon={<Users className="h-8 w-8 text-blue-600"/>}
                        />

                        <MissionVisionValueCard
                            title="Excelência Reconhecida"
                            body="Reconhecido como um dos melhores centros de forma a nível nacional, mantemos padrões elevados de qualidade."
                            icon={<Award className="h-8 w-8 text-blue-600"/>}
                        />
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Nossa Liderança
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Liderado por uma equipa de Frei pertencentes à Ordem dos Frades Menores Capuchinhos
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <LeadershipCard
                            name="Frei Joaquim José Hangalo"
                            role="Director Geral"
                            desc="Engenheiro Informático, Analista de Dados e Professor."
                            image="/image/leader.png"
                        />
                        <LeadershipCard
                            name="Frei António Silva"
                            role="Subdirector"
                            desc=" Professor dedicado, actualmente coordenando as actividades do centro."
                            image="/image/leader.jpg"
                        />
                    </div>
                </div>
            </section>

            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        Faça parte da nossa história
                    </h2>
                    <p className="text-xl mb-8 max-w-2xl mx-auto">
                        Junte-se a milhares de profissionais que transformaram suas carreiras
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/cursos"
                            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
                        >
                            Nossos Cursos
                        </Link>
                        <Link
                            href="/equipa"
                            className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
                        >
                            Nossa Equipa
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
