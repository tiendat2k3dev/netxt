import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  description: "Đăng nhập vào ứng dụng",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
