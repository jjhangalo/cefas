"use server";

import Course from "@/types/course";
import {highlightedCourse} from "@/mock/courses.mock";

export async function fetchCourses(): Promise<Array<Course>> {
    return highlightedCourse;
}
