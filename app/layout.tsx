import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Prathmik Shiksha Abhiyan | सुलभ शिक्षा, मजबूत भविष्य",description:"Prathmik Shiksha Abhiyan works with children and communities to make quality education more accessible.",applicationName:"Prathmik Shiksha Abhiyan",icons:{icon:"/ngo-logo.svg",shortcut:"/ngo-logo.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>;}
