import Teacher from "./teacher";

export default interface Course {
    id: number;
    name: string;
    description: string;
    price: number;
    cover: string;
    teachers: Teacher[]
}
