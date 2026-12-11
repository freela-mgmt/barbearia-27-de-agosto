import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import {getContent,siteUrl,basePath} from '../lib/content';
import './globals.css';
const c=getContent();
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:c.meta.title,description:c.meta.description,icons:{icon:`${basePath}/media/logo.png`},robots:{index:false,follow:false},alternates:{canonical:`${siteUrl}${basePath}/`},openGraph:{title:c.meta.title,description:c.meta.description,locale:'pt_PT',type:'website',images:[`${basePath}/media/beard.webp`]}};
export default function Layout({children}:{children:ReactNode}){return <html lang="pt-PT"><body>{children}</body></html>;}
