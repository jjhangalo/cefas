import {ArrowRight, Award, ClockFading, Users} from "lucide-react";
import Image from "next/image";
import {useCallback} from "react";

export default function Home() {
    const formatNumber = useCallback((value: number) => {
        return Intl.NumberFormat("pt-AO", {style: "decimal"})
            .format(value);
    }, [])

    return (
        <div className="min-h-screen">
            <section id="inicio" className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Content */}
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                                    Transforme seu
                                    <span className="text-blue-600 block">Futuro Profissional</span>
                                </h1>
                                <p className="text-xl text-gray-600 leading-relaxed">
                                    No Centro de Formação São Domingos, oferecemos cursos profissionais
                                    de qualidade e excelência que preparam-te para o mercado de trabalho.
                                </p>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-6">
                                <div className="text-center">
                                    <div className="flex justify-center mb-2">
                                        <ClockFading className="h-8 w-8 text-blue-600"/>
                                    </div>
                                    <div className="text-2xl font-bold text-gray-900">20+</div>
                                    <div className="text-sm text-gray-600">Anos de Experiência</div>
                                </div>
                                <div className="text-center">
                                    <div className="flex justify-center mb-2">
                                        <Users className="h-8 w-8 text-blue-600"/>
                                    </div>
                                    <div className="text-2xl font-bold text-gray-900">{formatNumber(10000)}+</div>
                                    <div className="text-sm text-gray-600">Alunos Formados</div>
                                </div>
                                <div className="text-center">
                                    <div className="flex justify-center mb-2">
                                        <Award className="h-8 w-8 text-blue-600"/>
                                    </div>
                                    <div className="text-2xl font-bold text-gray-900">95%</div>
                                    <div className="text-sm text-gray-600">Taxa de Emprego</div>
                                </div>
                            </div>

                            {/* CTA Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a
                                    href="/cursos"
                                    className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all duration-200 font-medium text-center flex items-center justify-center group"
                                >
                                    Ver Cursos Disponíveis
                                    <ArrowRight
                                        className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200"/>
                                </a>
                                <a
                                    href="/cursos"
                                    className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-200 font-medium text-center"
                                >
                                    Saiba Mais
                                </a>
                            </div>
                        </div>

                        <div className="hidden md:block relative">
                            <div className="bg-gradient-to-br px-8 py-2 flex flex-row flex-nowrap justify-center">
                                <Image
                                    src="/image/cefas.png"
                                    alt="CFSD"
                                    width={200}
                                    height={200}
                                    className="w-4/5 aspect-square"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
