"use client";

import {highlightedCourse} from "@/mock/courses.mock";
import Link from "next/link";
import {testimonials} from "@/mock/testimonials.mock";
import {CourseCarousel} from "@/components/ui/course";
import {TestimonialCard} from "@/components/ui/cards";

export default function Courses() {
    return (
        <div className="min-h-screen">
            <section className="bg-gradient-to-r from-amber-100 to-amber-200 text-orange-700 py-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 title">
                        Nossos melhores cursos
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
                        No Centro de Formação São Domingos oferecemos cursos de alta qualidade
                        que preparam-te para o mercado de trabalho. Com professres experientes
                        e metodologias modernas, garantimos o seu sucesso profissional.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="#cursos-destaque"
                            className="font-semibold px-8 py-3 card-shape bg-amber-300 hover:bg-amber-400 transition-colors duration-200">
                            Ver cursos em destaque
                        </Link>
                        <Link
                            href="/cursos/tudo"
                            className="font-semibold px-8 py-3 card-shape border-2 border-orange-700 text-orange-700 hover:bg-amber-300 hover:border-amber-300 transition-colors duration-200">
                            Ver todos os cursos
                        </Link>
                    </div>
                </div>
            </section>

            <CourseCarousel courses={highlightedCourse} title="Cursos mais procurados"/>

            <section className="py-20 bg-gradient-to-br from-amber-50 to-amber-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            O Que Dizem os Nossos Alunos
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Leia as experiências de quem já passou pelos nossos
                            cursos e transformou a sua carreira profissional.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                            <TestimonialCard key={testimonial.id} testimonial={testimonial}/>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
