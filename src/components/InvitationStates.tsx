import type { Invitation } from '@/lib/invitation';
import { Flower2 } from 'lucide-react';
export function invitationHead(invitation: Invitation | null | undefined) {
 const language = invitation?.settings.default_language || 'uz';
 const texts = invitation?.content.texts;
 const groom = texts?.['groom']?.[language]?.trim();
 const bride = texts?.['bride']?.[language]?.trim();
 const couple = [groom, bride].filter(Boolean).join(' & ');
 const occasion = texts?.['wedding_day']?.[language]?.trim();
 const intro = texts?.['intro_text']?.[language]?.trim().split('\n')[0];
 const title = couple ? [couple, occasion].filter(Boolean).join(' — ') : 'The Sacred Garden';
 const description = couple ? [couple, intro || occasion].filter(Boolean).join(' — ') : 'The Sacred Garden wedding invitation';
 const image = invitation?.media['hero_image'];
 return {meta:[{title},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},...(image?.startsWith('https://')?[{property:'og:image',content:image},{name:'twitter:image',content:image}]:[])]};
}
export function InvitationSkeleton(){return <div className="invitation-state"><Flower2 className="animate-pulse"/><div className="skeleton-line"/><div className="skeleton-envelope"/></div>;}
export function InvitationUnavailable(){return <div className="invitation-state"><Flower2/><h1>404</h1></div>;}