// q is measured in tenths of a millimetre from the top centre of the chassis.
// Only the display turns to paper. The machined rim, switches and lens stay 3D.
varying vec2 st;
uniform sampler2D sheet;
uniform vec2 viewport;
uniform vec2 paperSize;
uniform float top;
uniform float travel;
uniform float narrow;
uniform float alpha;
uniform float fade;
uniform float trace;
float roundedBox(vec2 p,vec2 b,float radius) {
  vec2 u=abs(p)-b+radius;
  return length(max(u,0.))+min(max(u.x,u.y),0.)-radius;
}
void main(){
  vec2 p=vec2(st.x,1.-st.y);
  vec2 point=(p*viewport-vec2(viewport.x*.5,top));
  vec2 q=point*1800./paperSize.y;
  vec2 uv=point/paperSize+vec2(.5,145./1800.);
  float x=p.x;
  float phase=(travel-.49)*2.;
  float crest=.546+.023*sin(phase);
  float bend=1.-cos(6.95*(x-crest));
  float size=narrow;
  float path=travel+size*(.098*bend-.031*(x-crest)+.004*sin(11.*x+phase));
  float d=(p.y-path)/size;
  float u=abs(d);
  float above=1.-smoothstep(-.001,.002,d);
  vec2 center=q-vec2(0.,755.);
  float edge=roundedBox(center,vec2(344.,729.),103.);
  float chassis=roundedBox(center,vec2(370.,755.),129.);
  float lens=length(q-vec2(0.,62.5));
  float glass=(1.-smoothstep(8.5,10.3,edge))*smoothstep(18.,19.,lens);
  vec4 lines=texture2D(sheet,vec2(uv.x,1.-uv.y));
  float appear=smoothstep(-.09,.08,trace-(.08+q.y*.00036+abs(q.x)*.00061));
  float shade=length((p-.5)*vec2(1.18,1.));
  vec3 paper=mix(vec3(.951,.927,.901),vec3(.909,.882,.855),smoothstep(.08,.78,shade));
  float groove=smoothstep(-.2,1.1,edge)*(1.-smoothstep(8.,10.,edge));
  paper*=1.-groove*(.09+.07*cos(edge*.61));
  float coverage=glass+(1.-glass)*lines.a*appear;
  vec3 ink=mix(paper,lines.rgb,mix(1.,lines.a*appear,glass));
  // Draw the paper from the lens downwards. Reveal each line only once the
  // lock screen has cleared that part of the panel.
  float scan=length(vec2(q.x*.82,q.y-62.5))/1530.;
  float printMask=smoothstep(-.20,.025,alpha*1.29-.21-scan);
  float a=above*printMask*coverage;
  // Occlusion is strongest on either side of the device just behind the wave.
  float ambient=exp(-max(0.,chassis)*.007)*smoothstep(.2,7.,chassis);
  float shadeA=fade*ambient*(.13+.37*exp(-u*6.))*smoothstep(-.016,.055,d);
  ink=mix(ink,vec3(.20,.10,.052),shadeA/max(.00001,a+shadeA));
  a+=shadeA*(1.-a);
  if(u>.32||fade<=.0001){gl_FragColor=vec4(ink,a);return;}
  float px=max(.00030,.78/(viewport.y*size));
  float centerWeight=smoothstep(.01,.29,x)*(1.-smoothstep(.70,1.,x));
  float glow=(exp(-u*16.)*.68+exp(-u*62.)*.51)*(1.-.26*centerWeight*smoothstep(.016,.062,d));
  float streams=0., scattered=0.;
  if(u<.143){
    // A pair of fans meet around the core, diverging slowly at the edges.
    float spread=.044+.017*cos(6.283*x+phase)+.014*sin(14.*x+1.+phase);
    float fold=.013*sin(9.*x-.5+phase*.64);
    for(int i=0;i<24;i++){
      float f=(float(i)-11.5)/11.5;
      float h=f*(.42+.58*abs(f))*(spread+.012);
      h+=fold*sin(f*2.62+2.*x)+.006*sin(f*3.1+16.*x+phase)*f;
      h+=.0026*sin(f*13.+6.*x+phase)-.013*exp(-pow(abs(x-.478)*8.,2.));
      float r=abs(d-h);
      float power=(.81+.19*sin(13.*f+9.*x+phase))*(1.-.63*abs(f));
      float filament=1.-smoothstep(.00009,px+.00044,r);
      streams+=filament*power;
      scattered+=exp(-r*480.)*power;
    }
  }
  float twist=.013*sin(8.0*x-.60+phase)*(.26+.74*bend);
  float second=abs(d+twist);
  float spine=exp(-u*210.)+.46*exp(-second*390.);
  float core=1.-smoothstep(.00062,.00182+px*.43,u);
  core+=.65*(1.-smoothstep(.0001,.0013+px*.4,second));
  float hot=clamp(.62*spine+.23*scattered+.1*streams,0.,1.);
  float side=1.-centerWeight;
  float opacity=clamp(glow*(1.-.30*side)+spine*.88+streams*.83,0.,1.);
  vec3 fire=mix(vec3(1.,.30,.012),vec3(1.,.20,.0),smoothstep(.0,.038,d));
  // Warm white highlights above the crest, amber reflections below.
  float lights=clamp(.56*hot+streams*(1.15-.67*smoothstep(.001,.04,d))+.23*side,0.,1.);
  fire=mix(fire,vec3(1.,.77,.13),lights);
  float white=clamp(core+.32*spine+.41*streams*(1.-smoothstep(-.006,.008,d)),0.,1.);
  fire=mix(fire,vec3(1.,1.,.977),white);
  fire=mix(fire,vec3(1.,.965,.79),clamp((.76*side+.57*(1.-smoothstep(-.024,.0,d)))*streams*1.8,0.,1.));
  float beam=opacity*fade*(1.-smoothstep(.19,.32,u));
  float outA=beam+a*(1.-beam);
  gl_FragColor=vec4((fire*beam+ink*a*(1.-beam))/max(.00001,outA),outA);
}
