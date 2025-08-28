"use server";

import { courses } from "@/mock/courses.mock";
import Course from "@/types/course";

export async function fetchCourses(): Promise<Array<Course>> {
    return courses;
}
