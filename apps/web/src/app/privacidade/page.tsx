import {getContent,basePath} from '../../lib/content';
import {GhostLink} from '@barber/design-system';
export default function Privacy(){const c=getContent();return <main className="mx-auto max-w-3xl px-6 py-20"><h1 className="font-display text-4xl font-bold">{c.ui.policyHeading}</h1><p className="my-8 text-lg leading-relaxed text-mutedink">{c.ui.policyBody}</p><GhostLink href={`${basePath}/`}>{c.ui.back}</GhostLink></main>;}
