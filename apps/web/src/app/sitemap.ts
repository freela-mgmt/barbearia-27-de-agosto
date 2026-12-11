export const dynamic='force-static';
import type {MetadataRoute} from 'next';
import {siteUrl,basePath} from '../lib/content';
export default function sitemap():MetadataRoute.Sitemap{return['/','/servicos/','/privacidade/'].map(path=>({url:`${siteUrl}${basePath}${path}`}));}
