import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ locale }) => {
  const currentLocale = locale ?? "en"; // ✅ fallback 防止 undefined
  return {
    locale: currentLocale,
    messages: (await import(`@/messages/${currentLocale}.json`)).default,
  };
});
