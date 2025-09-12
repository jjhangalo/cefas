import Course from "@/type/course";
import Image from "next/image";
import Link from "next/link";
import {memo, useCallback, useRef} from "react";
import {ChevronLeft, ChevronRight} from "lucide-react";
import {formatPrice} from "@/util/numbers";
import {wait} from "next/dist/lib/wait";


export const CourseCardSkeleton = memo(function CourseCardSkeleton() {
    return (
        <div
            className="bg-white transition-all duration-300 overflow-hidden animate-pulse">
            <div className="p-1 h-48 w-full">
                <div
                    className="bg-gray-200 w-full h-full aspect-square object-cover"
                />
            </div>

            <div className="px-3 pb-3 space-y-2">
                <div className="bg-gray-300 h-5 mr-2  w-full"/>
                <div className="text-gray-500 bg-gray-300 h-3 w-full"/>
                <div className="text-gray-500 bg-gray-300 h-3 w-4/5"/>
            </div>

            <div className="p-3">
                <div className="bg-gray-300 py-2 mt-auto w-full h-9"/>
            </div>
        </div>
    );
});

export const CourseCard = memo(function CourseCard(
    {course}: { course: Course; }
) {
    return (
        <div
            className="flex-none w-60 bg-white shadow-xs hover:shadow-xl card-shape overflow-hidden">
            <div className="relative h-48 bg-gradient-to-br from-amber-500 to-amber-700">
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
                    className="py-3 px-4 w-full text-center primary-button card-shape transition-colors duration-200 font-medium">
                    Ver Detalhes
                </Link>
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
        <section id="cursos-destaque" className="py-16 bg-gradient-to-br from-amber-50 to-amber-100">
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
                            className="p-2 bg-white text-gray-600 hover:text-amber-600">
                            <ChevronLeft className="h-5 w-5"/>
                        </button>
                        <button
                            onClick={scrollRight}
                            className="p-2 bg-white text-gray-600 hover:text-amber-600">
                            <ChevronRight className="h-5 w-5"/>
                        </button>
                    </div>
                </div>

                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto scrollbar-hide space-x-6 pb-4"
                    style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
                    {courses.map((course) => (
                        <CourseCard key={course.id} course={course}/>
                    ))}
                    <div
                        className="flex-none w-60 bg-white shadow-xs hover:shadow-xl card-shape overflow-hidden">
                        <div className="flex justify-center items-center h-full">
                            <Link href="/cursos/tudo" className="inline-flex items-center text-xl">
                                Todos os cursos
                                <ChevronRight className="ml-1 h-6 w-6"/>
                            </Link>
                        </div>
                    </div>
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
