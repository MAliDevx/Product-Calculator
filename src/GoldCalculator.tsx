import { useRef, useState } from 'react'

/* ── Purity data ─────────────────────────────────────── */
const PURITY_ROWS = [
  { label: 'Hall Mark',          purity: 0.88 },
  { label: '916 KDM/Machine',    purity: 0.85 },
  { label: 'KDM/Manual',         purity: 0.80 },
  { label: 'Non KDM',            purity: 0.75 },
]

const NOTES = [
  'మీకు మేలైన (Gold) నగల అంచనావిలువలు, అన్ని మార్కెట్ రేట్ల ఆధారంగా సదుపాయంగా తెలుపబడుతున్నాయి.',
  'సర్టిఫికేషన్ లేదా హాల్‌మార్క్ గురించి దయచేసి నిపుణుల సలహా తీసుకోండి.',
  'ఈ రేట్లు ఒక రోజు పాటు వర్తిస్తాయి; రేపటి రేటు మారవచ్చు.',
  'ఖరీదు చేయడానికి ముందు వ్యాపారి వద్ద ధర నిర్ధారించుకోండి.',
  'ఈ Invoice కేవలం అంచనా మాత్రమే, అధికారిక రశీదు కాదు.',
  'మీ నగల మొత్తం విలువ GST/Making charges మినహా లెక్కించబడింది.',
  'మరిన్ని వివరాలకు మా కస్టమర్ సపోర్ట్ నంబర్ 9100 000 000కి కాల్ చేయండి.',
]

function fmt(v: number) {
  return v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/* ── Gold bar SVG placeholder ──────────────────────────── */
const GoldBarIcon = () => (
  <svg viewBox="0 0 80 56" width="72" height="50" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gb" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f5d97a"/>
        <stop offset="50%" stopColor="#c9a030"/>
        <stop offset="100%" stopColor="#8a6000"/>
      </linearGradient>
    </defs>
    <rect x="4" y="12" width="72" height="36" rx="4" fill="url(#gb)" stroke="#a07820" strokeWidth="1"/>
    <rect x="10" y="18" width="60" height="24" rx="3" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8"/>
    <text x="40" y="33" textAnchor="middle" fontSize="8" fontWeight="bold" fill="rgba(255,255,255,0.85)" fontFamily="serif">999.9</text>
    <polygon points="4,12 76,12 72,6 8,6" fill="#d4a820" stroke="#a07820" strokeWidth="0.5"/>
  </svg>
)

const GoldCoinsIcon = () => (
  <svg viewBox="0 0 80 60" width="72" height="54" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="coin1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f5d97a"/><stop offset="100%" stopColor="#c9a030"/>
      </linearGradient>
    </defs>
    <ellipse cx="22" cy="42" rx="18" ry="10" fill="#a07820"/>
    <ellipse cx="22" cy="38" rx="18" ry="10" fill="url(#coin1)" stroke="#a07820" strokeWidth="0.8"/>
    <text x="22" y="41" textAnchor="middle" fontSize="9" fill="#7a5000" fontWeight="bold">₹</text>
    <ellipse cx="46" cy="38" rx="18" ry="10" fill="#9a7010"/>
    <ellipse cx="46" cy="33" rx="18" ry="10" fill="url(#coin1)" stroke="#a07820" strokeWidth="0.8"/>
    <text x="46" y="36" textAnchor="middle" fontSize="9" fill="#7a5000" fontWeight="bold">₹</text>
    <ellipse cx="34" cy="24" rx="18" ry="10" fill="#b08820"/>
    <ellipse cx="34" cy="19" rx="18" ry="10" fill="url(#coin1)" stroke="#a07820" strokeWidth="0.8"/>
    <text x="34" y="22" textAnchor="middle" fontSize="9" fill="#7a5000" fontWeight="bold">₹</text>
  </svg>
)

/* ══════════════════════════════════════════════════════
   PRINTABLE INVOICE (white background, self-contained)
   This div is hidden on screen and rendered to PDF/print
══════════════════════════════════════════════════════ */
function PrintableInvoice({
  name, phone, city, weight, rate,
}: { name:string; phone:string; city:string; weight:number; rate:number }) {
  const today = new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })
  const cellStyle: React.CSSProperties = { padding:'8px 12px', border:'1px solid #ddd', fontSize:'13px' }
  const thStyle: React.CSSProperties = { ...cellStyle, background:'#f5f5f5', fontWeight:600, color:'#333' }

  return (
    <div style={{ fontFamily:'Arial,sans-serif', background:'#fff', color:'#111', padding:'24px', maxWidth:'680px', margin:'0 auto' }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', borderBottom:'3px solid #c9a030', paddingBottom:'14px', marginBottom:'16px' }}>
        <div>
          <div style={{ fontSize:'22px', fontWeight:'bold', color:'#8a6000' }}>✦ Gold Invoice</div>
          <div style={{ fontSize:'11px', color:'#888', marginTop:'3px', letterSpacing:'0.06em' }}>PURITY ESTIMATION RECEIPT</div>
        </div>
        <div style={{ textAlign:'right', fontSize:'12px', color:'#666', lineHeight:'1.9' }}>
          <div><b>Date:</b> {today}</div>
          <div><b>Ref#:</b> GLD-{Date.now().toString().slice(-6)}</div>
        </div>
      </div>

      {/* Customer */}
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'16px', border:'1px solid #e8d98a', borderRadius:'6px', overflow:'hidden' }}>
        <tbody>
          <tr style={{ background:'#fffbef' }}>
            {[['Customer Name', name||'—'], ['Phone', phone||'—'], ['City', city||'—']].map(([l,v]) => (
              <td key={l} style={{ padding:'10px 14px', width:'33%' }}>
                <div style={{ fontSize:'10px', textTransform:'uppercase', letterSpacing:'0.08em', color:'#8a6000', marginBottom:'3px', fontWeight:600 }}>{l}</div>
                <div style={{ fontSize:'14px', fontWeight:500 }}>{v}</div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {/* Weight + Rate + Total summary */}
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'16px' }}>
        <tbody>
          <tr>
            {[
              ['Weight', `${weight} grams`],
              ['Rate / gram', `₹ ${fmt(rate)}`],
            ].map(([l,v], i) => (
              <td key={l} style={{ padding:'10px 14px', border:'1px solid #ddd', width:'33%', background: i===2 ? '#fffbef' : '#fff' }}>
                <div style={{ fontSize:'10px', textTransform:'uppercase', color:'#8a6000', marginBottom:'4px', fontWeight:600 }}>{l}</div>
                <div style={{ fontSize:'16px', fontWeight:'bold', color: i===2 ? '#8a6000' : '#111' }}>{v}</div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <div style={{ display:'flex', gap:'16px', marginBottom:'16px', alignItems:'flex-start' }}>
        <div style={{ width:'110px', flexShrink:0, textAlign:'center' }}>
          <div style={{ fontWeight:700, fontSize:'13px', marginBottom:'10px', color:'#333' }}>Hall Mark</div>
          <GoldBarIcon />
          <div style={{ fontSize:'10px', color:'#888', margin:'4px 0 12px', fontWeight:600 }}>916 KDM</div>
          <GoldCoinsIcon />
          <div style={{ fontSize:'10px', color:'#888', marginTop:'4px', fontWeight:600 }}>KDM</div>
        </div>

        {/* Right: table */}
        <table style={{ flex:1, borderCollapse:'collapse' }}>
          <thead>
            <tr>
              {['Quality','Purity','Total Amount'].map(h => (
                <th key={h} style={thStyle}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PURITY_ROWS.map((r, i) => (
              <tr key={r.label} style={{ background: i%2===0 ? '#fff' : '#fafafa' }}>
                <td style={cellStyle}>{r.label}</td>
                <td style={cellStyle}>{(r.purity*100).toFixed(0)}</td>
                <td style={{ ...cellStyle, fontWeight:600, color:'#5a3e00' }}>₹ {fmt(rate * weight * r.purity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notes */}
      <div style={{ marginTop:'12px', borderTop:'1px solid #eee', paddingTop:'12px' }}>
        <div style={{ fontWeight:700, fontSize:'12px', color:'#333', marginBottom:'6px' }}>శ్రేయోభిలాషి సందేశం విన్నపాలు:</div>
        <ol style={{ paddingLeft:'18px', margin:0 }}>
          {NOTES.map((n,i) => (
            <li key={i} style={{ fontSize:'11px', color:'#444', marginBottom:'3px', lineHeight:1.6 }}>{n}</li>
          ))}
        </ol>
      </div>

      {/* Footer */}
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:'20px', fontSize:'11px', color:'#aaa', borderTop:'1px solid #eee', paddingTop:'10px' }}>
        <span>సువర్ణ వ్యాపార సంఘం</span>
        <span>డిజిటల్ సేవలు</span>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════════════════ */
export default function GoldCalculator() {
  const [name, setName]   = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity]   = useState('')
  const [weight, setWeight] = useState<number|''>('')
  const [rate, setRate]   = useState<number|''>('')

  const printRef = useRef<HTMLDivElement>(null)

  const w = Number(weight||0)
  const r = Number(rate||0)

  /* ── Shared: open invoice in popup window ──────────── */
  function openInvoiceWindow(autoPrint: boolean, autoDownload: boolean) {
    const content = printRef.current?.innerHTML
    if (!content) return
    const win = window.open('', '_blank', 'width=900,height=750')
    if (!win) { alert('Please allow popups for this site to print/download PDF.'); return }

    win.document.write(`<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <title>Gold Invoice – ${name || 'Customer'}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: Arial, Helvetica, sans-serif; background: #fff; color: #111; }
    @page { size: A4; margin: 15mm; }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .no-print { display: none !important; }
    }
    .action-bar {
      background: #8a6000; color: #fff; padding: 10px 16px;
      display: flex; gap: 10px; align-items: center;
    }
    .action-bar button {
      background: #fff; color: #8a6000; border: none; border-radius: 6px;
      padding: 7px 16px; font-weight: 700; font-size: 13px; cursor: pointer;
    }
    .action-bar span { font-size: 13px; opacity: 0.85; margin-left: auto; }
  </style>
</head>
<body>
  <div class="action-bar no-print">
    <button onclick="window.print()">🖨 Print / Save as PDF</button>
    <span>Tip: In the print dialog, choose "Save as PDF" to download</span>
  </div>
  <div style="padding: 8px;">
    ${content}
  </div>
  <script>
    window.onload = function() {
      ${autoPrint ? 'setTimeout(function(){ window.print(); }, 600);' : ''}
    };
  <\/script>
</body>
</html>`)
    win.document.close()
    win.focus()
  }

  /* ── Print ──────────────────────────────────────────── */
  function handlePrint() {
    openInvoiceWindow(true, false)
  }

  /* ── PDF: render to canvas then save via jsPDF ──────── */
  async function handlePdf() {
    const el = printRef.current
    if (!el) return

    // Load html2canvas
    if (!(window as any).html2canvas) {
      await new Promise<void>((res, rej) => {
        const s = document.createElement('script')
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
        s.onload = () => res(); s.onerror = rej
        document.body.appendChild(s)
      })
    }
    // Load jsPDF
    if (!(window as any).jspdf) {
      await new Promise<void>((res, rej) => {
        const s = document.createElement('script')
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
        s.onload = () => res(); s.onerror = rej
        document.body.appendChild(s)
      })
    }

    // Clone element off-screen at fixed 794px wide so full height renders
    const clone = el.cloneNode(true) as HTMLElement
    clone.style.cssText = [
      'position:fixed', 'left:-9999px', 'top:0',
      'width:794px', 'background:#ffffff',
      'padding:24px', 'box-sizing:border-box',
    ].join(';')
    document.body.appendChild(clone)
    await new Promise(r => setTimeout(r, 200))

    try {
      const canvas = await (window as any).html2canvas(clone, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        width: 794,
        windowWidth: 794,
      })

      const imgData = canvas.toDataURL('image/jpeg', 0.98)
      const { jsPDF } = (window as any).jspdf
      const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })

      const pageW = pdf.internal.pageSize.getWidth()   // 210mm
      const pageH = pdf.internal.pageSize.getHeight()  // 297mm
      const margin = 8 // mm

      const contentW = pageW - margin * 2
      // canvas pixel dimensions
      const pxW = canvas.width
      const pxH = canvas.height
      // mm per pixel
      const mmPerPx = contentW / pxW
      const totalHeightMm = pxH * mmPerPx
      const usableH = pageH - margin * 2

      let yOffset = 0 // mm into the content already printed
      let page = 0

      while (yOffset < totalHeightMm) {
        if (page > 0) pdf.addPage()

        // Slice height in pixels for this page
        const sliceHeightMm = Math.min(usableH, totalHeightMm - yOffset)
        const sliceHeightPx = sliceHeightMm / mmPerPx

        // Create a slice canvas
        const sliceCanvas = document.createElement('canvas')
        sliceCanvas.width = pxW
        sliceCanvas.height = Math.ceil(sliceHeightPx)
        const ctx = sliceCanvas.getContext('2d')!
        ctx.drawImage(canvas, 0, yOffset / mmPerPx, pxW, sliceHeightPx, 0, 0, pxW, sliceHeightPx)

        pdf.addImage(
          sliceCanvas.toDataURL('image/jpeg', 0.98),
          'JPEG',
          margin, margin,
          contentW, sliceHeightMm
        )

        yOffset += usableH
        page++
      }

      pdf.save(`gold-invoice-${name || 'customer'}.pdf`)
    } finally {
      document.body.removeChild(clone)
    }
  }

  const inputStyle: React.CSSProperties = {
    width:'100%', border:'1px solid #e0d5b0', borderRadius:'8px',
    padding:'10px 14px', fontSize:'14px', outline:'none',
    background:'#fffdf5', color:'#111', marginTop:'6px',
    fontFamily:'inherit', boxSizing:'border-box',
  }
  const labelStyle: React.CSSProperties = {
    display:'block', fontSize:'12px', fontWeight:600,
    color:'#8a6000', textTransform:'uppercase', letterSpacing:'0.08em',
  }

  return (
    <div style={{ minHeight:'100vh', background:'#f8f4e8', fontFamily:"'Segoe UI',Arial,sans-serif", padding:'24px 16px' }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet"/>

      {/* Page title */}
      <div style={{ textAlign:'center', marginBottom:'28px' }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.6rem,5vw,2.4rem)', color:'#7a5500', margin:0 }}>✦ Gold Invoice Calculator</h1>
        <p style={{ color:'#a08040', fontSize:'13px', marginTop:'6px', letterSpacing:'0.1em' }}>PURITY ESTIMATION & RECEIPT GENERATOR</p>
      </div>

      <div style={{ maxWidth:'1060px', margin:'0 auto', display:'grid', gridTemplateColumns:'minmax(260px,340px) 1fr', gap:'20px', alignItems:'start' }}>

        {/* ── LEFT FORM ── */}
        <div style={{ background:'#fff', border:'1px solid #e0d5b0', borderRadius:'16px', padding:'22px', boxShadow:'0 4px 20px rgba(139,96,0,0.08)' }}>
          <h3 style={{ fontFamily:"'Playfair Display',serif", color:'#7a5500', fontSize:'1.05rem', margin:'0 0 16px', borderBottom:'2px solid #f0e0a0', paddingBottom:'10px' }}>Customer Details</h3>

          {([
            { label:'Name', val:name, set:setName, ph:'Enter Name', type:'text' },
            { label:'Phone Number', val:phone, set:setPhone, ph:'Enter Phone Number', type:'tel' },
            { label:'City Name', val:city, set:setCity, ph:'City Name', type:'text' },
          ] as const).map(f => (
            <div key={f.label} style={{ marginBottom:'14px' }}>
              <label style={labelStyle}>{f.label}</label>
              <input
                type={f.type} value={f.val} placeholder={f.ph}
                onChange={e => f.set(e.target.value)}
                style={inputStyle}
                onFocus={e => (e.target.style.borderColor='#c9a030')}
                onBlur={e => (e.target.style.borderColor='#e0d5b0')}
              />
            </div>
          ))}

          <div style={{ height:'1px', background:'#f0e0a0', margin:'18px 0' }}/>
          <h3 style={{ fontFamily:"'Playfair Display',serif", color:'#7a5500', fontSize:'1.05rem', margin:'0 0 16px' }}>Gold Details</h3>

          <div style={{ marginBottom:'14px' }}>
            <label style={labelStyle}>Weight</label>
            <input
              type="number" value={weight} placeholder="Weight in grams"
              onChange={e => setWeight(e.target.value===''?'':Number(e.target.value))}
              style={inputStyle}
              onFocus={e => (e.target.style.borderColor='#c9a030')}
              onBlur={e => (e.target.style.borderColor='#e0d5b0')}
            />
          </div>

          <div style={{ marginBottom:'20px' }}>
            <label style={labelStyle}>Market Rate per 1 gm</label>
            <input
              type="number" value={rate} placeholder="Rate per gram (₹)"
              onChange={e => setRate(e.target.value===''?'':Number(e.target.value))}
              style={inputStyle}
              onFocus={e => (e.target.style.borderColor='#c9a030')}
              onBlur={e => (e.target.style.borderColor='#e0d5b0')}
            />
          </div>

          {/* Total display */}
          <div style={{ background:'linear-gradient(135deg,#8a6000,#c9a030)', borderRadius:'12px', padding:'16px', textAlign:'center', marginBottom:'16px' }}>
            <div style={{ fontSize:'11px', textTransform:'uppercase', letterSpacing:'0.12em', color:'rgba(255,255,255,0.8)', marginBottom:'6px' }}>Total @ 88% Purity</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.75rem', fontWeight:700, color:'#fff' }}>₹ {fmt(r*w*0.88)}</div>
            <div style={{ fontSize:'11px', color:'rgba(255,255,255,0.65)', marginTop:'4px' }}>{w}g × ₹{r}/g × 0.88</div>
          </div>

          {/* Buttons */}
          <div style={{ display:'flex', gap:'10px' }}>
            <button
              onClick={handlePrint}
              style={{ flex:1, background:'#fff', border:'1.5px solid #c9a030', borderRadius:'9px', padding:'11px 8px', color:'#8a6000', fontWeight:600, fontSize:'13px', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px' }}
            >
              🖨 Print A4
            </button>
            <button
              onClick={handlePdf}
              style={{ flex:1, background:'linear-gradient(135deg,#8a6000,#c9a030)', border:0, borderRadius:'9px', padding:'11px 8px', color:'#fff', fontWeight:600, fontSize:'13px', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'6px' }}
            >
              ⬇ Save as PDF
            </button>
          </div>
        </div>

        {/* ── RIGHT PREVIEW (also the PDF source) ── */}
        <div style={{ background:'#fff', border:'1px solid #e0d5b0', borderRadius:'16px', overflow:'hidden', boxShadow:'0 4px 20px rgba(139,96,0,0.08)' }}>
          <div style={{ background:'linear-gradient(90deg,#8a6000,#c9a030)', padding:'12px 20px', display:'flex', alignItems:'center', gap:'10px' }}>
            <span style={{ fontSize:'18px' }}>✦</span>
            <span style={{ color:'#fff', fontWeight:700, fontSize:'15px', fontFamily:"'Playfair Display',serif" }}>Invoice Preview</span>
            <span style={{ marginLeft:'auto', color:'rgba(255,255,255,0.7)', fontSize:'12px' }}>Updates live as you type</span>
          </div>
          {/* This is the element rendered to PDF */}
          <div ref={printRef} style={{ background:'#fff' }}>
            <PrintableInvoice name={name} phone={phone} city={city} weight={w} rate={r}/>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
        @media(max-width:720px){
          div[style*="grid-template-columns"]{grid-template-columns:1fr!important}
        }
      `}</style>
    </div>
  )
}