import Image from "next/image";
import { MapPin } from "lucide-react";

function Foothills() {
  return (
    <svg className="foothills" viewBox="0 0 800 310" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="lake" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".2" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".04" />
        </linearGradient>
        <path id="pine" d="M0 0l-6 18h3l-7 14h5l-9 16H-1v6h2v-6h13L5 32h5L3 18h3Z" />
      </defs>
      <g fill="currentColor">
        <path opacity=".10" d="M0 186 89 157 136 161 212 119 236 127 288 96 341 124 400 92 433 103 505 77 592 123 639 95 665 103 724 53 753 69 800 47V238H0Z" />
        <path opacity=".15" d="M0 220 87 179 134 191 182 175 248 151 279 163 369 117 557 182 662 121 692 133 776 96 800 111V238H0Z" />
        <path opacity=".18" d="M0 234Q98 218 151 198T271 199L571 211Q668 158 710 166T800 138V238H0Z" />
        <path d="M0 235H800V310H0Z" fill="url(#lake)" />
        <path opacity=".38" d="M0 233Q149 191 218 222L290 232 110 241 0 249ZM514 235Q587 223 636 209T800 194V263Q694 243 514 235Z" />
        <g opacity=".42">
          {[[75,211,.46],[109,209,.66],[121,208,.8],[136,208,.54],[190,214,.65],
            [631,211,.65],[648,208,.91],[660,206,.6],[680,205,.72],[705,201,1.3],
            [723,199,1],[736,197,1.6],[755,197,1.25],[774,195,1.85],[795,196,1.4]
          ].map(([x,y,scale]) => (
            <use key={x} href="#pine" transform={`translate(${x} ${y - 54 * scale}) scale(${scale})`} />
          ))}
        </g>
      </g>
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        <path opacity=".38" strokeWidth="2" d="M135 248h94m-31 8h60m-158 15h67m399-26h72m-112 9h56m28 13h84m-50 10h75m-472-5h59m-26 8h47" />
        <path strokeWidth="2.6" opacity=".7" d="M146 94q9-1 14 6 3-8 12-10m-55 23q6-2 11 3 1-6 8-7m531-38q7-2 13 3 2-8 11-9" />
      </g>
    </svg>
  );
}

export default function Portrait() {
  return (
    <div className="portrait">
      <Foothills />
      <Image src="/avatar.jpg" alt="Divyansh Ahuja" width={340} height={340}
        sizes="(max-width: 700px) 142px, 340px" preload />
      <svg className="sketch" viewBox="0 0 400 400" aria-hidden="true">
        <path d="M320 50q21 0 21-25 0 25 21 25-21 0-21 25 0-25-21-25Z M359 87q12 0 12-15 0 15 12 15-12 0-12 15 0-15-12-15Z"/>
        <path d="M40 290l-28 10m44 6-22 23m42-10-9 29" />
      </svg>
      <span className="location"><MapPin size={16} />Chandigarh, India</span>
    </div>
  );
}
