/* The overview has its own canvas, spanning the whole sequence. Both hosts
   pass the same packed events and the main plot's visible time interval. */
var SeqEyesMinimap = (function(){
  'use strict';

  function buildBands(canvas,blocks,total,dpr,style){
    var width=canvas.width,height=canvas.height,scale=width/total;
    var cache=document.createElement('canvas');
    cache.width=width;cache.height=height;
    var ctx=cache.getContext('2d');
    ctx.fillStyle=style.getPropertyValue('--trbg').trim();
    ctx.fillRect(0,0,width,height);

    // Count in backing pixels. Even a subpixel event can be the only RF
    // pulse in a long interval, so never stride through the block list.
    var rf=new Uint8Array(width),gx=new Uint8Array(width),gy=new Uint8Array(width);
    var gz=new Uint8Array(width),adc=new Uint8Array(width);
    function mark(row,start,end){
      if(!(end>start))return;
      var left=Math.max(0,Math.floor(start*scale));
      var right=Math.min(width,Math.ceil(end*scale));
      for(var x=left;x<right;x++)if(row[x]<3)row[x]++;
    }
    function gradient(row,g){
      if(!g||g.ty==='none'||!g.t.length)return;
      // Delayed trapezoids include a drawing anchor at the block start.
      var first=g.ty==='trap'&&g.t.length===5?1:0;
      mark(row,g.t[first],g.t[g.t.length-1]);
    }
    for(var i=0;i<blocks.length;i++){
      var b=blocks[i];
      if(b.rf)mark(rf,b.rf.s,b.rf.s+b.rf.d);
      gradient(gx,b.gx);gradient(gy,b.gy);gradient(gz,b.gz);
      if(b.adc){
        var start=b.adc.s+b.adc.d;
        mark(adc,start,start+b.adc.n*b.adc.dw);
      }
    }

    // Paint runs with identical density once. Snap both edges to the same
    // integer row at fractional OS scaling (e.g. 125% on Windows).
    function band(row,colour,top,bottom,weight,limit){
      ctx.fillStyle=style.getPropertyValue(colour).trim();
      var y=Math.round(top*dpr),h=Math.round(bottom*dpr)-y;
      for(var x=0,next;x<width;x=next){
        next=x+1;
        while(next<width&&row[next]===row[x])next++;
        if(!row[x])continue;
        ctx.globalAlpha=Math.min(limit,row[x]*weight)/255;
        ctx.fillRect(x,y,next-x,h);
      }
    }
    band(rf,'--rf',0,5,55,140);
    band(gx,'--gx',5,7,60,150);
    band(gy,'--gy',7,9,60,150);
    band(gz,'--gz',9,11,60,150);
    band(adc,'--adc',11,height/dpr,50,130);
    return {canvas:cache,dpr:dpr};
  }

  function durationText(seconds){
    if(seconds>=1)return seconds.toFixed(2)+'s';
    if(seconds>=0.001)return (seconds*1e3).toFixed(1)+'ms';
    return (seconds*1e6).toFixed(0)+'µs';
  }

  function draw(ctx,cache,blocks,total,timing,offset,span){
    var canvas=ctx.canvas,dpr=window.devicePixelRatio||1;
    var w=canvas.width/dpr,h=canvas.height/dpr;
    ctx.globalAlpha=1;
    ctx.clearRect(0,0,w,h);
    if(!(total>0)||!blocks.length||!w||!h)return null;
    var style=getComputedStyle(document.body);
    if(!cache||cache.canvas.width!==canvas.width||cache.canvas.height!==canvas.height||cache.dpr!==dpr){
      cache=buildBands(canvas,blocks,total,dpr,style);
    }
    ctx.drawImage(cache.canvas,0,0,w,h);
    var scale=w/total,fg=style.getPropertyValue('--fg').trim();
    var tr=timing&&timing.trTimeSec,count=timing&&timing.trCount;
    // A nominal TR can describe only part of a multi-rate sequence. Avoid
    // extrapolating a partial grid or piling many ticks onto the same pixel.
    var regular=tr>0&&count>1&&Math.abs(total-count*tr)<tr;
    if(regular&&tr*scale>=4){
      ctx.strokeStyle=fg;ctx.globalAlpha=0.10;ctx.lineWidth=0.4;ctx.beginPath();
      for(var i=1;i<count;i++){
        var x=i*tr*scale;
        ctx.moveTo(x,0);ctx.lineTo(x,h);
      }
      ctx.stroke();
    }

    var info='';
    if(tr>0)info+='TR='+durationText(tr)+(timing.hasExplicitTR?'':'~')+'  ';
    if(timing&&timing.teTimeSec>0)info+='TE='+durationText(timing.teTimeSec)+'  ';
    if(regular)info+=count+' TRs';
    if(info){
      ctx.globalAlpha=0.9;ctx.font='9px monospace';ctx.textAlign='left';
      ctx.fillStyle=fg;ctx.fillText(info,4,h-4);
    }

    var left=Math.max(0,offset*scale),right=Math.min(w,(offset+span)*scale);
    var size=right-left;
    if(size<2){
      // At high zoom the real span is narrower than a pixel. Keep its
      // marker centered on the same time, including at either endpoint.
      var center=(left+right)/2;
      ctx.globalAlpha=1;ctx.fillStyle=fg;
      ctx.fillRect(Math.max(0,Math.min(w-2,center-1)),0,2,h);
    }else{
      ctx.fillStyle=fg;ctx.globalAlpha=0.18;ctx.fillRect(left,0,size,h);
      ctx.globalAlpha=0.65;ctx.fillStyle=style.getPropertyValue('--adc').trim();
      if(left>0.5)ctx.fillRect(left,0,1,h);
      if(right<w-0.5)ctx.fillRect(right-1,0,1,h);
    }
    ctx.globalAlpha=1;
    return cache;
  }

  function offsetAt(canvas,clientX,total,span){
    var r=canvas.getBoundingClientRect();
    var fraction=Math.max(0,Math.min(1,(clientX-r.left)/Math.max(1,r.width)));
    return total*fraction-span/2;
  }

  return {draw:draw,offsetAt:offsetAt};
})();
