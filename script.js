const people = [
 {name:"Mira",age:24,tag:"#meals",sold:14,reply:"<5m reply",quote:"Effortless talk",price:"200",rupee:"₹14.37k",vibe:"Mellow",rating:"5.0",img:1,booked:true},
 {name:"Ava",age:26,tag:"#drinks",sold:10,reply:"<5m reply",quote:"Down to earth",price:"98",rupee:"₹7.04k",vibe:"Gentle",rating:"5.0",img:2},
 {name:"Nina",age:23,tag:"#meals",sold:5,reply:"~1h reply",quote:"Warm, humble",price:"150",rupee:"₹10.78k",vibe:"Playful",rating:"5.0",img:3},
 {name:"Zoe",age:25,tag:"#movies",sold:7,reply:"~15m reply",quote:"Great fun",price:"130",rupee:"₹9.34k",vibe:"Sweet",rating:"5.0",img:4},
 {name:"Lia",age:26,tag:"#meals",sold:5,reply:"~15m reply",quote:"Good company",price:"150",rupee:"₹10.78k",vibe:"Warm",rating:"5.0",img:5},
 {name:"Eden",age:29,tag:"#drinks",sold:5,reply:"<5m reply",quote:"Easy-going energy",price:"200",rupee:"₹14.37k",vibe:"Playful",rating:"5.0",img:6},
 {name:"Kai",age:23,tag:"#games",sold:8,reply:"<5m reply",quote:"Always up for fun",price:"120",rupee:"₹8.62k",vibe:"Casual",rating:"4.9",img:7},
 {name:"Leo",age:26,tag:"#sports",sold:12,reply:"~1h reply",quote:"Friendly and relaxed",price:"60",rupee:"₹4.31k",vibe:"Smooth",rating:"5.0",img:8},
 {name:"Noah",age:23,tag:"#meals",sold:4,reply:"<5m reply",quote:"A good listener",price:"120",rupee:"₹8.62k",vibe:"Firm",rating:"5.0",img:9},
 {name:"Sam",age:34,tag:"#movies",sold:9,reply:"~15m reply",quote:"Positive vibes",price:"40",rupee:"₹2.87k",vibe:"Casual",rating:"4.9",img:10},
 {name:"Yuki",age:26,tag:"#gathering",sold:27,reply:"<5m reply",quote:"Bubbly, sincere",price:"120",rupee:"₹8.62k",vibe:"Sweet",rating:"5.0",img:11},
 {name:"Rin",age:25,tag:"#meals",sold:20,reply:"~1h reply",quote:"Lovely conversation",price:"150",rupee:"₹10.78k",vibe:"Mellow",rating:"5.0",img:12}
];
const groups = {
 "booked7":[0,1,2,4,5,3],
 "new-members":[6,7,8,9,10,11],
 "top-picks-list":[0,2,1,3,4,5],
 "booked30-list":[5,4,10,3,11,0],
 "booked3m-list":[3,10,5,2,11,1]
};
function card(p,i){
 return `<article class="profile-card">
  <div class="photo-wrap"><img src="assets/profile-${p.img}.svg" alt="Illustrated profile portrait of ${p.name}" loading="lazy">
   ${i%3===0?'<span class="photo-badge red">Just booked</span>':'<span class="photo-badge">★ Top Pick</span>'}
   <span class="photo-count">${i%2===0?'1/5':'1/2'}</span><span class="vibe">${p.vibe}</span>
  </div>
  <div class="card-info"><div class="profile-name"><img class="mini-avatar" src="assets/profile-${p.img}.svg" alt=""><span>${p.name}<span class="age">, ${p.age}</span></span><span class="rating">★ ${p.rating}</span></div>
   <div class="tags"><span class="tag">${p.tag}</span><span class="reply">↯ ${p.reply}</span></div>
   <div class="status">${p.sold} sold · Available for new experiences</div><div class="quote">“${p.quote}”</div>
   <div class="price">🌐 ${p.price}<small>.00/hr</small></div><div class="converted">≈ ${p.rupee} INR</div>
  </div></article>`;
}
Object.entries(groups).forEach(([id,indices])=>{
 const el=document.getElementById(id);
 if(el) el.innerHTML=indices.map((n,i)=>card(people[n],i)).join("");
});
document.getElementById("year").textContent=new Date().getFullYear();
const menu=document.querySelector(".menu-toggle"), nav=document.querySelector(".main-nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".category-tab,.listen-tab").forEach(btn=>{
 btn.addEventListener("click",()=>{
  document.querySelectorAll(".category-tab,.listen-tab").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-selected","false");});
  btn.classList.add("active");btn.setAttribute("aria-selected","true");
  const category=btn.dataset.category;
  const title=document.querySelector("#booked7-title");
  title.textContent=category==="Meet up"?"Booked in the last 7 days":`${category} experiences`;
  document.querySelector("#booked7").scrollIntoView({behavior:"smooth",block:"nearest"});
 });
});
