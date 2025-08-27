import Course from "@/types/course";
import { memo } from "react";
import Image from "next/image";


export const CourseCardSkeleton = memo(function CourseCardSkeleton() {
    return (
        <div
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden animate-pulse"
        >
            <div className="p-6" >
                <div className="flex flex-col items-center mb-4" >
                    <div className="px-3 flex items-center justify-center aspect-square w-full" />
                    <div className="ml-4" >
                        <div className="bg-gray-400 h-18" />
                    </div >
                </div >

                <div className="space-y-3 mb-6 mt-auto" >
                    <div className="h-2 w-full bg-gray-300 rounded-lg" />
                    <div className="h-3 w-2/6 my-3 bg-gray-300 rounded-lg" />
                </div >

                <div >
                    <button
                        disabled={true}
                        className="w-full bg-gray-200 text-white py-3 rounded-lg hover:bg-[#FAE588] transition-colors duration-200 font-medium" >
                    </button >
                </div >
            </div >
        </div >
    );
});

export const CourseCard = memo(function CourseCard(
    { course }: { course: Course; }
) {
    return (
        <div
            className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="p-1 h-48 w-full">
                <Image
                  src={course.cover}
                  width={100}
                  height={100}
                  src={course.cover}
                  alt={course.name}
                  className="w-full h-full aspect-square object-cover rounded-md"
                />
            </div >

            <div className="px-5 pb-3" >
                <h3 className="text-6xs text-gray-700 font-bold w-full text-center" >{course.name}</h3 >
                <p className="text-gray-500 text-sm clamp-1">
                  {course.description}
                </p>

                <p className="text-gray-500 text-sm clamp-1">
                  Preço:
                  <span className="font-bold">
                    {` ${course.price}`}
                  </span>
                </p>
            </div >

            <div className="p-3">
                <button className="bg-blue-300 py-2 mt-auto w-full rounded-lg text-gray-800 hover:bg-blue-400 transition-all duration-200">
                    Saber mais
                </button>
            </div>
        </div >
    );
});
