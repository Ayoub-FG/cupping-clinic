import "dotenv/config";

import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { registerClinic } from "@/services/onboarding/register-clinic";

async function main() {
    const rl = createInterface({ input, output });

    try {
        console.log("\n🏥 Create clinic\n");

        const clinicName = await rl.question("Clinic name: ");
        const ownerFirstName = await rl.question("Owner first name: ");
        const ownerLastName = await rl.question("Owner last name: ");
        const ownerPhone = await rl.question("Owner phone: ");
        const email = await rl.question("Owner email: ");
        const password = await rl.question("Owner password: ");

        if (
            [
                clinicName,
                ownerFirstName,
                ownerLastName,
                ownerPhone,
                email,
                password,
            ].some((arg) => !arg.trim())
        ) {
            throw new Error(
                "Missing required arguments. See the script documentation.",
            );
        }

        console.log("\nCreating clinic...\n");

        const result = await registerClinic({
            clinicName: clinicName.trim(),
            ownerFirstName: ownerFirstName.trim(),
            ownerLastName: ownerLastName.trim(),
            ownerPhone: ownerPhone.trim(),
            email: email.trim(),
            password,
        });

        console.log("✅ Clinic created successfully!");
        console.log(result);
    } finally {
        rl.close();
    }
}

main().catch((err) => {
    console.error("\n❌ Failed to create clinic:");
    console.error(err);

    process.exit(1);
});
