import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={
  metadataBase:new URL("https://mydash-projects.elhakamy.chatgpt.site"),
  title:"MyDash | Organisational Project Management",
  description:"One system for project execution, portfolio visibility, teams, tasks, blockers, and organisational documents.",
  openGraph:{title:"MyDash",description:"One view. Every project.",images:["/og.png"]},
  twitter:{card:"summary_large_image",title:"MyDash",description:"One view. Every project.",images:["/og.png"]}
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
