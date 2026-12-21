import { productArt } from "./productArt";
import { local } from "./locale";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { surface, wallpaper, blueprint, elevaArt } from "./graphics";
import graph from "./graph.glsl?raw";
import wave from "./wave.frag?raw";
import metal from "./metal.frag?raw";
import { smooth, type Frame } from "./timeline";

function asTexture(img: HTMLCanvasElement, flip = false) {
  const tex = new T.CanvasTexture(img);
  tex.flipY = flip;
  tex.anisotropy = 2;
  return tex;
}
export async function makeStage(el: HTMLCanvasElement, redraw: () => void) {
  const renderer = new T.WebGLRenderer({
    canvas: el,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  const rig = (await new GLTFLoader().loadAsync("/jp01.glb")).scene;
  await document.fonts.ready;
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera();
  scene.add(rig);
  const scale = innerWidth < 720 ? 1.6 : 2;
  const screen = surface(703, 1473, scale);
  wallpaper(screen, true);
  const face = asTexture(screen.canvas);
  const app = asTexture(elevaArt(scale));
  // A separate type layer lets the value grow smoothly as the camera pulls back.
  const amount = surface(600, 185, scale);
  amount.fillStyle = "#fff";
  amount.font = "430 38px Inter";
  amount.letterSpacing = "-1.2px";
  amount.fillText(local("Gastos do mês", "Monthly spending"), 6, 41);
  amount.font = "490 91px Inter";
  amount.letterSpacing = "-3px";
  amount.fillText("R$ 1.240,00", 2, 138);
  const projection = new T.ShaderMaterial({
    uniforms: {
      face: { value: face },
      infinite: { value: face },
      jim: { value: face },
      chapter: { value: 0 },
      valueLayer: { value: asTexture(amount.canvas) },
      app: { value: app },
      flip: { value: 0 },
      glint: { value: 0 },
      unlock: { value: 0 },
      showLabel: { value: 0 },
    },
    vertexShader:
      "varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 v; uniform sampler2D face; uniform sampler2D app;uniform float flip;uniform float glint;uniform float unlock;uniform float showLabel; uniform sampler2D valueLayer;
uniform sampler2D infinite;
 uniform sampler2D jim;
 uniform float chapter;
 float reveal(float progress){
   float edge=1.-v.y + 0.07*sin(4.5*v.x+progress*3.);
   return smoothstep(edge-.11,edge+.11,progress*1.4-.2);
 }
 ${graph}
 void main(){
 vec3 color=mix(texture2D(face,v,-.42).rgb,texture2D(app,v,-.60).rgb,flip);
 vec2 point=v*vec2(703.,1473.);
 color*=1.-.96*unlock*(1.-flip)*(1.-smoothstep(466.,548.,point.y));
 vec2 base=vec2(44.,mix(584.,537.,showLabel));
 float growth=mix(1.,91./45.,showLabel);
 vec2 letter=((point-base)*(91./45.)/growth+vec2(2.,138.));
 vec2 uv=letter/vec2(600.,185.);
 float glyph=texture2D(valueLayer,uv,-.55).a;
 if(showLabel>0.) {
   vec2 delta=showLabel*smoothstep(47.,56.,letter.y)*vec2(1.74/600.,1.55/185.);
   glyph=max(glyph,max(texture2D(valueLayer,uv+delta,-.55).a,texture2D(valueLayer,uv-delta,-.55).a));
   glyph=max(glyph,max(texture2D(valueLayer,uv+vec2(-delta.x,delta.y),-.55).a,texture2D(valueLayer,uv+vec2(delta.x,-delta.y),-.55).a));
 }
 glyph*=mix(showLabel,1.,smoothstep(49.,55.,letter.y));
 color=mix(color,vec3(1.,.99,.982),glyph*flip);
 float aa=max(.48,fwidth(point.x)*.51);
 if(flip>.001 && point.y>575. && point.y<915.)color=mix(color,chart(point,color,showLabel,aa),flip);
 if(chapter>0.){
   color=mix(color,texture2D(infinite,v).rgb,reveal(min(1.,chapter)));
   if(chapter>1.) color=mix(color,texture2D(jim,v).rgb,reveal(chapter-1.));
 }
 float edge=max(0.,1.-40.*min(v.x,1.-v.x));
 color+=vec3(.99,.92,.85)*(.028*edge+.028*exp(-abs(v.x+.5*v.y-glint)*8.));
 gl_FragColor=vec4(color,1.);}`,
  });
  const heat = { value: 0 };
  const finishes = new Map<string, T.Material>();
  rig.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    const name = o.material.name;
    if (name === "Panel") {
      o.material = projection;
      return;
    }
    if (!finishes.has(name)) {
      finishes.set(
        name,
        ["Satin", "Chrome", "Keys", "KeyRim"].includes(name)
          ? new T.ShaderMaterial({
              vertexShader:
                "varying vec3 N; varying vec3 pos;varying vec3 eye;void main(){N=normalMatrix*normal;pos=position;vec4 v=modelViewMatrix*vec4(position,1.);eye=v.xyz;gl_Position=projectionMatrix*v;}",
              uniforms: {
                keycap: {
                  value: name === "Keys" ? 1 : name === "KeyRim" ? 0.55 : 0,
                },
                polished: { value: name === "Chrome" ? 1 : 0 },
                body: { value: name === "Satin" ? 1 : 0 },
                heat,
              },
              fragmentShader: metal,
            })
          : new T.MeshBasicMaterial({
              color:
                (
                  {
                    Lens: 0x081727,
                    Coating: 0x264a70,
                    Pinlight: 0xa4d3ff,
                  } as Record<string, number>
                )[name] || 0x090807,
            }),
      );
    }
    o.material = finishes.get(name);
  });
  // A precision drafting pass. Its center, zoom and timing come from the same pose as the GLB.
  const uniforms = {
    sheet: { value: asTexture(blueprint(scale), true) },
    viewport: { value: new T.Vector2() },
    paperSize: { value: new T.Vector2() },
    top: { value: 0 },
    travel: { value: 0 },
    narrow: { value: 0 },
    alpha: { value: 0 },
    fade: { value: 0 },
    trace: { value: 0 },
  };
  const film = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      vertexShader:
        "varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: wave,
    }),
  );
  film.frustumCulled = false;
  film.renderOrder = 999;
  scene.add(film);
  let lastW = 0,
    lastH = 0;
  function poster(name: "InfinitePay" | "Jim") {
    const texture = asTexture(
      productArt(name, () => {
        texture.needsUpdate = true;
        redraw();
      }),
    );
    return texture;
  }
  return (f: Frame, chapter: number) => {
    if (f.t > 0.6 && projection.uniforms.infinite.value === face) {
      projection.uniforms.infinite.value = poster("InfinitePay");
      projection.uniforms.jim.value = poster("Jim");
    }
    projection.uniforms.chapter.value = chapter;
    const { w, h, t, mobile, move, zoom, k, y, x, yaw, pitch, roll } = f;
    if (w !== lastW || h !== lastH) {
      renderer.setPixelRatio(
        Math.min(
          Math.max(1.5, devicePixelRatio),
          2,
          Math.sqrt(3950000 / (w * h)),
        ),
      );
      renderer.setSize(w, h, false);
      lastW = w;
      lastH = h;
    }
    // Offset projection keeps the lens centered on the phone even at the right edge.
    const distance = 2.8 * k * 1510 * (1 - move) + h * 12 * move;
    cam.position.z = distance;
    cam.fov = (2 * Math.atan(h / (distance * 2)) * 180) / Math.PI;
    cam.near = distance * 0.62;
    cam.far = distance * 1.42;
    cam.setViewOffset(w, h, w / 2 - x, h / 2 - y, w, h);
    rig.scale.setScalar(k * 10000);
    rig.position.z = -51.85 * k;
    const turn = Math.sin(chapter * Math.PI);
    rig.rotation.set(pitch, yaw + 0.17 * turn, roll, "ZXY");
    rig.rotateX(Math.PI / 2);
    projection.uniforms.unlock.value = smooth(t, 0.18, 0.233);
    projection.uniforms.flip.value = smooth(t, 0.303, 0.315);
    projection.uniforms.glint.value = 1.68 - 2.25 * move + 1.8 * Math.abs(turn);
    projection.uniforms.showLabel.value = smooth(t, 0.616, 0.843);
    heat.value = 1 - zoom;
    film.visible = t > 0.23 && t < 0.705;
    if (film.visible) {
      uniforms.viewport.value.set(w, h);
      uniforms.top.value = y - 755 * k;
      uniforms.paperSize.value.set(1020 * k, 1800 * k);
      uniforms.narrow.value = mobile
        ? Math.min(0.53, (k * 630) / h)
        : Math.min(1, (k * 1020) / h);
      uniforms.alpha.value = smooth(t, 0.23, 0.301);
      uniforms.trace.value = smooth(t, 0.23, 0.38);
      uniforms.fade.value = smooth(t, 0.3, 0.365) * (1 - smooth(t, 0.639, 0.7));
      // Anchor the peak between header and amount in all aspect ratios.
      const peak = (y - (755 - 386) * k) / h;
      const early = smooth(t, 0.316, 0.5),
        late = smooth(t, 0.5, 0.703);
      uniforms.travel.value =
        t < 0.5
          ? 1.12 +
            (peak - 1.12) *
              (early * 0.51 +
                0.49 * Math.min(1, Math.max(0, (t - 0.316) / 0.184)))
          : peak +
            (-0.32 - peak) *
              (late * 0.51 + 0.49 * Math.min(1, (t - 0.5) / 0.203));
    }
    renderer.render(scene, cam);
  };
}
