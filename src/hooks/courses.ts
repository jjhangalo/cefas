"use server";

import Course from "@/type/course";
import {highlightedCourse} from "@/mock/courses.mock";

export async function fetchCourses(): Promise<Array<Course>> {
    return highlightedCourse;
}
