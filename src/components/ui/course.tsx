import Course from "@/types/course";
import { memo, useState } from "react";

export const CourseCardSkeleton = memo(function CourseCardSkeleton() {
    return (
        <div className="h-12 w-15 bg-gray-200 rounded-md animate-pulse">
            <div className="bg-white w-3/4 h-3" />
        </div>
    )
});

export const CourseCard = memo(function CourseCard(
    { course }: { course: Course }
) {
    const [loadingImage, setLoadingImage] = useState(false);

    return (
        <div className="shadow-2xs drop-shadow-gray-300 bg-gray-100 rounded-md">
            <div className={`m-4 ${loadingImage ? "animate-pulse" : ""}`}>
                <img
                    src={course.cover}
                    loading="lazy"
                    onLoadedData={() => {setLoadingImage(false)}}
                    className="w-16/9"
                    alt={course.name} />
            </div>
            <h3 className="text-xl text-gray-700">{course.name}</h3>
            <p className="text-md text-gray-500">{course.price}</p>
            <p className="text-md text-gray-500">{course.description}</p>
        </div>
    )
});
