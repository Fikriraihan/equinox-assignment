import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { cookies } from "next/headers";
import TopNavbar from "@/components/top-navbar";
import { NextIntlClientProvider } from "next-intl";
import QueryProvider from "./query-provider";
import { Toaster } from "@/components/ui/sonner";

export async function Providers({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  return (
    <QueryProvider>
      <NextIntlClientProvider>
        <SidebarProvider defaultOpen={defaultOpen}>
          <AppSidebar />
          <main className="flex-1">
            <TopNavbar />
            <div className="p-4">{children}</div>
          </main>
          <Toaster />
        </SidebarProvider>
      </NextIntlClientProvider>
    </QueryProvider>
  );
}
