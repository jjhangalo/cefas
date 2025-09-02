"use client";

import {highlightedCourse} from "@/mock/courses.mock";
import Link from "next/link";
import {Star} from "lucide-react";
import {testimonials} from "@/mock/testimonials.mock";
import {CourseCarousel} from "@/components/ui/course";

export default function Courses() {
    const renderStars = (rating: number) => {
        return Array.from({length: 5}, (_, index) => (
            <Star
                key={index}
                className={`h-4 w-4 ${index < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
            />
        ));
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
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
                            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                            Ver cursos em destaque
                        </Link>
                        <Link
                            href="#"
                            className="title border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:text-blue-600 transition-colors duration-200">
                            Ver todos os cursos
                        </Link>
                    </div>
                </div>
            </section>

            <CourseCarousel courses={highlightedCourse} title={"Cursos mais procurados"}/>

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            O Que Dizem os Nossos Alunos
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Conheça as experiências de quem já passou pelos nossos
                            cursos e transformou a sua carreira profissional.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                                <div className="flex items-center mb-4">
                                    {renderStars(testimonial.rating)}
                                </div>
                                <p className="text-gray-700 mb-4 italic">
                                    &#34;{testimonial.testimony}&#34;
                                </p>
                                <div className="border-t pt-4">
                                    <h4 className="font-semibold text-gray-900">
                                        {testimonial.name}
                                    </h4>
                                    <p className="text-sm text-blue-600">
                                        {testimonial.course}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
