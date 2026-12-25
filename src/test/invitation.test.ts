import { describe, it, expect } from 'vitest';
import { countdown,locked,TOKEN_HOURS,BLOCK_MINUTES } from '@/lib/invitation';
import type { Invitation } from '@/lib/invitation';
import { invitationHead } from '@/components/InvitationStates';
describe('invitation rules',()=>{
 it('blocks at five wrong attempts',()=>{expect(locked(4)).toBe(false);expect(locked(5)).toBe(true);});
 it('blocks for fifteen minutes',()=>expect(BLOCK_MINUTES).toBe(15));
 it('admin tokens last two hours',()=>expect(TOKEN_HOURS).toBe(2));
 it('counts down to the stored wedding date without negative values',()=>{expect(countdown('2026-09-27T17:00:00Z',Date.parse('2026-09-26T15:58:57Z'))).toEqual([1,1,1,3]);expect(countdown('2026-09-27T17:00:00Z',Date.parse('2026-09-28T17:00:00Z'))).toEqual([0,0,0,0]);});

 it.each([
  ['uz','Mohirjon & Ochixosa — Toʻy kuni','Mohirjon & Ochixosa — Taklif'],
  ['ru','Мохиржон & Очихоса — День свадьбы','Мохиржон & Очихоса — Приглашение'],
  ['en','Mohirjon & Ochixosa — Wedding Day','Mohirjon & Ochixosa — Invitation'],
 ])('builds %s share metadata from the current couple names',(language,title,description)=>{
  const invitation:Invitation={id:'test',slug:'test',template:'sacred-garden',created_at:'',updated_at:'',content:{languages:[],schedule:[],ui:{},texts:{groom:{uz:'Mohirjon',ru:'Мохиржон',en:'Mohirjon'},bride:{uz:'Ochixosa',ru:'Очихоса',en:'Ochixosa'},wedding_day:{uz:'Toʻy kuni',ru:'День свадьбы',en:'Wedding Day'},intro_text:{uz:'Taklif',ru:'Приглашение',en:'Invitation'},meta_title:{uz:'Eski ismlar',ru:'Старые имена',en:'Old names'},meta_description:{uz:'Eski tavsif',ru:'Старое описание',en:'Old description'}}},settings:{default_language:language,section_order:[],sections_enabled:{}},media:{}};
  expect(invitationHead(invitation).meta).toEqual(expect.arrayContaining([{title},{name:'description',content:description},{property:'og:title',content:title},{property:'og:description',content:description}]));
 });
});