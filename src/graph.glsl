// Expand the seven drafted columns into the ten months of the live preview.
// The eighth month stays orange throughout the camera move.
float tile(vec2 p,vec2 b,float r) {
  vec2 q=abs(p)-b+r;
  return length(max(q,0.))+min(max(q.x,q.y),0.)-r;
}
vec3 chart(vec2 p, vec3 bg, float reveal, float aa) {
  float t=smoothstep(.0,1.,reveal);
  float border=abs(tile(p-vec2(351.5,768.5),vec2(323.5,132.5),31.));
  vec3 result=mix(bg,vec3(.53,.49,.46),(1.-smoothstep(.0,aa+.66,border))*(1.-smoothstep(.0,.44,t)));
  float dx=mix(84.,60.,t);
  float index=floor((p.x-mix(-72.5,81.,t))/dx+.5);
  if(index<0.||index>9.)return result;
  int i=int(index);
  float width=mix(67.,52.,t);
  float sketch[10]=float[10](0.,0.,48.,73.,96.,118.,141.,163.,193.,0.);
  float month[10]=float[10](70.,99.,140.,181.,126.,166.,187.,239.,177.,120.);
  float bar=mix(sketch[i],month[i],t);
  if(i==0||i==1||i==9)bar=month[i]*smoothstep(i==0?.80:.54,1.,t);
  float baseline=mix(856.,836.,t);
  float x=mix(95.5+84.*(index-2.),81.+60.*index,t);
  float radius=min(min(11.,bar*.5),width*.46);
  float d=tile(p-vec2(x,baseline-bar*.5),vec2(width,bar)*.5,radius);
  float height=clamp((baseline-p.y)/max(1.,bar),0.,1.);
  vec3 lo=mix(vec3(.245,.204,.173),vec3(.15,.144,.14),t);
  vec3 hi=mix(vec3(.62,.558,.50),vec3(.405,.39,.38),t);
  vec3 color=i==7 ? mix(vec3(.72,.19,0.),vec3(1.,.45,.01),height) : mix(lo,hi,height);
  color+=vec3(.23,.21,.19)*(1.-smoothstep(.0,aa+.7,abs(d)))*height;
  return mix(result,color,(1.-smoothstep(-aa,aa,d))*smoothstep(0.,2.,bar));
}
