import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <div className="w-screen overflow-hidden">
          <AuthProvider>
            <Header />
            {children}
            <Footer />
          </AuthProvider>
        </div>

      </body>
    </html>
  );
}
