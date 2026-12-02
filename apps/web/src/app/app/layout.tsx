import { SiteHeader } from "@/components/ui";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (<><SiteHeader />{children}</>);
}
