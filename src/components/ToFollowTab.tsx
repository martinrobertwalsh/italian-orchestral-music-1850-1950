import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const MarcoEnricoBossiPost=React.lazy(()=>import('./MarcoEnricoBossiPost').then(module=>({default:module.MarcoEnricoBossiPost})));
export const TO_FOLLOW_ARTICLES:CarouselCard[]=[{id:'marco-enrico-bossi',name:'Marco Enrico Bossi',dates:'1861–1925',image:import.meta.env.BASE_URL+'assets/aistudio/marco-enrico-bossi.webp',quote:'',notableWork:'Suite — I. Præludium (1904)',category:'to-follow',tags:[]}];
export function ToFollowTab(){const [selected,setSelected]=useState<string|null>(null);if(selected==='marco-enrico-bossi')return <MarcoEnricoBossiPost/>;return <section className="w-full min-w-0"><CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" cards={TO_FOLLOW_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}
