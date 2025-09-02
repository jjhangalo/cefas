import Course from "@/type/course";
import {barto, claudio, erickson, frei, josimar, nathaniel, orlando, osvaldo, tercio} from "@/mock/teachers.mock";

export const courses: Course[] = [
    {
        id: 1,
        name: "Informática na Óptica do Utilizador",
        description: "Curso de informática",
        price: 20_000,
        cover: "/image/cefas.png",
        teachers: [josimar, osvaldo, claudio],
    },
    {
        id: 2,
        name: "Excel Avançado",
        description: "Curso de excel avançado",
        price: 30_000,
        cover: "/image/cefas.png",
        teachers: [osvaldo, josimar],
    },
    {
        id: 3,
        name: "Inglês - Beginner",
        description: "Primeiro nível do curso de inglês",
        price: 10_000,
        cover: "/image/cefas.png",
        teachers: [orlando, tercio, nathaniel, erickson],
    },
    {
        id: 4,
        name: "Inglês - Elementary",
        description: "Segundo nível do curso de inglês",
        price: 15_000,
        cover: "/image/cefas.png",
        teachers: [orlando, tercio, nathaniel, erickson],
    },
    {
        id: 5,
        name: "Inglês - Lower Intermediate",
        description: "Terceiro nível do curso de inglês",
        price: 18_000,
        cover: "/image/cefas.png",
        teachers: [orlando, tercio, nathaniel, erickson],
    },
    {
        id: 6,
        name: "Inglês - Intermediate",
        description: "Quatro nível do curso de inglês",
        price: 20_000,
        cover: "/image/cefas.png",
        teachers: [orlando, tercio, nathaniel, erickson],
    },
    {
        id: 7,
        name: "Inglês - Upper Intermediate",
        description: "Quinto nível do curso de inglês",
        price: 20_000,
        cover: "/image/cefas.png",
        teachers: [orlando, tercio, nathaniel, erickson],
    },
    {
        id: 8,
        name: "Inglês - Advanced",
        description: "Sexto nível do curso de inglês",
        price: 20_000,
        cover: "/image/cefas.png",
        teachers: [orlando, tercio, nathaniel, erickson],
    },
    {
        id: 9,
        name: "Inglês - Teacher Training",
        description: "Curso de treinamento de professores de inglês",
        price: 30_000,
        cover: "/image/cefas.png",
        teachers: [orlando, tercio, nathaniel, erickson],
    },
    {
        id: 10,
        name: "Contabilidade",
        description: "Curso de contabilidade",
        price: 40_000,
        cover: "/image/cefas.png",
        teachers: [],
    },
    {
        id: 11,
        name: "Contabilidade Informatizada",
        description: "Curso de contabilidade informatizada",
        price: 45_000,
        cover: "/image/cefas.png",
        teachers: [],
    },
    {
        id: 12,
        name: "Secretariado",
        description: "Curso de secretariado",
        price: 40_000,
        cover: "/image/cefas.png",
        teachers: [],
    },
    {
        id: 13,
        name: "Base de Dados",
        description: "Curso de base de dados",
        price: 40_000,
        cover: "/image/cefas.png",
        teachers: [frei],
    },
    {
        id: 14,
        name: "Fundamentos de Java",
        description: "Curso de fundamentos de Java",
        price: 50_000,
        cover: "/image/cefas.png",
        teachers: [barto],
    },
    {
        id: 15,
        name: "Desenvolvimento de Aplicações Web",
        description: "Desenvolvimento de aplicações web com Jakarta",
        price: 40_000,
        cover: "/image/cefas.png",
        teachers: [frei],
    },
    {
        id: 16,
        name: "Francês",
        description: "Curso de francês",
        price: 40_000,
        cover: "/image/cefas.png",
        teachers: [orlando],
    },
    {
        id: 17,
        name: "Programação em Kotlin",
        description: "Curso de programação em Kotlin",
        price: 55_000,
        cover: "/image/cefas.png",
        teachers: [barto],
    },
    {
        id: 18,
        name: "Automação com Python",
        description: "Curso introdutório de automação de escritório com Python",
        price: 70_000,
        cover: "/image/cefas.png",
        teachers: [barto]
    },
]

export const highlightedCourse: Course[] = [
    {
        id: 1,
        name: "Informática na Óptica do Utilizador",
        description: "Curso de informática",
        price: 20_000,
        cover: "/image/cefas.png"
    },
    {
        id: 2,
        name: "Excel Avançado",
        description: "Curso de excel avançado",
        price: 30_000,
        cover: "/image/cefas.png"
    },
    {
        id: 3,
        name: "Inglês",
        description: "Curso de Inglês",
        price: 10_000,
        cover: "/image/cefas.png"
    },
    {
        id: 10,
        name: "Contabilidade",
        description: "Curso de contabilidade",
        price: 40_000,
        cover: "/image/cefas.png"
    },
    {
        id: 12,
        name: "Secretariado",
        description: "Curso de secretariado",
        price: 40_000,
        cover: "/image/cefas.png"
    },
    {
        id: 13,
        name: "Base de Dados",
        description: "Curso de base de dados",
        price: 40_000,
        cover: "/image/cefas.png"
    },
    {
        id: 14,
        name: "Fundamentos de Java",
        description: "Curso de fundamentos de Java",
        price: 50_000,
        cover: "/image/cefas.png"
    },
];
