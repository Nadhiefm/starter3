import {atmosphere} from './climate.js';

// Static scenery is cached. Only clouds and the weather move each frame.
export function landscape(canvas) {
  const ctx = canvas.getContext('2d');
  const layer = document.createElement('canvas');
  const hills = layer.getContext('2d');
  let last = '';
  function paint(w,h,season,weather) {
    const horizon = Math.floor(h*.89);
    const ramp = [
      ['#93babb','#67999c','#4e8080','#296159','#487a51','#84ad56'],
      ['#c9ada6','#a78889','#925e54','#754137','#b75228','#ee9634'],
      ['#c0d4e3','#9ab7cb','#6188a7','#3d627f','#92acc0','#e3f6ff'],
    ][season];
    const box = (x,y,width,height,color) => {
      hills.fillStyle=color;
      hills.fillRect(Math.floor(x),Math.floor(y),width,height);
    };
    for(let i=0;i<3;i++) {
      for(let x=0;x<w;x++) {
        const shape = Math.sin(x*.037 + i*4) + .6*Math.sin(x*.091+i) + .14*Math.sin(x*.39);
        const y = horizon - (h*(.39-i*.14) + shape*h*.11);
        box(x,y,1,h,ramp[i]);
        if(i===0 && y<h*.43) box(x,y,1,Math.ceil((.43*h-y)*.45),'#ebf2e5');
      }
    }
    // The conifers at the edges frame the two fighters.
    for(let i=0;i<2;i++) for(let x=0;x<w;x+=i?7:4) {
      const size = Math.floor(6 + (Math.sin(38*x+2)*.5+.5)*9 +
        Math.pow(Math.abs(2*x/w-1),4)*h*.27);
      const y=horizon-5+i*7;
      for(let j=0;j<size;j++) {
        const r=Math.floor(j*.22 + (j%5)*.36);
        box(x-r,y-size+j,2*r+1,1,ramp[3+i]);
        if(i && j%5<3) box(x-r,y-size+j,r+1,1,ramp[5]);
      }
    }
    box(0,horizon+1,w,h,ramp[4]);
    for(let x=0;x<w;x+=2) box(x,horizon+2+Math.sin(x*.52)*2,3,5,ramp[5]);
  }
  return (ms,field) => {
    const h=84, w=Math.max(110,Math.round(h*canvas.clientWidth/Math.max(1,canvas.clientHeight)));
    const key=[w,field.season,field.weather].join('/');
    if (key!==last) {
      canvas.width=layer.width=w;
      canvas.height=layer.height=h;
      paint(w,h,field.season,field.weather);
      last=key;
    }
    ctx.clearRect(0,0,w,h);
    const time=field.motion ? ms : 0;
    ctx.fillStyle=field.weather===2 ? '#6e879b' : '#fff9d896';
    for(let i=0;i<5;i++){
      const x=Math.floor((i*89+time*.003)%(w+68))-68,y=10+(i*17)%23;
      ctx.fillRect(x,y,42,3);ctx.fillRect(x+9,y-4,24,4);ctx.fillRect(x+15,y-6,12,3);
    }
    ctx.drawImage(layer,0,0);
    atmosphere(ctx,time,field.weather,field.season);
  };
}
