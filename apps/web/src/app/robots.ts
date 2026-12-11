export const dynamic='force-static';
import type {MetadataRoute} from 'next';
import {siteUrl,basePath} from '../lib/content';
export default function robots():MetadataRoute.Robots{return{rules:{userAgent:'*',disallow:'/'},sitemap:`${siteUrl}${basePath}/sitemap.xml`};}
