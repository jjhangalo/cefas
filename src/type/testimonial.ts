export default interface Testimonial {
    id: number;
    name: string;
    course: string;
    testimony: string;
    rating: 1 | 2 | 3 | 4 | 5;
}