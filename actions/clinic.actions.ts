"use server";

import { prisma } from "@/lib/prisma";

export async function createClinic() {
    const clinic = await prisma.clinic.create({
        data: {
            name: "مركز الشفاء",
        },
    });

    console.log("Clinic created!");

    const doctor = await prisma.doctor.create({
        data: {
            email: "something@gmail.com",
            firstName: "حمزة",
            lastName: "بن شاعة",
            phone: "0798989898",
            clinicId: clinic.id,
        },
    });
    console.log("Doctor created!");
    console.log(doctor);
}
