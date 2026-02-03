const pattern=[
"001111000011110",
"0111111000111110",
"1111111111111111",
"111111111111111",
"11111111111111",
"01111111111110",
"00111111111100",
"00011111111000",
"00001111110000",
"00000111100000",
"00000011000000",
"00000001000000",
];

const heart=document.getElementById("heart");

let delay=0;

pattern.forEach(row=>{
[...row].forEach(c=>{
let span=document.createElement("span");
span.className="block";
span.innerHTML=c==="1"?"❤️":"";
span.style.animationDelay=delay+"s";
delay+=0.02;
heart.appendChild(span);
});
});

/* floating hearts */

setInterval(()=>{
let h=document.createElement("div");
h.className="float";
h.innerHTML="❤️";
h.style.left=Math.random()*100+"%";
document.body.appendChild(h);

setTimeout(()=>h.remove(),5000);
},500);
