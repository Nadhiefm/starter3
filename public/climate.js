// Each third of the atlas is a 6 x 6 patch, sampled in world coordinates.
export function ground(ctx, atlas, kind, tx, ty, season) {
  if (!atlas?.naturalWidth || kind === 'water') return false;
  const row = kind === 'path' ? 1 : ['tower', 'stone'].includes(kind) ? 2 : 0;
  const w = atlas.naturalWidth / 18, h = atlas.naturalHeight / 18;
  ctx.drawImage(atlas, (season*6 + tx%6)*w, (row*6 + ty%6)*h, w, h,
    tx*16, ty*16, 16, 16);
  if (kind === 'tall') {
    ctx.fillStyle = '#18352e40';
    ctx.fillRect(tx*16,ty*16,16,16);
  }
  return true;
}

export function atmosphere(ctx, ms, weather, season) {
  const t = ms / 1000;
  const {width, height} = ctx.canvas;
  ctx.save();
  ctx.fillStyle = ['#ffdf6a0c','#33385c33','#14264266'][weather];
  ctx.fillRect(0,0,width,height);
  if (weather !== 2) {
    ctx.fillStyle = weather ? '#34446420' : '#ffeda01a';
    for (let i=0;i<Math.ceil(width/86)+2;i++) {
      const x = (i*86+t*4)%(width+100)-45;
      for (let y=0;y<height;y++) ctx.fillRect(x-y*.4,y,weather ? 48 : 14,1);
    }
  }
  const snow = season === 2;
  const rain = weather === 2;
  for (let i=0;i<(rain ? 105 : snow ? 55 : 18);i++) {
    const y = (i*37 + t*(rain ? 155 : (season ? 14 : 4) + i%11))%(height+8)-5;
    const x = (i*53 + 300 + t*7 + Math.sin(t*1.5+i)*5)%(width+8)-4;
    ctx.fillStyle = rain ? '#afdeffbb' : snow ? '#ffffffef' :
      season ? ['#f4a230','#ae481c','#ffcc51'][i%3] : '#fff6adcc';
    ctx.fillRect(Math.floor(x), Math.floor(y), season && !rain ? 2 : 1, rain ? 5 : 1);
    if (season && !rain) ctx.fillRect(Math.floor(x)+1, Math.floor(y)+1,1,1);
  }
  ctx.restore();
}
