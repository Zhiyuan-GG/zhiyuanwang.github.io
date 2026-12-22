/* Original line illustrations. These are thematic studies, not experimental measurements. */
const plates = (() => {
  const blue = 'var(--plot-blue)', sky = 'var(--plot-sky)', red = 'var(--plot-red)', fine = 'var(--plot-line)', bg='var(--plot-bg)';
  const range = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const pt = (x,y)=>x.toFixed(2)+','+y.toFixed(2);
  const line=(d,c=blue,w=1.45,op=1,da='',f='none')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" opacity="'+op+'" stroke-dasharray="'+(da||'none')+'" fill="'+f+'"/>';
  const circ=(x,y,r,c=blue,stroke='none',w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const box=(x,y,w,h,c=bg,s=blue,sw=1.4,r=4)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+sw+'"/>';
  const trace=(func,start=4,end=116,steps=64)=>'M'+range(steps+1,i=>{let x=start+i/steps*(end-start);return (i?'L':'')+pt(x,func(x))});
  const wave=(mean,sd,h,base=74,start=4,end=116)=>trace(x=>base-h*Math.exp(-.5*((x-mean)/sd)**2),start,end);
  function svg(d,view='0 0 120 90',cl='miniature'){
    return '<svg class="'+cl+'" viewBox="'+view+'" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false">'+d+'</svg>';
  }
  function hills(){
    let d=line('M5 75H115',fine,1.2);
    d+=line(wave(46,14,53)+'V74H4Z','none',0,.35,'',sky);
    d+=line(wave(72,16.5,43)+'V74H4Z','none',0,.45,'',sky);
    d+=range(12,i=>line(wave(40+i*2.6,13+i*.5,41+16*Math.cos(i/4-1)),blue,.78,.32));
    d+=line(wave(46,14,55),blue,1.65)+line(wave(72,16.5,42),blue,1.45,.95);
    d+=line('M57 11V75',red,1.6,1,'3.2 3.5')+circ(57,33.5,3.3,red,bg,1.2);
    return d;
  }
  function region(){
    const contour='M26 25C34 12 48 17 58 14C72 9 83 14 89 27C95 35 108 46 99 57C93 68 81 66 72 73C58 82 43 76 39 71C27 64 13 65 14 49Q14 39 26 25Z';
    let d=line(contour,'none',0,.32,'',sky)+line(contour,blue,1.8,1,'4 3');
    d+=line('M32 31Q49 14 72 23T94 48Q92 58 75 61T52 69Q35 64 26 54T32 31Z',sky,.95,.95);
    const points=[[33,39],[47,30],[62,36],[77,28],[53,51],[35,58],[75,54],[88,43],[63,64],[67,23],[24,49],[70,45],[49,62],[40,45],[56,22]];
    d+=points.map(([x,y],i)=>circ(x,y,[3,2.6,2.25,2.1][i%4],i%3===1?fine:blue)).join('');
    d+=[[11,28],[102,16],[100,72],[49,7],[23,72]].map(([x,y],i)=>circ(x,y,i%2?3:2.3,i===3?fine:red)).join('');
    return d;
  }
  function stability(){
    const s=(dx=0,h=0,from=6,to=114)=>trace(x=>68+h-46/(1+Math.exp((57+dx-x)/8))+2.3*Math.sin(.109*x),from,to);
    return line('M8 10V78H116',fine,1.2)+line(s(-7,-4,8,114)+'L114 26'+range(54,i=>{const x=114-2*i;return 'L'+pt(x,73-46/(1+Math.exp((64-x)/8))+2.3*Math.sin(.109*x))})+'Z','none',0,.37,'',sky)
       +line(s(-7,-4,8),fine,.95)+line(s(7,5,8),fine,.95)+line(s(0,0,8),blue,2)+line('M8 45H112',blue,1.2,.8,'3.5 4')+line('M57 10V78',red,1.5,1,'3 3')+circ(57,45,3.6,red,bg,1.2);
  }
  const regionPapers = {conu:region,sclec:stability,coin:hills};
  const motifs = {uncertainty:hills,conformal:region,stability:stability};
  function makePaper(id){
    let d='';
    if(id==='s2rc'){
      d+=range(9,i=>box(10+12*i,10,12,65,i%2?bg:'var(--bar)',fine,.32,0));
      d+=range(8,i=>line(wave(42+i*4.3,15.5,54-i*1.4,75,10,118),blue,.85,.35));
      d+=line(wave(42,15.5,54,75,10,118),blue,1.65)+line(wave(76,18,44,75,10,118),red,1.6);
      d+=line('M10 75H118',blue,1);
    } else if(id==='medical'||id==='balance'){
      const sheet=(x,y,c)=>box(x-10,y-11,20,22,bg,c,1.5,3)+line('M'+(x-5)+' '+(y-4)+'h10m-10 4h10m-10 4h6',c,1.2);
      const router=(x,y)=>'<g transform="translate('+x+' '+y+') rotate(45)">'+box(-10,-10,20,20,bg,blue,1.4,4)+'</g>'+circ(x,y,3,blue);
      const cross=(x,y)=>circ(x,y,11,bg,red,1.45)+line('M'+x+' '+(y-5)+'v10m-5-5h10',red,2.9);
      d=line('M10 45H48C62 45 60 20 74 20H107M50 45C62 45 60 70 74 70H107',blue,1.6);
      d+=sheet(13,45,blue)+router(48,45);
      if(id==='medical') d+=cross(102,20)+cross(102,70)+line('M59 45H100',fine,1.25,1,'2 3')+circ(102,45,5,sky,blue,1);
      else d+=sheet(96,17,blue)+sheet(102,21,blue)+sheet(108,25,blue)+circ(101,70,10,bg,red,1.5)+line('M96 70l4 4 7-9',red,2);
    } else if(id==='mird'||id==='sconu'){
      d+=line('M20 44C20 4 80 4 80 44S20 84 20 44Z',blue,1.6,1,'3 3')+line('M47 44C47 8 104 8 104 44S47 80 47 44Z',red,1.35);
      d+=line('M47 44Q47 29 63 20Q81 29 80 44Q80 60 63 68Q47 59 47 44','none',0,.4,'',sky);
      d+=range(21,i=>{const x=62+Math.cos(i*2.4)*Math.sqrt(i)*12,y=44+Math.sin(i*2.4)*Math.sqrt(i)*7;return circ(x,y,2.45,x>80||i===19?red:blue)});
      if(id==='sconu')d+=line('M64 9V79',blue,1.5,1,'3 4');
    } else if(id==='cls'){
      d+='<g transform="matrix(1,.27,-.4,.77,26,-11)">'+range(4,i=>{let y=36-i*8;return box(18,y,78,48,bg,blue,1,7)+line('M25 '+(y+11)+'h62M26 '+(y+23)+'h62M26 '+(y+35)+'h62',fine,.7,.75)})+line('M47 22C54 18 61 18 65 24S78 31 70 38S55 46 45 41S33 34 39 29Z',red,1.5,1,'',sky)+line('M43 17C53 11 64 12 70 19S87 32 74 43S53 51 41 46S25 32 36 24Z',blue,1.25,1,'3 3')+'</g>';
    } else if(id==='lec'){
      d+=line('M12 12V75H114M12 35H110M12 55H110M36 12V75M60 12V75M84 12V75',fine,.9,.65);
      d+=line('M12 72L98 16L12 16Z','none',0,.26,'',sky);
      d+=line('M12 72L98 16',blue,1.8)+line('M29 21L109 68',red,1.8);
      d+=range(14,i=>circ(22+i*6.1,52+15*Math.sin(i*2.12)+.016*i*i-1.45*i,2.5,blue));
    } else if(id==='wse'){
      d+=range(16,i=>{const h=30+Math.sin(i*.7)*18+Math.cos(i*1.85)*11;return box(8+i*6.8,69-h,4.5,h,i===3||i===9?red:i%2?fine:blue,'none',0,1.8)});
      d+=line('M6 74H117',fine,1.1)+range(5,i=>line('M'+(9+i*22)+' 80h14',blue,2.3));
    } else d+=(regionPapers[id]||hills)();
    return svg(d,'-4 -2 130 94','artwork');
  }
  return {topic:id=>svg(motifs[id]()),paper:makePaper};
})();
