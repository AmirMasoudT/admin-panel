import "../globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-slate-200 w-screen h-screen flex justify-center items-center">
      {children}
    </div>
  );
}
