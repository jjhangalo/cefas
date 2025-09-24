"use client";

import {courses} from "@/mock/courses.mock";
import Image from "next/image";
import Link from "next/link";
import {formatPrice} from "@/util/numbers";
import {useRouter} from "next/navigation";

export default function AllCourses() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-gray-50">
            <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Todos os nossos cursos</h1>
                    <p className="text-xl tex-gray-200 max-w-3xl mx-auto">
                        Explore nossa oferta completa de formação profissional e encontre o curso perfeito para
                        impulsionar a sua carreira.
                    </p>
                </div>
            </section>

            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        {courses.length} Cursos disponíveis
                    </h2>
                    <p className="text-gray-600">
                        Desde informática até idiomas, temos o curso certo para ti
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course) => (
                        <div key={course.id}
                             className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                            <div className="relative h-48">
                                <Image
                                    src={course.cover}
                                    alt={course.name}
                                    className="object-cover"
                                    fill
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {course.name}
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    {course.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold text-blue-600">
                                        {formatPrice(course.price)}
                                    </span>
                                    <Link
                                        href="#"
                                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                        Saber mais
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button
                        onClick={router.back}
                        className="inline-block bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors duration-200">
                        Voltar
                    </button>
                </div>
            </section>
        </div>
    );
}