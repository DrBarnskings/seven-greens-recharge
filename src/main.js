import { createElement, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import IMG from "../pouch.webp";
import "./style.css";

gsap.registerPlugin(ScrollTrigger);
const h=createElement,TEL="08033746034",naira=n=>"₦"+n.toLocaleString("en-NG");
const d=(c,...k)=>h("div",{className:c},...k),t=(tag,c,...k)=>h(tag,{className:c},...k);
const pouch=c=>h("img",{src:IMG,alt:"SEVEN GREENS reCharge Protein flour 1KG pouch",className:c+" drop-shadow-2xl",onLoad:()=>ScrollTrigger.refresh()});
const sec="min-h-screen px-5 md:px-12 py-20 flex items-center",wrap="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-10 items-center";
const benefits=["70% High Protein","Rich in Fiber","Boosts Energy & Strength","Provides Healthy Fat","Increases Appetite"];
const steps=[["Scoop","Measure your flour into a pot with a little cool water."],["Stir","Cook on low heat, stirring until smooth and thick."],["Enjoy","Top with milk, banana and strawberries."]];
const recipes=[["Protein Swallow / Porridge","🥣","For porridge, whisk flour with cool water, then stir on low heat until thick. For swallow, use less water and keep turning until firm."],["High-Protein Pancakes","🥞","Mix 1 cup flour, 1 egg and ¾ cup milk. Cook small rounds on an oiled pan, about 2 minutes a side, until cooked through."],["Daily Fitness Shake","🥤","Cook 2 tablespoons of flour into a thin porridge and cool it. Blend with a banana and a cup of milk. Don't use the flour raw."]];
const cards=[["Pre-Workout","⚡","A warm, light bowl with banana before you train."],["Breakfast Porridge","🥣","Start the day with milk and fruit."],["Post-Workout Recovery","💪","A fuller bowl or shake after training."]];
const Fruit=({c,e})=>h("span",{className:"ing absolute "+c,"aria-hidden":true},e);
function App(){
const [q,setQ]=useState(1),[r,setR]=useState(null);
useEffect(()=>{const m=gsap.matchMedia();
m.add({ok:"(prefers-reduced-motion: no-preference)",wide:"(min-width: 768px) and (min-height: 600px)"},c=>{const{ok,wide}=c.conditions;if(!ok)return;
 const st=(trigger,o)=>({trigger,start:"top 70%",end:"center 45%",scrub:1,...o});
 gsap.to("#hp",{y:90,rotate:4,scrollTrigger:{trigger:"#hero",start:"top top",end:"bottom top",scrub:1}});
 const tl=gsap.timeline({scrollTrigger:wide?{trigger:"#ben",start:"top top",end:"+=1600",pin:true,scrub:1}:st("#ben",{end:"bottom 80%"})});
 tl.fromTo("#bp",{x:wide?220:0,rotate:0},{x:0,rotate:-6}).from(".b",{opacity:0,x:60,stagger:.4}).from(".b path",{strokeDashoffset:80,stagger:.4},"<");
 gsap.from(".ing",{opacity:0,y:-120,scale:.4,rotate:-40,stagger:.3,scrollTrigger:st("#bowl")});
 gsap.utils.toArray(".step").forEach(e=>gsap.fromTo(e,{opacity:.45,x:0},{opacity:1,x:12,scrollTrigger:{trigger:e,start:"top 75%",end:"top 45%",toggleActions:"play reverse play reverse"}}));
 gsap.from(".bar",{scaleX:0,transformOrigin:"left",stagger:.2,scrollTrigger:st("#mx")});
 if(wide)gsap.to("#track",{x:()=>Math.min(0,document.getElementById("track").parentElement.clientWidth-document.getElementById("track").scrollWidth-48),ease:"none",scrollTrigger:{trigger:"#mx",start:"top top",end:"+=900",pin:true,scrub:1,invalidateOnRefresh:true}});
});document.fonts.ready.then(()=>ScrollTrigger.refresh());return()=>m.revert()},[]);
useEffect(()=>{const k=e=>e.key==="Escape"&&setR(null);addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[]);
const link=(x,id)=>h("a",{href:"#"+id,className:"hidden sm:block font-medium"},x);
return d("",
h("nav",{className:"sticky z-40 flex items-center justify-between gap-4 px-5 md:px-12 py-3 bg-[#F7F1E8] border-b border-black/10",style:{top:"env(safe-area-inset-top,0px)"}},t("a","font-extrabold text-xl text-[#1F5E34]","SEVEN GREENS"),d("flex items-center gap-6",link("Products","ben"),link("Our Story","mix"),link("Recipes","recipes"),h("a",{href:"#buy",className:"btn !py-2"},"Shop Now"))),
h("section",{id:"hero",className:sec+" relative overflow-hidden"},d(wrap,
 d("",t("h1","text-[#5E1618] text-5xl md:text-7xl","RECHARGE YOUR DAILY FUEL"),t("p","mt-5 mb-8 text-lg","High Protein Fitness Fuel — 100% Natural Flour"),h("a",{href:"#buy",className:"btn"},"SHOP NOW ₦15,000")),
 d("relative flex justify-center",...Array.from({length:26},(_,i)=>h("span",{key:i,className:"dot",style:{left:(i*37)%100+"%",top:(i*53)%100+"%",animationDelay:-i*.4+"s"}})),h("div",{id:"hp"},pouch("drift w-64 md:w-80"))))),
h("section",{id:"ben",className:sec+" bg-[#efe4d2]"},d(wrap,d("flex justify-center",h("div",{id:"bp"},pouch("w-48 md:w-auto md:max-h-[72vh]"))),
 d("",t("h2","text-[#5E1618] mb-6","What’s in every bowl"),...benefits.map((b,i)=>h("div",{key:b,className:"b flex items-center gap-3 my-3",style:{marginLeft:[0,28,44,28,0][i]}},h("svg",{viewBox:"0 0 56 24","aria-hidden":true},h("path",{d:`M0 ${i<2?22:i>2?2:12} Q24 12 56 12`,fill:"none",stroke:"#C99A45",strokeWidth:2,strokeDasharray:80})),t("span","bg-white rounded-full px-5 py-3 font-bold shadow",b)))))),
h("section",{id:"mix",className:sec},d(wrap,d("",t("h2","text-[#5E1618] mb-8","Just Mix, Cook & Recharge"),...steps.map(([a,b],i)=>h("button",{key:a,className:"step flex gap-4 text-left w-full py-4 border-b border-black/10",onClick:e=>e.currentTarget.focus()},t("span","shrink-0 w-10 h-10 rounded-full bg-[#1F5E34] text-white grid place-items-center font-bold",i+1),t("span","",t("b","block text-xl",`Step ${i+1}: ${a}`),b)))),
 h("div",{id:"bowl",className:"relative aspect-square w-full max-w-md mx-auto text-6xl"},
  t("div","absolute inset-[6%] rounded-full bg-[#5E1618] shadow-2xl"),t("div","absolute inset-[12%] rounded-full bg-[#fdf8ee]"),
  t("div","ing absolute inset-[18%] rounded-[45%] bg-[radial-gradient(circle_at_35%_35%,#e8bd74,#b9782f)]"),
  t("div","ing absolute inset-[30%] rounded-full border-[14px] border-white/85 border-l-transparent rotate-45"),
  ...["top-[24%] left-[26%]","top-[30%] right-[24%]"].map(c=>h(Fruit,{key:c,c,e:"🍌"})),...["bottom-[24%] left-[30%]","bottom-[28%] right-[26%]"].map(c=>h(Fruit,{key:c,c,e:"🍓"}))))),
h("section",{id:"mx",className:"md:min-h-screen grid md:grid-cols-[2fr_3fr] overflow-hidden"},
 d("bg-[#5E1618] text-[#F7F1E8] px-6 md:px-12 py-20 flex flex-col justify-center relative z-10",t("h2","mb-8","Energy & Recovery"),...[["70% Protein",70],["Rich Fiber",85],["Clean Carbs",65]].map(([a,w])=>h("div",{key:a,className:"mb-5"},t("b","block mb-2",a),d("h-3 rounded-full bg-white/15",h("div",{className:"bar h-full rounded-full bg-[#C99A45]",style:{width:w+"%"}}))))),
 d("overflow-x-auto md:overflow-hidden flex items-center py-12 pl-6",h("div",{id:"track",className:"flex gap-5 pr-6"},...cards.map(([a,e,b])=>h("article",{key:a,className:"w-64 md:w-80 shrink-0 bg-white rounded-3xl p-8 min-h-[18rem]"},t("div","text-6xl mb-10",e),t("h3","text-2xl font-extrabold mb-2",a),t("p","",b)))))),
h("section",{id:"recipes",className:sec},d("max-w-6xl mx-auto w-full",t("h2","text-[#5E1618] mb-10","How Nigeria Recharges"),d("grid md:grid-cols-3 gap-6",...recipes.map(x=>h("article",{key:x[0],className:"bg-white rounded-3xl p-7 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"},t("div","text-7xl mb-6",x[1]),t("h3","text-xl font-extrabold mb-5 min-h-[3.5rem]",x[0]),h("button",{className:"btn",onClick:()=>setR(x)},"View Recipe")))))),
h("section",{id:"buy",className:sec+" text-[#F7F1E8]",style:{background:"repeating-linear-gradient(45deg,#ffffff06 0 2px,transparent 2px 18px),radial-gradient(circle at 30% 50%,#5E1618,#141110 70%)"}},d(wrap,d("flex justify-center",pouch("w-64 md:w-80")),
 d("",t("h2","","FUEL YOUR BEST SELF"),t("p","mt-4 text-xl font-bold text-[#e5b963]","1KG • ₦15,000 ONLY"),
  d("flex items-center gap-4 my-8",...[["−",-1],null,["+",1]].map(x=>x?h("button",{key:x[0],"aria-label":x[1]>0?"Add one":"Remove one",className:"w-12 h-12 rounded-full border-2 border-[#C99A45] text-2xl",onClick:()=>setQ(v=>Math.max(1,Math.min(99,v+x[1])))},x[0]):h("output",{key:"q",className:"text-3xl font-extrabold w-10 text-center"},q))),
  h("p",{className:"text-4xl font-extrabold mb-6","aria-live":"polite"},"Total: "+naira(q*15000)),
  h("a",{className:"btn text-lg !bg-[#C99A45] !text-[#141110]",href:`sms:${TEL}?&body=${encodeURIComponent(`Hello Seven Greens, I want ${q} x reCharge Protein flour 1KG (${naira(q*15000)}).`)}`},"GET YOUR PACK NOW"),
  t("p","mt-5","Or call to order: ",h("a",{href:"tel:"+TEL,className:"font-bold underline"},TEL))))),
r&&h("div",{className:"fixed inset-0 z-50 bg-black/70 grid place-items-center p-5",onClick:()=>setR(null)},h("div",{role:"dialog","aria-modal":true,"aria-label":r[0],className:"bg-[#F7F1E8] rounded-3xl p-8 max-w-md",onClick:e=>e.stopPropagation()},t("h3","text-2xl font-extrabold mb-3",r[0]),t("p","mb-6",r[2]),h("button",{className:"btn",autoFocus:true,onClick:()=>setR(null)},"Close recipe"))))}
createRoot(document.getElementById("root")).render(h(App));
