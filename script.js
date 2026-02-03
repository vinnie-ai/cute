const pattern=[
"0011110001111",
"0111111011111",
"1111111111111",
"1111111111111",
"1111111111111",
"0111111111110",
"0011111111100",
"0001111111000",
"0000111110000",
"0000011100000",
"0000001000000"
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