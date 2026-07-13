"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { authClient } from "@/lib/auth/auth-client";
import { getQueryClient } from "@/lib/query-client";
import { AuthProvider } from "./auth/auth-provider";
import { Toaster } from "./ui/sonner";
import { TooltipProvider } from "./ui/tooltip";

export function Providers({ children }: { children: ReactNode }) {
    const router = useRouter();
    const queryClient = getQueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider
                localization={{
                    auth: {
                        account: "الحساب",
                        alreadyHaveAnAccount: "لديك حساب بالفعل؟",
                        alreadyVerifiedYourEmail:
                            "تم التحقق من بريدك الإلكتروني بالفعل؟",
                        confirmPassword: "تأكيد كلمة المرور",
                        confirmPasswordPlaceholder: "أعد إدخال كلمة المرور",
                        checkYourEmail:
                            "تحقق من بريدك الإلكتروني، لقد أرسلنا رابط التحقق.",
                        continueWith: "المتابعة باستخدام {{provider}}",
                        email: "البريد الإلكتروني",
                        emailPlaceholder: "example@email.com",
                        fieldRequired: "هذا الحقل مطلوب",
                        forgotPassword: "إعادة تعيين كلمة المرور",
                        forgotPasswordLink: "هل نسيت كلمة المرور؟",
                        hidePassword: "إخفاء كلمة المرور",
                        invalidEmail: "يرجى إدخال بريد إلكتروني صالح",
                        invalidResetPasswordToken:
                            "رابط إعادة تعيين كلمة المرور غير صالح",
                        name: "الاسم",
                        namePlaceholder: "أدخل اسمك",
                        needToCreateAnAccount: "ليس لديك حساب؟",
                        newPassword: "كلمة المرور الجديدة",
                        newPasswordPlaceholder: "أدخل كلمة المرور الجديدة",
                        openEmailProvider: "فتح {{provider}}",
                        or: "أو",
                        password: "كلمة المرور",
                        passwordPlaceholder: "أدخل كلمة المرور",
                        passwordResetEmailSent:
                            "تم إرسال رابط إعادة تعيين كلمة المرور",
                        passwordResetSuccess:
                            "تمت إعادة تعيين كلمة المرور بنجاح",
                        passwordsDoNotMatch: "كلمتا المرور غير متطابقتين",
                        rememberMe: "تذكرني",
                        tooLong: "يجب ألا يتجاوز {{max}} حرفًا",
                        tooShort: "يجب أن يحتوي على {{min}} أحرف على الأقل",
                        rememberYourPassword: "تذكرت كلمة المرور؟",
                        resend: "إعادة الإرسال",
                        resendIn: "إعادة الإرسال خلال {{seconds}} ثانية",
                        resetPassword: "إعادة تعيين كلمة المرور",
                        sendResetLink: "إرسال رابط إعادة التعيين",
                        showPassword: "إظهار كلمة المرور",
                        signIn: "تسجيل الدخول",
                        signOut: "تسجيل الخروج",
                        signUp: "إنشاء حساب",
                        verificationEmailSent:
                            "تم إرسال رسالة التحقق إلى بريدك الإلكتروني!",
                        verifyEmail: "التحقق من البريد الإلكتروني",
                    },

                    settings: {
                        account: "الحساب",
                        accountUnlinked: "تم إلغاء ربط الحساب",
                        active: "نشط",
                        activeSessions: "الجلسات النشطة",
                        avatar: "الصورة الشخصية",
                        currentSession: "الجلسة الحالية",
                        avatarChangedSuccess: "تم تغيير الصورة الشخصية بنجاح",
                        avatarDeletedSuccess: "تم حذف الصورة الشخصية بنجاح",
                        changeAvatar: "تغيير الصورة الشخصية",
                        deleteAvatar: "حذف الصورة الشخصية",
                        link: "ربط",
                        linkedAccounts: "الحسابات المرتبطة",
                        linkProvider: "ربط حساب {{provider}}",
                        cancel: "إلغاء",
                        copyToClipboard: "نسخ إلى الحافظة",
                        changeEmail: "تغيير البريد الإلكتروني",
                        changeEmailSuccess:
                            "تحقق من بريدك الإلكتروني لتأكيد التغيير",
                        changePassword: "تغيير كلمة المرور",
                        changePasswordSuccess: "تم تغيير كلمة المرور بنجاح",
                        currentPassword: "كلمة المرور الحالية",
                        currentPasswordPlaceholder: "أدخل كلمة المرور الحالية",
                        dangerZone: "منطقة الإجراءات الحساسة",
                        delete: "حذف",
                        optional: "اختياري",
                        profileUpdatedSuccess: "تم تحديث الملف الشخصي بنجاح",
                        revoke: "إلغاء",
                        revokeSession: "إنهاء الجلسة",
                        revokeSessionSuccess: "تم إنهاء الجلسة بنجاح",
                        saveChanges: "حفظ التغييرات",
                        setPassword: "تعيين كلمة مرور",
                        setPasswordDescription:
                            "ليس لديك كلمة مرور حتى الآن. اطلب رابط إعادة تعيين لتعيين كلمة مرور جديدة.",
                        security: "الأمان",
                        settings: "الإعدادات",
                        time: "الوقت",
                        unlinkProvider: "إلغاء ربط {{provider}}",
                        updateEmail: "تحديث البريد الإلكتروني",
                        updatePassword: "تحديث كلمة المرور",
                        uploadAvatar: "رفع صورة شخصية",
                        userProfile: "الملف الشخصي",
                    },
                }}

                authClient={authClient}
                redirectTo="/admin/settings/account"
                basePaths={{
                    settings: "/admin/settings",
                }}
                socialProviders={["google", "github"]}
                navigate={({ to, replace }) =>
                    replace ? router.replace(to) : router.push(to)
                }
                Link={Link}
            >
                {/* <TooltipProvider>{children}</TooltipProvider> */}
                {children}

                <Toaster />
            </AuthProvider>
        </QueryClientProvider>
    );
}
