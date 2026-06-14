const container = document.getElementById("particles");

for(let i = 0; i < 50; i++){

const p = document.createElement("div");

p.style.position = "fixed";
p.style.width = "3px";
p.style.height = "3px";
p.style.background = "#a855f7";
p.style.borderRadius = "50%";

p.style.left = Math.random()*100 + "vw";
p.style.top = Math.random()*100 + "vh";

p.style.opacity = Math.random();

p.animate(
[
    { transform:"translateY(0px)" },
    { transform:"translateY(-50px)" }
],
{
    duration:4000 + Math.random()*4000,
    iterations:Infinity,
    direction:"alternate"
});

container.appendChild(p);


}
