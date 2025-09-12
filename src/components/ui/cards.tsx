import React, {memo} from "react";
import {Star, Users} from "lucide-react";
import Image from "next/image";
import Testimonial from "@/type/testimonial";

export const MissionVisionValueCard = memo(function MissionVisionValueCard(
    {title, body, icon}: { title: string, body: string, icon: React.ReactNode }
) {
    return (
        <div
            className="bg-white shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300 card-shape">
            <div
                className="bg-amber-100 p-4 w-16 h-16 mx-auto mb-6 items-center justify-center rounded-bl-2xl rounded-tr-2xl">
                {icon}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {title}
            </h3>
            <p>
                {body}
            </p>
        </div>
    );
});


export const LeadershipCard = memo(function LeadershipCard(
    {name, role, desc, image = null}: { name: string, role: string, desc: string, image: string | null }
) {
    return (
        <div className="bg-amber-100 p-8 text-center card-shape">
            <div
                className={`${image === null ? "bg-amber-600" : "bg-gray-300/45"} p-1 w-24 h-24 mx-auto mb-6 flex items-center justify-center rounded-full`}>
                {image !== null ? (
                    <Image src={image} alt={name} height={100} width={100} className="h-full w-full rounded-full"/>
                ) : (
                    <Users className="h-10 w-10 text-white rounded-full"/>
                )}
            </div>
            <div className="text-xl font-semibold text-gray-900 mb-2">
                {name}
            </div>
            <p className="text-orange-600 font-medium mb-4">
                {role}
            </p>
            <p className="text-gray-600">
                {desc}
            </p>
        </div>
    );
});


export const TestimonialCard = memo(
    function TestimonialCard({testimonial}: { testimonial: Testimonial }) {
        const renderStars = (rating: number) => {
            return Array.from({length: 5}, (_, index) => (
                <Star
                    key={index}
                    className={`h-4 w-4 ${index < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                />
            ));
        };

        return (
            <div
                key={testimonial.id}
                className="bg-white card-shape p-6">
                <div className="flex items-center mb-4">
                    {renderStars(testimonial.rating)}
                </div>
                <p className="text-gray-700 mb-4 italic">
                    &#34;{testimonial.testimony}&#34;
                </p>
                <div className="border-t pt-4">
                    <h4 className="font-semibold text-gray-900">
                        {testimonial.name}
                    </h4>
                    <p className="text-sm text-amber-700">
                        {testimonial.course}
                    </p>
                </div>
            </div>
        );
    }
);
