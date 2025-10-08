import createNextIntlPlugin from "next-intl/plugin";

// 连接到你的 i18n 配置文件
const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default withNextIntl(nextConfig);
