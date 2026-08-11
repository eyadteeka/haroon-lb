import type { SVGProps } from 'react'

type IllustrationProps = SVGProps<SVGSVGElement>

export function BrandMark(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" {...props}>
      <rect width="100" height="100" rx="22" fill="#14505C" />
      <path
        fill="#F2EFE9"
        fillRule="evenodd"
        d="M38,26 L74,26 L74,62 A12,12 0 0 1 62,74 L38,74 A12,12 0 0 1 26,62 L26,38 A12,12 0 0 1 38,26 Z M43,38 L62,38 L62,57 A5,5 0 0 1 57,62 L43,62 A5,5 0 0 1 38,57 L38,43 A5,5 0 0 1 43,38 Z M46,62 L54,62 L54,74 L46,74 Z"
      />
    </svg>
  )
}

export function WhatsAppIcon(props: IllustrationProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" focusable="false" {...props}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.5 14.2c-.2.6-1.2 1.2-1.7 1.2-.4 0-1 .1-3.2-.8-2.7-1.1-4.4-3.9-4.5-4.1-.1-.2-1-1.4-1-2.7s.6-1.9.9-2.2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.5c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1.9 1.9 1.2 2.2 1.3.2.1.4.1.6-.1l.8-1c.2-.2.3-.2.6-.1l1.9.9c.3.2.5.2.6.4v.9Z" />
    </svg>
  )
}

export function HeroBathroomElevation({ className, ...props }: IllustrationProps) {
  return (
    <svg className={className} viewBox="0 0 660 420" role="img" aria-label="رسم هندسي لواجهة حمام: دش، مرحاض معلّق، حوض ومرآة" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth=".55" opacity=".3">
          <path d="M100 60V340M140 60V340M180 60V340M220 60V340M260 60V340M300 60V340M340 60V340M380 60V340M420 60V340M460 60V340M500 60V340M540 60V340M580 60V340" />
          <path d="M60 100H620M60 140H620M60 180H620M60 220H620M60 260H620M60 300H620" />
        </g>
        <rect x="60" y="60" width="560" height="280" strokeWidth="1.6" />
        <path d="M60 340H620" strokeWidth="1.6" />
        <g strokeWidth=".6" opacity=".55">
          <path d="M64 358l14-14M84 358l14-14M104 358l14-14M124 358l14-14M144 358l14-14M164 358l14-14M184 358l14-14M204 358l14-14M224 358l14-14M244 358l14-14M264 358l14-14M284 358l14-14M304 358l14-14M324 358l14-14M344 358l14-14M364 358l14-14M384 358l14-14M404 358l14-14M424 358l14-14M444 358l14-14M464 358l14-14M484 358l14-14M504 358l14-14M524 358l14-14M544 358l14-14M564 358l14-14M584 358l14-14M604 358l14-14" />
          <path d="M60 358H620" />
        </g>
        <path d="M150 60v26" strokeWidth="1.3" />
        <path d="M128 86h44a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-44a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z" strokeWidth="1.3" />
        <g strokeWidth=".7" strokeDasharray="3 7" opacity=".8"><path d="M133 110v40M143 110v52M153 110v46M163 110v56M172 110v38" /></g>
        <path d="M236 120v220M236 120h8" strokeWidth="1.3" />
        <rect x="150" y="326" width="34" height="14" rx="2" strokeWidth="1" />
        <path d="M157 326v14M164 326v14M171 326v14M178 326v14" strokeWidth=".6" opacity=".6" />
        <path d="M282 246h72a10 10 0 0 1 10 10v18a12 12 0 0 1-12 12h-68a10 10 0 0 1-10-10v-20a10 10 0 0 1 8-10Z" strokeWidth="1.4" />
        <rect x="286" y="186" width="72" height="46" rx="3" strokeWidth=".9" strokeDasharray="5 4" opacity=".75" />
        <path d="M300 232v14M344 232v14" strokeWidth=".7" opacity=".6" />
        <rect x="446" y="96" width="130" height="98" rx="3" strokeWidth="1.4" />
        <path d="M456 186l110-80M486 190l90-64" strokeWidth=".6" opacity=".45" />
        <path d="M511 216v-14M511 202h20M498 216h26" strokeWidth="1.5" />
        <path d="M436 224h150l-14 34a6 6 0 0 1-6 4h-110a6 6 0 0 1-6-4l-14-34Z" strokeWidth="1.5" />
        <path d="M448 234h126" strokeWidth=".6" opacity=".5" />
        <path d="M511 262v24M511 286a11 11 0 0 0 22 0v-6" strokeWidth="1.2" />
        <path d="M533 280v-8" strokeWidth="1.2" strokeDasharray="4 3" opacity=".7" />
        <g strokeWidth=".8"><path d="M60 34v-10M620 34v-10M60 28h180M440 28h180M54 34l12-12M614 34l12-12" /><path d="M626 60h10M626 340h10M632 60v90M632 250v90M626 66l12-12M626 346l12-12" /></g>
      </g>
      <g fontFamily="IBM Plex Sans Arabic, Tahoma" fill="currentColor">
        <text x="340" y="33" fontSize="13" textAnchor="middle">‏3.60 م</text>
        <text x="632" y="205" fontSize="13" textAnchor="middle" transform="rotate(-90 632 205)">‏2.40 م</text>
        <text x="70" y="378" fontSize="11.5" opacity=".7">مقياس تقريبي — واجهة حمام</text>
        <text x="610" y="378" fontSize="11.5" opacity=".7" textAnchor="end">هارون</text>
      </g>
    </svg>
  )
}

export function ProductRangeDrawing({ className, ...props }: IllustrationProps) {
  return (
    <svg className={className} viewBox="0 0 900 210" role="img" aria-label="رسم هندسي يمتد من السيراميك إلى الأنابيب وملحقاتها" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="1.4" transform="translate(716,52)">
          <rect x="24" y="0" width="118" height="72" rx="3" /><rect x="12" y="12" width="118" height="72" rx="3" /><rect x="0" y="24" width="118" height="72" rx="3" />
          <g strokeWidth=".6" opacity=".55"><path d="M0 48h118M0 72h118M39 24v72M79 24v72" /></g>
        </g>
        <text x="836" y="176" fontFamily="IBM Plex Sans Arabic, Tahoma" fontSize="13" fill="currentColor" textAnchor="middle">سيراميك 60×60</text>
        <g strokeWidth="1.4" transform="translate(40,64)">
          <path d="M0 26h58M0 54h58" /><rect x="58" y="18" width="18" height="44" rx="2" /><path d="M76 26h22a14 14 0 0 1 14 14v20M76 54h22" /><rect x="84" y="60" width="44" height="18" rx="2" />
          <path d="M98 40h14" strokeWidth=".7" opacity=".55" strokeDasharray="3 3" /><path d="M0 26v28" strokeWidth=".7" opacity=".5" />
        </g>
        <text x="118" y="176" fontFamily="IBM Plex Sans Arabic, Tahoma" fontSize="13" fill="currentColor" textAnchor="middle">أنابيب وملحقاتها</text>
        <g strokeWidth=".8"><path d="M212 44v100M690 44v100M212 104h108M580 104h110M206 110l12-12M684 110l12-12" /></g>
      </g>
      <text x="450" y="110" fontFamily="Noto Kufi Arabic, Tahoma" fontWeight="700" fontSize="22" fill="currentColor" textAnchor="middle">من التأسيس إلى التشطيب</text>
    </svg>
  )
}

export function BathroomPlan({ className, ...props }: IllustrationProps) {
  return (
    <svg className={className} viewBox="0 0 300 230" role="img" aria-label="مسقط أفقي لحمام" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <rect x="24" y="24" width="252" height="170" strokeWidth="4" opacity=".9" />
        <rect x="32" y="32" width="236" height="154" strokeWidth=".6" opacity=".35" />
        <path d="M24 150v40M24 152h0" strokeWidth="4" strokeOpacity="0" />
        <path d="M104 194h56" stroke="#F2EFE9" strokeWidth="6" />
        <path d="M104 194v0" />
        <path d="M160 194a56 56 0 0 1-56-56" strokeWidth=".8" strokeDasharray="4 4" opacity=".7" />
        <path d="M104 194v-56" strokeWidth="1.2" />
        <path d="M40 40h56v34a10 10 0 0 1-10 10H50a10 10 0 0 1-10-10V40Z" strokeWidth="1.3" />
        <circle cx="68" cy="62" r="4" strokeWidth=".9" />
        <path d="M68 40v-6" strokeWidth=".9" />
        <path d="M124 40h44v12a22 22 0 0 1-22 22 22 22 0 0 1-22-22V40Z" strokeWidth="1.3" />
        <rect x="124" y="32" width="44" height="10" rx="2" strokeWidth="1.1" />
        <path d="M196 40h64v64h-64z" strokeWidth="1.3" />
        <path d="M196 104l64-64M212 104l48-48M228 104l32-32" strokeWidth=".55" opacity=".5" />
        <circle cx="228" cy="72" r="7" strokeWidth="1" />
        <g strokeWidth=".5" opacity=".28"><path d="M32 116h236M32 152h236M92 116v70M152 116v70M212 116v70" /></g>
        <g strokeWidth=".7"><path d="M24 210h252M24 204v12M276 204v12" /></g>
        <text x="150" y="226" fontFamily="IBM Plex Sans Arabic, Tahoma" fontSize="11" fill="currentColor" textAnchor="middle">‏2.60 م</text>
      </g>
    </svg>
  )
}

export function KitchenElevation({ className, ...props }: IllustrationProps) {
  return (
    <svg className={className} viewBox="0 0 300 230" role="img" aria-label="واجهة مطبخ مع حوض وخلاط وسيراميك للجدران" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <rect x="24" y="24" width="252" height="150" strokeWidth="1.6" />
        <g strokeWidth=".5" opacity=".3"><path d="M24 54h252M24 84h252M60 24v90M96 24v90M132 24v90M168 24v90M204 24v90M240 24v90" /></g>
        <path d="M24 114h252" strokeWidth="1.6" />
        <rect x="24" y="114" width="252" height="10" strokeWidth="1" />
        <path d="M24 124h252v50H24zM108 124v50M192 124v50M60 146h10M144 146h10M228 146h10" strokeWidth="1.2" />
        <path d="M110 114h80" strokeWidth="2.6" />
        <path d="M118 114v-2h64v2" strokeWidth=".8" />
        <path d="M150 112V86a8 8 0 0 1 16 0v8M166 94v6M150 96h-8" strokeWidth="1.4" />
        <path d="M204 66h56M212 66v-12M244 66v-12" strokeWidth="1.4" />
        <path d="M24 174h252" strokeWidth="1.6" />
        <g strokeWidth=".55" opacity=".5"><path d="M28 190l12-12M48 190l12-12M68 190l12-12M88 190l12-12M108 190l12-12M128 190l12-12M148 190l12-12M168 190l12-12M188 190l12-12M208 190l12-12M228 190l12-12M248 190l12-12M268 190l8-8M24 190h252" /></g>
        <g strokeWidth=".7"><path d="M288 24v150M282 24h12M282 174h12" /></g>
        <text x="150" y="214" fontFamily="IBM Plex Sans Arabic, Tahoma" fontSize="11" fill="currentColor" textAnchor="middle">واجهة مطبخ — ‏1.50 م</text>
      </g>
    </svg>
  )
}

export function PatioPlan({ className, ...props }: IllustrationProps) {
  return (
    <svg className={className} viewBox="0 0 300 230" role="img" aria-label="مسقط فناء منزل مكسو بالسيراميك" {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <rect x="24" y="24" width="252" height="150" strokeWidth="1.8" />
        <g strokeWidth=".5" opacity=".3"><path d="M24 54h252M24 84h252M24 114h252M24 144h252M56 24v150M88 24v150M120 24v150M152 24v150M184 24v150M216 24v150M248 24v150" /></g>
        <rect x="38" y="38" width="224" height="122" strokeWidth="1" strokeDasharray="6 4" opacity=".8" />
        <path d="M24 128h44M24 142h44M24 156h44M68 128v42" strokeWidth="1.2" />
        <rect x="140" y="90" width="20" height="20" rx="2" strokeWidth="1.2" />
        <path d="M145 90v20M150 90v20M155 90v20" strokeWidth=".55" opacity=".6" />
        <path d="M60 100h78M162 100h96M150 46v42M150 112v50" strokeWidth=".6" strokeDasharray="4 5" opacity=".6" />
        <rect x="214" y="40" width="40" height="26" rx="3" strokeWidth="1.3" />
        <path d="M234 40v-10M234 30h10" strokeWidth="1.1" />
        <circle cx="234" cy="53" r="3" strokeWidth=".9" />
        <rect x="42" y="42" width="30" height="22" rx="2" strokeWidth="1.2" />
        <path d="M57 42v-12M57 34l-7-6M57 34l7-6" strokeWidth=".9" />
        <path d="M96 74l14 8-14 8" strokeWidth=".8" />
        <text x="76" y="86" fontFamily="IBM Plex Sans Arabic, Tahoma" fontSize="9.5" fill="currentColor" opacity=".75">ميل ‏1%</text>
        <g strokeWidth=".7"><path d="M24 192h252M24 186v12M276 186v12" /></g>
        <text x="150" y="214" fontFamily="IBM Plex Sans Arabic, Tahoma" fontSize="11" fill="currentColor" textAnchor="middle">فناء ‏5.00 × ‏3.00 م</text>
      </g>
    </svg>
  )
}
