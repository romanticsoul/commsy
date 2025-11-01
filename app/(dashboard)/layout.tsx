import { DashHeader } from "@widgets/dash-header";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <DashHeader />
      <main className="container">{children}</main>
    </>
  );
}
