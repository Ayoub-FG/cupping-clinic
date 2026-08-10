import servicesPagePicture from "@/public/demo/services-page-demo.png";
import createServicePicture from "@/public/demo/create-service-demo.png";
import dashboardPagePicture from "@/public/demo/dashboard-page-demo.png";
import patientsPagePicture from "@/public/demo/patients-page-demo.png";

export const steps = [
    {
        number: "01",
        title: "أضف بيانات عيادتك",
        description:
            "أنشئ خدماتك وأدخل معلومات عيادتك لتبدأ العمل بالطريقة التي تناسبك.",
        side: "left",
        image: servicesPagePicture,
        secondImage: createServicePicture,
    },
    {
        number: "02",
        title: "سجّل مرضاك وجلساتهم",
        description:
            "أضف المرضى وتابع جلساتهم واحتفظ بكل معلوماتهم منظمة في مكان واحد.",
        side: "right",
        image: patientsPagePicture,
    },
    {
        number: "03",
        title: "تابع كل شيء بسهولة",
        description:
            "راقب نشاط عيادتك، المدفوعات والإيرادات من لوحة تحكم واضحة وبسيطة.",
        side: "left",
        image: dashboardPagePicture,
    },
];

export type StepType = (typeof steps)[number];
