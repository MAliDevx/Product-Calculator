import { useRef, useState } from 'react'
// If you have real images, add these imports:
import image1 from './assets/image1.png'
import image2 from './assets/image2.png'
import image3 from './assets/image3.png'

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

/* ══════════════════════════════════════════════════════
   PRINTABLE INVOICE (white background, self-contained)
══════════════════════════════════════════════════════ */
function PrintableInvoice({
  name, phone, city, weight, rate,
}: { name:string; phone:string; city:string; weight:number; rate:number }) {
  const today = new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })

  const IMG_DATA = [
    { src: image1, label: '916 KDM' },
    { src: image2, label: 'KDM' },
    { src: image3, label: 'Non KDM' },
  ]

  return (
    <div style={{ fontFamily:'Arial,sans-serif', background:'#fff', color:'#111', padding:'24px', maxWidth:'680px', margin:'0 auto' }}>

      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', borderBottom:'3px solid #c9a030', paddingBottom:'14px', marginBottom:'16px' }}>
        <div>
          <div style={{ fontSize:'22px', fontWeight:'bold', color:'#8a6000' }}>✦ MyGold Prime</div>
          <div style={{ fontSize:'11px', color:'#888', marginTop:'3px', letterSpacing:'0.06em' }}>PURITY ESTIMATION RECEIPT</div>
        </div>
        <div style={{ textAlign:'right', fontSize:'12px', color:'#666', lineHeight:'1.9' }}>
          <div><b>Date:</b> {today}</div>
          <div><b>Ref#:</b> GLD-{Date.now().toString().slice(-6)}</div>
        </div>
      </div>

      {/* Customer */}
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'16px', border:'1px solid #e8d98a' }}>
        <tbody>
          <tr style={{ background:'#fffbef' }}>
            {[['Customer Name', name||'-'], ['Phone', phone||'-'], ['City', city||'-']].map(([l,v]) => (
              <td key={l} style={{ padding:'10px 14px', width:'33%' }}>
                <div style={{ fontSize:'10px', textTransform:'uppercase', letterSpacing:'0.08em', color:'#8a6000', marginBottom:'3px', fontWeight:600 }}>{l}</div>
                <div style={{ fontSize:'14px', fontWeight:500 }}>{v}</div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {/* Weight + Rate + Total */}
      <table style={{ width:'100%', borderCollapse:'collapse', marginBottom:'16px' }}>
        <tbody>
          <tr>
            {[
              ['Weight', `${weight} grams`],
              ['Rate / gram', `₹ ${fmt(rate)}`],
              ['Total @ 88%', `₹ ${fmt(rate * weight * 0.88)}`],
            ].map(([l,v], i) => (
              <td key={l} style={{ padding:'10px 14px', border:'1px solid #ddd', width:'33%', background: i===2 ? '#fffbef' : '#fff' }}>
                <div style={{ fontSize:'10px', textTransform:'uppercase', color:'#8a6000', marginBottom:'4px', fontWeight:600 }}>{l}</div>
                <div style={{ fontSize:'16px', fontWeight:'bold', color: i===2 ? '#8a6000' : '#111' }}>{v}</div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {/*
        KEY FIX: Image column + table perfectly aligned top-to-bottom.
        Strategy:
        - Outer container is a CSS table (display:table) so both cells share equal height automatically
        - Left cell holds the image column as a flex column
        - The invisible spacer div has the exact same computed height as the <thead>
        - The 3 image cards share the remaining height equally via flex:1
        - This guarantees pixel-perfect alignment on ALL screen sizes
      */}
      <style>{`
        .inv-outer {
          display: table;
          width: 100%;
          border-spacing: 10px;
          margin-bottom: 6px;
          table-layout: fixed;
        }
        .inv-img-cell {
          display: table-cell;
          width: 100px;
          vertical-align: top;
        }
        .inv-table-cell {
          display: table-cell;
          vertical-align: top;
        }
        .inv-img-col {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        /* Invisible spacer mimics thead height (thead = padding 8px top + 8px bottom + font ~13px line-height ~20px = ~36px) */
        .inv-spacer {
          visibility: hidden;
          height: 36px;
          flex-shrink: 0;
        }
        .inv-cards-wrap {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .inv-img-card {
          flex: 1;
          background: #fffbef;
          border: 1px solid #e8d98a;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4px 3px;
          overflow: hidden;
          min-height: 0;
        }
        .inv-img-card img {
          width: 100%;
          height: 50px;
          object-fit: cover;
          display: block;
          border-radius: 4px;
        }
        .inv-img-card span {
          font-size: 9px;
          color: #8a6000;
          font-weight: 700;
          margin-top: 3px;
          text-align: center;
          letter-spacing: 0.04em;
        }
        .inv-ptable {
          border-collapse: collapse;
          width: 100%;
          height: 100%;
        }
        .inv-ptable th,
        .inv-ptable td {
          padding: 8px 10px;
          border: 1px solid #ddd;
          font-size: 12px;
        }
        .inv-ptable th {
          background: #f5f5f5;
          font-weight: 600;
          color: #333;
        }
        .inv-ptable td.amt {
          font-weight: 600;
          color: #5a3e00;
        }
        /* Mobile: stack images in a row above the table */
        @media (max-width: 420px) {
          .inv-outer { display: block !important; }
          .inv-img-cell { display: block !important; width: 100% !important; margin-bottom: 8px; }
          .inv-table-cell { display: block !important; width: 100% !important; }
          .inv-img-col { flex-direction: row !important; height: auto !important; }
          .inv-spacer { display: none !important; }
          .inv-cards-wrap { flex-direction: row !important; }
          .inv-img-card { flex: 1; }
          .inv-img-card img { height: 44px; }
          .inv-ptable th, .inv-ptable td { padding: 6px 7px; font-size: 11px; }
        }
      `}</style>

      <div className="inv-outer">
        {/* Left: image column */}
        <div className="inv-img-cell">
          <div className="inv-img-col">
            <div className="inv-spacer" aria-hidden="true" />
            <div className="inv-cards-wrap">
              {IMG_DATA.map(img => (
                <div key={img.label} className="inv-img-card">
                  <img src={img.src} alt={img.label} />
                  <span>{img.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: purity table */}
        <div className="inv-table-cell">
          <table className="inv-ptable">
            <thead>
              <tr>
                <th>Quality</th>
                <th>Purity</th>
                <th>Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {PURITY_ROWS.map((r, i) => (
                <tr key={r.label} style={{ background: i%2===0 ? '#fff' : '#fafafa' }}>
                  <td>{r.label}</td>
                  <td>{(r.purity*100).toFixed(0)}</td>
                  <td className="amt">₹ {fmt(rate * weight * r.purity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
        <span>MyGold Prime</span>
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
  function openInvoiceWindow(autoPrint: boolean) {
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

  function handlePrint() {
    openInvoiceWindow(true)
  }

  async function handlePdf() {
    const el = printRef.current
    if (!el) return

    if (!(window as any).html2canvas) {
      await new Promise<void>((res, rej) => {
        const s = document.createElement('script')
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
        s.onload = () => res(); s.onerror = rej
        document.body.appendChild(s)
      })
    }
    if (!(window as any).jspdf) {
      await new Promise<void>((res, rej) => {
        const s = document.createElement('script')
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
        s.onload = () => res(); s.onerror = rej
        document.body.appendChild(s)
      })
    }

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

      const { jsPDF } = (window as any).jspdf
      const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })

      const pageW = pdf.internal.pageSize.getWidth()
      const pageH = pdf.internal.pageSize.getHeight()
      const margin = 8

      const contentW = pageW - margin * 2
      const pxW = canvas.width
      const pxH = canvas.height
      const mmPerPx = contentW / pxW
      const totalHeightMm = pxH * mmPerPx
      const usableH = pageH - margin * 2

      let yOffset = 0
      let page = 0

      while (yOffset < totalHeightMm) {
        if (page > 0) pdf.addPage()
        const sliceHeightMm = Math.min(usableH, totalHeightMm - yOffset)
        const sliceHeightPx = sliceHeightMm / mmPerPx
        const sliceCanvas = document.createElement('canvas')
        sliceCanvas.width = pxW
        sliceCanvas.height = Math.ceil(sliceHeightPx)
        const ctx = sliceCanvas.getContext('2d')!
        ctx.drawImage(canvas, 0, yOffset / mmPerPx, pxW, sliceHeightPx, 0, 0, pxW, sliceHeightPx)
        pdf.addImage(sliceCanvas.toDataURL('image/jpeg', 0.98), 'JPEG', margin, margin, contentW, sliceHeightMm)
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
    <div style={{ minHeight:'100vh', background:'#f8f4e8', fontFamily:"'Segoe UI',Arial,sans-serif", padding:'24px 16px', display:'flex', flexDirection:'column', alignItems:'center' }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet"/>

      {/* Page title */}
      <div style={{ textAlign:'center', marginBottom:'28px', width:'100%', maxWidth:'1060px' }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.6rem,5vw,2.4rem)', color:'#7a5500', margin:0 }}>✦ MyGold Prime</h1>
        <p style={{ color:'#a08040', fontSize:'13px', marginTop:'6px', letterSpacing:'0.1em' }}>PURITY ESTIMATION & RECEIPT GENERATOR | MyGold Prime</p>
      </div>

      <div style={{ maxWidth:'1060px', margin:'0 auto', width:'100%', display:'grid', gridTemplateColumns:'minmax(260px,340px) 1fr', gap:'20px', alignItems:'start' }} className="gold-grid">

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
          <div ref={printRef} style={{ background:'#fff' }}>
            <PrintableInvoice name={name} phone={phone} city={city} weight={w} rate={r}/>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance:none; margin:0 }
        input::placeholder { color: #c4a96a; opacity: 0.7; }

        /* ── Main page grid ── */
        .gold-grid {
          display: grid !important;
          grid-template-columns: minmax(260px,340px) 1fr;
          gap: 20px;
          align-items: start;
        }

        @media (max-width: 860px) {
          .gold-grid {
            grid-template-columns: 1fr !important;
          }
        }

        /* ── Invoice internal: customer row ── */
        @media (max-width: 520px) {
          /* Force customer table to stack */
          .inv-cust-table tr {
            display: flex !important;
            flex-direction: column !important;
          }
          .inv-cust-table td {
            width: 100% !important;
            border-bottom: 1px solid #e8d98a;
          }
          /* Force weight/rate/total table to stack */
          .inv-sum-table tr {
            display: flex !important;
            flex-direction: column !important;
          }
          .inv-sum-table td {
            width: 100% !important;
            display: block;
            border-bottom: 1px solid #ddd;
          }
        }
      `}</style>
    </div>
  )
}