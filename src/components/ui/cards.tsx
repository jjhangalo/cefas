import React, {memo} from "react";
import {Users} from "lucide-react";
import Image from "next/image";

export const MissionVisionValueCard = memo(function MissionVisionValueCard(
    {title, body, icon}: { title: string, body: string, icon: React.ReactNode }
) {
    return (
        <div
            className="bg-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-shadow duration-300">
            <div
                className="bg-blue-100 rounded-full p-4 w-16 h-16 mx-auto mb-6 items-center justify-center">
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
        <div className="bg-gray-50 rounded-lg p-8 text-center">
            <div
                className={`${image === null ? "bg-blue-600" : "bg-gray-300/45"} rounded-full p-1 w-24 h-24 mx-auto mb-6 flex items-center justify-center`}>
                {image !== null ? (
                    <Image src={image} alt={name} height={100} width={100} className="h-full w-full rounded-full"/>
                ) : (
                    <Users className="h-10 w-10 text-white"/>
                )}
            </div>
            <div className="text-xl font-semibold text-gray-900 mb-2">
                {name}
            </div>
            <p className="text-blue-600 font-medium mb-4">
                {role}
            </p>
            <p className="text-gray-600">
                {desc}
            </p>
        </div>
    );
});
