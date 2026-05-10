import Footer from "@/components/footer";
import Header from "@/components/header";
import Providers from "@/components/providers";
import React from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <Providers>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
        </Providers>
    );
}
