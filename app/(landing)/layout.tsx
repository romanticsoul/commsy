import { LandingHeader } from "@widgets/landing-header";

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <LandingHeader />
      <main>{children}</main>
    </>
  );
}
