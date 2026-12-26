/* Hauptmenü: Himmel, Berge und Wasser rechnet die Grafikkarte, der Rest sind fertige Bilder (i/z_*.webp) */
const SEE_FRAG = `precision highp float;
uniform vec2 u_g; uniform float u_t, u_e, u_r, u_h, u_b; uniform vec2 u_c; uniform sampler2D u_n;
float ha(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
/* Rauschen aus einer kleinen Tabelle statt selbst gerechnet: ein Zugriff statt vier Formeln */
float no(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return texture2D(u_n,(i+f+.5)/256.).r; }
float fb(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*no(p); p=mat2(1.6,1.2,-1.2,1.6)*p; a*=.5; } return s; }
float gr(float x,float k){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*abs(no(vec2(x,k))*2.-1.); x=x*2.13+3.1; a*=.52; } return s; }
/* Himmel samt Finsternis und Bergen; p in Pixeln, y nach unten */
vec3 him(vec2 p){
  float y=clamp(p.y/u_h,0.,1.); vec2 q=(p-u_c)/u_r; float d=length(q);
  vec3 c=mix(vec3(.008,.010,.055),vec3(.070,.026,.165),smoothstep(0.,.55,y));
  c=mix(c,vec3(.270,.050,.170),smoothstep(.40,.84,y)*.95); c=mix(c,vec3(1.,.420,.130),pow(smoothstep(.66,1.02,y),2.)*.9);
  /* Tag vor der Finsternis */
  float tag=1.-smoothstep(0.,.93,u_e); c=mix(c,mix(vec3(.16,.07,.20),vec3(1.,.50,.20),y),tag*.62);
  /* Sterne */
  vec2 g=p/13.; vec2 id=floor(g); float s=ha(id+7.); if(s>.80){ vec2 o=fract(g)-.5-(vec2(ha(id+1.),ha(id+2.))-.5)*.7; float w=.55+.45*sin(u_t*(1.+3.*ha(id+3.))+s*90.); c+=vec3(1.,.93,.84)*w*smoothstep(.10*(s-.72)*3.2,0.,length(o))*(1.-smoothstep(.35,.8,y))*smoothstep(1.6,3.2,d)*u_e; }
  /* Sternschnuppe */
  float zt=u_t/11., zi=floor(zt), zf=fract(zt)*11.; vec2 za=vec2(ha(vec2(zi,1.))*.7*u_g.x,(.05+.16*ha(vec2(zi,2.)))*u_h), zr=normalize(vec2(1.,.42)); vec2 zp=p-za-zr*zf*430.; float zl=dot(zp,zr), zn=abs(dot(zp,vec2(-zr.y,zr.x))); c+=vec3(1.,.9,.7)*step(zf,.9)*smoothstep(1.5,0.,zn)*smoothstep(-90.,0.,zl)*step(zl,0.)*(1.-zf);
  /* Korona: feine Fasern, lange Strahlen quer zur Achse */
  vec2 n=q/max(d,.001); float ax=n.x*.90+n.y*.42; float f1=fb(n*2.3+vec2(u_t*.020,3.)), f2=fb(n*7.5+vec2(d*.35-u_t*.045,u_t*.012)), f3=no(n*26.+vec2(d*1.1,u_t*.05));
  float k=mix(3.4,.92,smoothstep(.15,.95,abs(ax)))*mix(1.45,.62,f1); float e=max(d-1.,0.);
  float ko=exp(-e*k)*(.35+1.15*f2)*(.82+.30*f3)+.55*exp(-e*7.); float an=smoothstep(.90,1.,u_e), at=.94+.06*sin(u_t*.7);
  vec3 kf=mix(vec3(1.,.30,.16),vec3(1.,.66,.30),smoothstep(.10,.50,ko)); kf=mix(kf,vec3(1.,.95,.82),smoothstep(.45,1.05,ko));
  float raus=step(1.,d); c+=kf*ko*1.05*an*at*raus; c+=vec3(1.,.42,.16)*.30*exp(-e*.62)*mix(.55,1.,an);
  /* Sonne, bevor der Mond sie verdeckt */
  vec2 mo=vec2(2.25,-.62)*(1.-u_e); float md=length(q-mo), so=smoothstep(1.025,.995,d);
  vec3 sf=mix(vec3(1.,.95,.80),vec3(1.,.60,.22),smoothstep(.1,1.,d)); c=mix(c,sf*1.25,so);
  c+=vec3(1.,.60,.26)*exp(-e*1.5)*.85*(1.-an)*raus;
  float mk=smoothstep(1.012,.996,md); float kr=d<1.1?fb(q*3.1+5.):0.; vec3 mf=vec3(.018,.008,.022)+vec3(.075,.030,.036)*pow(clamp(md,0.,1.),6.)+vec3(.030,.014,.022)*smoothstep(.45,.75,kr);
  c=mix(c,mf,mk*mix(smoothstep(1.02,.98,d),1.,.0+an));
  /* Lichtsaum, rosa Flammen und Diamantring */
  float sa=an*smoothstep(1.035,1.004,d)*smoothstep(.985,1.004,d); c+=vec3(1.,.88,.66)*sa*1.1;
  float pr=smoothstep(.60,.80,no(n*5.+9.))*exp(-e*19.)*raus*an; c+=vec3(1.,.22,.26)*pr*.9;
  vec2 dp=q-vec2(.72,-.70); float dl=length(dp), bl=exp(-pow((u_e-.965)*26.,2.)), dg=.42+.14*sin(u_t*1.3)+bl*2.6; dg*=smoothstep(.86,.95,u_e);
  c+=vec3(1.,.93,.78)*dg*(.050/(dl*dl+.030))*.55; c+=vec3(1.,.86,.62)*dg*(exp(-abs(dp.y)*34.)*exp(-abs(dp.x)*1.7)+exp(-abs(dp.x)*34.)*exp(-abs(dp.y)*2.3))*.55;
  /* Wolkenbänder, von hinten beleuchtet */
  float wo=fb(vec2(p.x/u_g.x*2.4+u_t*.011,y*11.)); float wm=smoothstep(.50,.78,wo)*smoothstep(.10,.34,y)*(1.-smoothstep(.78,.98,y)); vec3 wf=mix(vec3(.085,.030,.080),vec3(.95,.42,.20),smoothstep(3.6,.9,d)*(1.-smoothstep(.58,.80,wo))); wf=mix(wf,vec3(.012,.006,.016),smoothstep(1.03,.97,d)); c=mix(c,wf,wm*.62*mix(1.,.30+.70*an,so));
  /* drei Bergketten im Dunst */
  float x=p.x/u_g.x, hh=u_h*.235; vec3 du=mix(vec3(.50,.15,.22),vec3(.98,.47,.20),exp(-pow((p.x-u_c.x)/(u_g.x*.42),2.)));
  for(int i=0;i<3;i++){ float fi=float(i), hi=(.98-.27*fi)*hh*(.42+.95*gr(x*(1.5+fi*.9)+fi*4.7,fi*3.+1.)), yy=u_h-hi-p.y; float m=smoothstep(-.8,.8,-yy); vec3 bf=mix(vec3(.235,.062,.165),vec3(.045,.016,.055),fi*.5); float ne=smoothstep(hi,0.,u_h-p.y); float nb=fb(vec2(x*3.-u_t*.014*(1.+fi),fi*5.+p.y*.012)); bf=mix(bf,du,clamp(ne*1.05-.12,0.,1.)*(.30+.62*nb)*(1.-fi*.17)); bf+=vec3(1.,.55,.25)*smoothstep(2.6,0.,abs(yy))*.34*exp(-pow((p.x-u_c.x)/(u_g.x*.33),2.)); c=mix(c,bf,m); }
  return c;
}
void main(){
  vec2 p=vec2(gl_FragCoord.x,u_g.y*u_b-gl_FragCoord.y)/u_b; vec3 c;
  if(p.y<u_h) c=him(p); else {
    float t=p.y-u_h, z=26./(t+3.5), v=1./(1.+t*.022);
    float w1=fb(vec2(p.x*.030*z+u_t*.06,z*9.+u_t*.38)), w2=no(vec2(p.x*.11*z+4.,z*31.+u_t*1.1));
    vec2 o=vec2((w1-.47)*t*.62+(w2-.5)*t*.16,(w1-.47)*t*.55); vec2 s=vec2(p.x+o.x,u_h-t*1.02-abs(o.y)-1.);
    c=him(vec2(s.x,max(s.y,0.)))*mix(vec3(.86,.78,.92),vec3(.36,.27,.44),smoothstep(0.,210.,t));
    float sp=exp(-pow((p.x-u_c.x)/(u_r*(.55+t*.010)),2.)), gl=pow(no(vec2(p.x*.16*z+u_t*.22,z*52.-u_t*1.4)),5.); c+=vec3(1.,.70,.34)*gl*sp*(.6+1.1*smoothstep(.9,1.,u_e))*1.35*exp(-t*.0055);
    c+=vec3(1.,.55,.28)*.42*exp(-t*.55); c=mix(c,vec3(.014,.007,.030),smoothstep(70.,190.,t));
  }
  float ne=fb(vec2(p.x*.007+u_t*.024,p.y*.020-u_t*.006)); float nm=exp(-pow((p.y-u_h-3.)/34.,2.))*smoothstep(.28,.85,ne); c=mix(c,vec3(.86,.46,.36),nm*.40);
  c=c/(1.+max(c-.72,0.)*.55); c=pow(c,vec3(.93)); float vg=1.-.42*pow(length((p/u_g-.5)*vec2(1.15,.75)),2.); c*=vg; c+=(ha(p+fract(u_t))-.5)*.014;
  gl_FragColor=vec4(c,1.);
}
`;
