"use client";

import {fetchCourses} from "@/hooks/courses";
import Course from "@/types/course";
import {useEffect, useState} from "react";

export default function Courses() {
    const [courses, setCourses] = useState<Array<Course>>([]);
    const [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        setTimeout(
            async () => {
                setCourses(await fetchCourses());
                setLoading(false)
            },
            2000
        );
    }, []);

    return (
        <div className="page">

        </div>
    );
}
