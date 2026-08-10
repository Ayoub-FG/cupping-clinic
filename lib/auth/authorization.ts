import { redirect } from "next/navigation";
import { SubscriptionStatus } from "@prisma/client";
import { cache } from "react";
import { getCurrentUser } from "./user";

export const requireAuthorizedUser = cache(async () => {
    try {
        const user = await getCurrentUser();

        if (!user.isActive) {
            // TODO: Redirect to 'Account Disabled'
            redirect("/disabled-account");
        }

        if (!user.clinic) {
            // TODO: Redirect to 'Onboarding'
            redirect("/onboarding");
        }

        // Subscription
        const subscription = user.clinic.subscription;

        if (!subscription) {
            // TODO: Redirect to 'Subscribe/Billing'
            redirect("/billing");
        }

        const ACTIVE_STATUSES: SubscriptionStatus[] = [
            SubscriptionStatus.ACTIVE,
            SubscriptionStatus.TRIAL,
        ];

        if (!ACTIVE_STATUSES.includes(subscription.status)) {
            // TODO: Redirect to 'Subscribe/Billing'
            redirect("/billing");
        }

        const now = new Date();

        if (
            (subscription.status === SubscriptionStatus.ACTIVE ||
                subscription.status === SubscriptionStatus.TRIAL) &&
            subscription.endsAt &&
            subscription.endsAt <= now
        ) {
            // TODO: Redirect to 'Subscribe/Billing'
            redirect("/billing");
        }

        return user;
    } catch (error) {
        console.error(error);
        throw error;
    }
});
