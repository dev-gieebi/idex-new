// Shaders du code validé (annexe), à l'identique.
export const VERTEX = `attribute vec4 a,b;attribute vec3 r;uniform float t,m,asp,px,k;uniform vec2 o,rot,mo;uniform float sc;varying float c,z;
void main(){float e=smoothstep(r.x*.35,.65+r.x*.35,m);vec3 p=mix(a.xyz,b.xyz,e);float s=sin(e*3.14159);vec3 d=vec3(sin(r.y*40.+t*.5),cos(r.z*40.+t*.4),sin(r.x*60.));p+=d*s*(.35+r.y*.7);float dust=step(.93,r.z);p+=d*dust*(.25+r.x*.9);p+=.012*vec3(sin(t*1.3+r.x*30.),cos(t*1.1+r.y*30.),0.);
p*=mix(k,1.,smoothstep(0.,1.,t*.7-r.x*.4));float A=rot.x+s*.8,B=rot.y;p.xz=mat2(cos(A),-sin(A),sin(A),cos(A))*p.xz;p.yz=mat2(cos(B),-sin(B),sin(B),cos(B))*p.yz;float w=1./(1.+p.z*.32);vec2 q=p.xy*sc*w;q.x/=asp;q+=o;vec2 v=q-mo;v.x*=asp;float l=length(v);q+=normalize(v+1e-5)*vec2(1./asp,1.)*.13*smoothstep(.34,0.,l);
gl_Position=vec4(q,0.,1.);gl_PointSize=px*w*(.65+r.y*.85);c=mix(a.w,b.w,e);z=(.55+.45*w)*(1.-dust*.5);}`;

export const FRAGMENT = `precision mediump float;varying float c,z;uniform float al;void main(){float d=length(gl_PointCoord-.5);float f=smoothstep(.5,.3,d);gl_FragColor=vec4(mix(vec3(.55,.773,.228),vec3(1.),c),1.)*f*z*al;}`;
