import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"MyDash | Organisational Project Management",description:"One system for project execution, portfolio visibility, teams, tasks, blockers, and organisational documents."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
