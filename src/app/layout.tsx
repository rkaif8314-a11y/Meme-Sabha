import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Meme Sabha | Sound Battle',description:'Original fictional parody characters and desi sound battles.',manifest:'/manifest.webmanifest'};
export const viewport:Viewport={themeColor:'#10101c',width:'device-width',initialScale:1};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
