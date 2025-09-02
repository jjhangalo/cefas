import Course from "@/types/course";
import Image from "next/image";
import Link from "next/link";
import {memo, useCallback, useRef} from "react";
import {ChevronLeft, ChevronRight} from "lucide-react";


export const CourseCardSkeleton = memo(function CourseCardSkeleton() {
    return (
        <div
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-pulse">
            <div className="p-1 h-48 w-full">
                <div
                    className="bg-gray-200 w-full h-full aspect-square object-cover rounded-md"
                />
            </div>

            <div className="px-3 pb-3 space-y-2">
                <div className="bg-gray-300 h-5 mr-2  w-full rounded-sm"/>
                <div className="text-gray-500 bg-gray-300 h-3 w-full rounded-md"/>
                <div className="text-gray-500 bg-gray-300 h-3 w-4/5 rounded-md"/>
            </div>

            <div className="p-3">
                <div className="bg-gray-300 py-2 mt-auto w-full rounded-lg h-9"/>
            </div>
        </div>
    );
});

export const CourseCard = memo(function CourseCard(
    {course}: { course: Course; }
) {
    const formatPrice: (value: number) => string = useCallback((value: number) => {
        return Intl.NumberFormat("pt-AO", {
            style: "currency",
            currency: "AOA",
            maximumFractionDigits: 2,
        }).format(value);
    }, []);

    return (
        <div
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="p-1 h-48 w-full">
                <Image
                    src={course.cover}
                    width={100}
                    height={100}
                    alt={course.name}
                    className="w-full h-full aspect-square object-cover rounded-md"
                />
            </div>

            <div className="px-5 pb-3">
                <h3 className="text-6xs text-gray-700 font-bold w-full text-center">{course.name}</h3>
                <p className="text-gray-500 text-sm clamp-1">
                    {course.description}
                </p>

                <p className="text-gray-500 text-sm clamp-1">
                    Preço:
                    <span className="font-bold">
                    {` ${formatPrice(course.price)}`}
                  </span>
                </p>
            </div>

            <div className="p-3">
                <button
                    className="bg-blue-300 py-2 mt-auto w-full rounded-lg text-gray-800 hover:bg-blue-400 transition-all duration-200">
                    Saber mais
                </button>
            </div>
        </div>
    );
});

export const CourseCarousel = memo(function CourseCarousel(
    {courses, title, showAllLink = true}: CourseCarouselProps
) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const scrollLeft = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({left: -300, behavior: "smooth"});
        }
    }
    const scrollRight = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({left: 300, behavior: "smooth"});
        }
    }

    return (
        <section id="cursos-destaque" className="py-16 page-bg">
            <div className="max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            {title}
                        </h2>
                        <p className="text-gray-600">
                            Descubra os cursos que mais têm procura e que oferecem as
                            melhores oportunidades de carreira no mercado actual.
                        </p>
                    </div>

                    <div className="hidden md:flex space-x-2">
                        <button
                            onClick={scrollLeft}
                            className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow duration-200 text-gray-600 hover:text-blue-600">
                            <ChevronLeft className="h-5 w-5"/>
                        </button>
                        <button
                            onClick={scrollRight}
                            className="p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow duration-200 text-gray-600 hover:text-blue-600">
                            <ChevronRight className="h-5 w-5"/>
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto scrollbar-hide space-x-6 pb-4"
                    style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
                    {courses.map((course) => (
                        <div
                            key={course.id}
                            className="flex-none w-60 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                            <div className="relative h-48 bg-gradient-to-br from-blue-500 to-blue-700">
                                <Image
                                    src={course.cover}
                                    alt={course.name}
                                    fill
                                    className="objecto-cover"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"/>
                            </div>

                            <div className="p-6 h-full flex flex-col flex-wrap space-y-2">
                                <div className="flex flex-col flex-wrap">
                                    <h3 className="text-xl font-semibold text-gray-900 line-clamp-2">
                                        {course.name}
                                    </h3>
                                    <p className="text-gray-600 font-medium line-clamp-3">
                                        {course.description}
                                    </p>
                                </div>

                                <Link
                                    href={`/cursos/${course.id}`}
                                    className="py-3 px-4 w-full text-center bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                                    Ver Detalhes
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {showAllLink && (
                    <div className="text-center mt-8">
                        <Link
                            href="/cursos/tudo"
                            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
                            Ver todos os cursos
                            <ChevronRight className="ml-1 h-4 w-4"/>
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
})

interface CourseCarouselProps {
    courses: Course[];
    title: string;
    showAllLink?: boolean;
}