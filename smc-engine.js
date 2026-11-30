/* Smart Money Concepts engine for the Binance Futures Live Chart.
 * Indicator definitions are an independent JavaScript implementation informed by
 * the public smart-money-concepts project (MIT); this is not a Python runtime port.
 * Confirmed swing points use left/right bars and therefore appear after confirmation.
 */
(function(global){
'use strict';
function pivots(candles,left=5,right=5){
 const highs=[],lows=[];
 for(let i=left;i<candles.length-right;i++){
  let isHigh=true,isLow=true;
  for(let j=i-left;j<=i+right;j++){if(j===i)continue;if(candles[j].high>=candles[i].high)isHigh=false;if(candles[j].low<=candles[i].low)isLow=false}
  if(isHigh)highs.push({index:i,price:candles[i].high,time:candles[i].time});
  if(isLow)lows.push({index:i,price:candles[i].low,time:candles[i].time});
 }
 return{highs,lows};
}
function atr(c,n=14){let tr=[];for(let i=1;i<c.length;i++){const p=c[i-1],x=c[i];tr.push(Math.max(x.high-x.low,Math.abs(x.high-p.close),Math.abs(x.low-p.close)))}const a=tr.slice(-n);return a.length?a.reduce((s,v)=>s+v,0)/a.length:0}
function calculate(candles,options={}){
 const c=candles||[],left=options.swingLength||5,right=options.swingLength||5;
 if(c.length<Math.max(40,left+right+5))return{ready:false,reason:'Need more candles'};
 const {highs,lows}=pivots(c,left,right),last=c[c.length-1],prev=c[c.length-2],volatility=atr(c,14);
 const sh=highs.at(-1)||null,sl=lows.at(-1)||null;
 const priorHigh=highs.length>1?highs.at(-2):null,priorLow=lows.length>1?lows.at(-2):null;
 let bias='Neutral';
 if(highs.length>=2&&lows.length>=2){if(sh.price>priorHigh.price&&sl.price>priorLow.price)bias='Bullish';else if(sh.price<priorHigh.price&&sl.price<priorLow.price)bias='Bearish';}
 let event=null,broken=null;
 const latestHigh=sh&&sh.index<c.length-1?sh:null,latestLow=sl&&sl.index<c.length-1?sl:null;
 if(latestHigh&&prev.close<=latestHigh.price&&last.close>latestHigh.price){event=bias==='Bearish'?'Bullish CHoCH':'Bullish BOS';broken=latestHigh}
 else if(latestLow&&prev.close>=latestLow.price&&last.close<latestLow.price){event=bias==='Bullish'?'Bearish CHoCH':'Bearish BOS';broken=latestLow}
 if(event)bias=event.startsWith('Bullish')?'Bullish':'Bearish';
 const rangeHigh=sh?.price??null,rangeLow=sl?.price??null,mid=rangeHigh!==null&&rangeLow!==null?(rangeHigh+rangeLow)/2:null;
 const zone=mid===null?'—':last.close>mid?'Premium':last.close<mid?'Discount':'Equilibrium';
 const tolerance=Math.max(volatility*.12,last.close*.0005);
 const equalHighs=sh?highs.filter(x=>x.index<c.length-1&&Math.abs(x.price-sh.price)<=tolerance).slice(-5):[];
 const equalLows=sl?lows.filter(x=>x.index<c.length-1&&Math.abs(x.price-sl.price)<=tolerance).slice(-5):[];
 const liquidity=[];
 if(equalHighs.length>=2)liquidity.push({type:'BSL / Equal Highs',level:equalHighs.reduce((s,x)=>s+x.price,0)/equalHighs.length,count:equalHighs.length});
 if(equalLows.length>=2)liquidity.push({type:'SSL / Equal Lows',level:equalLows.reduce((s,x)=>s+x.price,0)/equalLows.length,count:equalLows.length});
 const gaps=[];
 for(let i=2;i<c.length;i++){
  const a=c[i-2],b=c[i-1],z=c[i];let g=null;
  if(z.low>a.high)g={type:'Bullish FVG',low:a.high,high:z.low,formedIndex:i,mitigated:false};
  else if(z.high<a.low)g={type:'Bearish FVG',low:z.high,high:a.low,formedIndex:i,mitigated:false};
  if(g){for(let j=i+1;j<c.length;j++){if(g.type==='Bullish FVG'&&c[j].low<=g.low){g.mitigated=true;g.mitigatedIndex=j;break}if(g.type==='Bearish FVG'&&c[j].high>=g.high){g.mitigated=true;g.mitigatedIndex=j;break}}gaps.push(g)}
 }
 const openGaps=gaps.filter(x=>!x.mitigated).slice(-5).reverse();
 let orderBlock=null;
 if(broken&&event){const bullish=event.startsWith('Bullish');for(let i=broken.index-1;i>=Math.max(0,broken.index-30);i--){const x=c[i];if((bullish&&x.close<x.open)||(!bullish&&x.close>x.open)){orderBlock={type:bullish?'Bullish Order Block':'Bearish Order Block',low:x.low,high:x.high,index:i,volume:x.volume||0};break}}}
 const swingHighs=highs.slice(-8).reverse(),swingLows=lows.slice(-8).reverse();
 return{ready:true,bias,event:event||'No new structure break',brokenLevel:broken?.price??null,swingHigh:sh?.price??null,swingLow:sl?.price??null,rangeHigh,rangeLow,equilibrium:mid,zone,liquidity,openGaps,latestFvg:openGaps[0]||null,orderBlock,swingHighs,swingLows,atr:volatility,confirmedAt:last.time};
}
global.SMC=Object.freeze({calculate,pivots,atr});
})(window);
