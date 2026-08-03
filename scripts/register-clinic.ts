import "dotenv/config";

import { registerClinic } from "@/services/onboarding/register-clinic";

async function main() {
    const result = await registerClinic({
        clinicName: "عيادة الشفاء",

        ownerFirstName: "حمزة",
        ownerLastName: "بن شاعة",
        ownerPhone: "079684758",

        email: "ayoubfergeg@gmail.com",
        password: "123456789",
    });

    console.log("✅ Clinic created");
    console.log(result);
}

main()
    .catch((err) => {
        console.error(err);
        process.exit(1);
    })
    .finally(() => process.exit(0));
