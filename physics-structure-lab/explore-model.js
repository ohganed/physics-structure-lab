// SI units; one-dimensional inertial frame, constant acceleration.
export function motionSample({x0=0,v0,a},t){
  if (![x0,v0,a,t].every(Number.isFinite)||t<0) throw new RangeError('Invalid motion parameters');
  return {t,x:x0+v0*t+a*t*t/2,v:v0+a*t,a};
}
export function motionSeries(parameters,duration,steps=120){
  if(!Number.isFinite(duration)||duration<=0||!Number.isInteger(steps)||steps<1||steps>10000) throw new RangeError('Invalid sampling interval');
  return Array.from({length:steps+1},(_,i)=>motionSample(parameters,duration*i/steps));
}
export function motionComparison(A,B){
  const changed=['x0','v0','a'].filter(k=>(A[k]??0)!==(B[k]??0));
  return {changed,kind:changed.length===1?'controlled':changed.length===0?'replicate':'confounded'};
}
