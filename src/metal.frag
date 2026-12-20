varying vec3 N;
varying vec3 pos;
varying vec3 eye;
uniform float polished;
uniform float body;
uniform float heat;
uniform float keycap;
float boxLight(float x,float w,float soft){return 1.-smoothstep(w,w+soft,abs(x));}
void main(){
  vec3 n=normalize(N);
  vec3 r=reflect(normalize(eye),n);
  float v=-pos.z;
  float axial=r.x*.58+r.y*.44+r.z*.69;
  float a=atan(r.y,r.x);
  // Large studio cards and thin reflected strips, softened by the satin finish.
  float strip=axial+.065*sin(v*39.+pos.x*14.)+v*1.38;
  float base=.23+.12*cos(7.*strip)+.08*sin(a*3.);
  base+=.48*boxLight(strip-.005,.18,.16);
  base+=.63*boxLight(strip-.71,.11,.13);
  base+=.47*boxLight(strip+.64,.075,.19);
  float chrome=.24+.07*sin(8.*a)+.12*cos(10.*strip);
  chrome+=.9*boxLight(strip-.72,.082,.04)+.76*boxLight(strip-.11,.106,.064);
  chrome+=.99*boxLight(strip+.4,.032,.105)+.62*boxLight(strip+.8,.057,.046);
  float value=mix(base,chrome,polished);
  float satin=.705+.11*sin(v*33.+.24)+.06*cos(45.*v)+.09*cos(v*88.+1.25);
  satin+=.18*boxLight(v+.049,.009,.012)+.11*boxLight(v-.041,.009,.018);
  satin-=.14*boxLight(v+.006,.01,.029);
  float side=smoothstep(.31,.63,abs(n.x))*body;
  value=mix(value,satin,side*.85);
  value=mix(value,.73+.13*n.z+.07*cos(v*375.),keycap*smoothstep(.51,.8,n.x));
  // Rounded edge profile, in the glTF coordinate system (Y normal to the glass).
  vec2 q=abs(pos.xz)*10000.-vec2(241.,626.);
  float rim=129.-(length(max(q,0.))+min(max(q.x,q.y),0.));
  float flute=.66+.21*cos(54.*v)+.13*sin(77.*pos.x);
  flute+=.28*boxLight(rim-6.5,2.,2.)+.17*boxLight(rim-12.,1.1,1.);
  flute-=.24*boxLight(v+.019,.005,.009);
  value=mix(value,flute,.64*smoothstep(.30,.83,n.z)*smoothstep(210.,320.,max(abs(pos.x),abs(v))*10000.));
  if(keycap>0.) {
    float keyLight=.59+.135*cos(v*303.)+.058*cos(n.y*4.);
    float lip=smoothstep(.18,.9,n.z);
    value=mix(value,keyLight-.19*(1.-lip)+.12*lip,.68);
    value*=1.-.62*smoothstep(.0041,.0055,abs(v));
  }
  float seam=1.-smoothstep(.00031,.00055,abs(abs(v)-.0615));
  value*=1.-seam*body*.54;
  float grain=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.545)-.5;
  value=clamp(value+grain*(.012+.042*side),.02,1.);
  vec3 metal=mix(vec3(.046,.033,.03),vec3(1.,.929,.869),value);
  metal+=vec3(.28,.32,.37)*smoothstep(.82,1.,value);
  metal+=heat*vec3(.19,.095,.045)*max(0.,-n.y);
  if(body>.5 && abs(pos.x)<.024 && abs(v)>.075)
    metal*=.48+.3*smoothstep(-.015,.028,pos.x);
  gl_FragColor=vec4(metal,1.);
}
