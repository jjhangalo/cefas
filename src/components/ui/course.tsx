import Course from "@/types/course";
import Image from "next/image";
import { memo, useCallback } from "react";


export const CourseCardSkeleton = memo(function CourseCardSkeleton() {
    return (
        <div
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-pulse" >
            <div className="p-1 h-48 w-full" >
                <div
                    className="bg-gray-200 w-full h-full aspect-square object-cover rounded-md"
                />
            </div >

            <div className="px-3 pb-3 space-y-2" >
                <div className="bg-gray-300 h-5 mr-2  w-full rounded-sm" />
                <div className="text-gray-500 bg-gray-300 h-3 w-full rounded-md" />
                <div className="text-gray-500 bg-gray-300 h-3 w-4/5 rounded-md" />
            </div >

            <div className="p-3" >
                <div className="bg-gray-300 py-2 mt-auto w-full rounded-lg h-9" />
            </div >
        </div >
    );
});

export const CourseCard = memo(function CourseCard(
    { course }: { course: Course; }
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
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden" >
            <div className="p-1 h-48 w-full" >
                <Image
                    src={course.cover}
                    width={100}
                    height={100}
                    alt={course.name}
                    className="w-full h-full aspect-square object-cover rounded-md"
                />
            </div >

            <div className="px-5 pb-3" >
                <h3 className="text-6xs text-gray-700 font-bold w-full text-center" >{course.name}</h3 >
                <p className="text-gray-500 text-sm clamp-1" >
                    {course.description}
                </p >

                <p className="text-gray-500 text-sm clamp-1" >
                    Preço:
                    <span className="font-bold" >
                    {` ${formatPrice(course.price)}`}
                  </span >
                </p >
            </div >

            <div className="p-3" >
                <button
                    className="bg-blue-300 py-2 mt-auto w-full rounded-lg text-gray-800 hover:bg-blue-400 transition-all duration-200" >
                    Saber mais
                </button >
            </div >
        </div >
    );
});
