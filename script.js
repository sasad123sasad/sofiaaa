const loader = document.getElementById("loader");
const intro = document.getElementById("intro");
const openBtn = document.getElementById("openBtn");
const message = document.getElementById("message");

let sceneStarted = false;

// LOADER

setTimeout(() => {

    if(loader){
        loader.style.display = "none";
    }

    if(intro){
        intro.style.display = "flex";
    }

}, 5000);

// BOTTONE

if(openBtn){

    openBtn.addEventListener("click", () => {

        sceneStarted = true;

        intro.style.display = "none";

        message.style.opacity = "1";

    });

}

// CANVAS

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resize(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize", resize);

// STELLE

const stars = [];

for(let i=0;i<120;i++){

    stars.push({

        x:Math.random()*window.innerWidth,

        y:Math.random()*window.innerHeight,

        size:Math.random()*2,

        phase:Math.random()*10

    });

}

// CUORICINI FLUTTUANTI

const floatHearts = [];

for(let i=0;i<25;i++){

    floatHearts.push({

        x:Math.random()*window.innerWidth,

        y:Math.random()*window.innerHeight,

        speed:0.3 + Math.random(),

        phase:Math.random()*6.28

    });

}

// STELLE CADENTI

const shootingStars = [];

// LUNA

function drawMoon(){

    const x = canvas.width - 120;
    const y = 100;

    ctx.save();

    ctx.shadowBlur = 30;
    ctx.shadowColor = "#fff2aa";

    ctx.fillStyle = "#ffe6a3";

    ctx.beginPath();
    ctx.arc(x,y,35,0,Math.PI*2);
    ctx.fill();

    ctx.fillStyle = "#090012";

    ctx.beginPath();
    ctx.arc(x+10,y-5,30,0,Math.PI*2);
    ctx.fill();

    ctx.restore();

}

// STELLE

function drawStars(time){

    stars.forEach(star=>{

        const alpha =

            0.5 +

            0.5 *

            Math.sin(
                time*0.001 +
                star.phase
            );

        ctx.fillStyle =
            `rgba(255,255,255,${Math.abs(alpha)})`;

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI*2
        );

        ctx.fill();

    });

}

// CUORICINI

function drawFloatingHearts(time){

    ctx.font = "18px Arial";

    floatHearts.forEach(h=>{

        h.y -= h.speed;

        if(h.y < -20){

            h.y = canvas.height + 20;
            h.x = Math.random()*canvas.width;

        }

        ctx.fillStyle =
            "rgba(255,120,190,0.7)";

        ctx.fillText(

            "❤",

            h.x +

            Math.sin(
                time*0.001 +
                h.phase
            ) * 15,

            h.y

        );

    });

}

// STELLE CADENTI

function drawShootingStars(){

    if(Math.random() < 0.004){

        shootingStars.push({

            x:canvas.width,

            y:Math.random()*250,

            vx:-12,

            vy:4,

            life:60

        });

    }

    for(let i=shootingStars.length-1;i>=0;i--){

        const s = shootingStars[i];

        s.x += s.vx;
        s.y += s.vy;

        s.life--;

        ctx.strokeStyle =
            "rgba(255,255,255,0.8)";

        ctx.lineWidth = 2;

        ctx.beginPath();

        ctx.moveTo(
            s.x,
            s.y
        );

        ctx.lineTo(
            s.x+40,
            s.y-15
        );

        ctx.stroke();

        if(s.life <= 0){

            shootingStars.splice(i,1);

        }

    }

}

// CUORE

function drawHeart(time){

    const mobile =
        canvas.width < 700;

    const scale =
        mobile ? 4 : 6;

    ctx.save();

    ctx.translate(
        canvas.width/2,
        canvas.height/2-80
    );

    ctx.beginPath();

    for(let t=0;t<Math.PI*2;t+=0.03){

        const x =
            16*Math.pow(Math.sin(t),3);

        const y =
            13*Math.cos(t)
            -5*Math.cos(2*t)
            -2*Math.cos(3*t)
            -Math.cos(4*t);

        const px = x * scale;
        const py = -y * scale;

        if(t===0){

            ctx.moveTo(px,py);

        }else{

            ctx.lineTo(px,py);

        }

    }

    const pulse =
        0.5 +
        0.5*Math.sin(time*0.003);

    ctx.shadowBlur =
        20 + pulse*10;

    ctx.shadowColor =
        "#ff60aa";

    ctx.fillStyle =
        "#ff5ca8";

    ctx.fill();

    ctx.restore();

}

// LOOP

function animate(time){

    ctx.fillStyle = "#090012";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    if(sceneStarted){

        drawStars(time);

        drawShootingStars();

        drawMoon();

        drawFloatingHearts(time);

        drawHeart(time);

    }

    requestAnimationFrame(
        animate
    );

}

requestAnimationFrame(
    animate
);