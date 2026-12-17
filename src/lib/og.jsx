/* Shared link-preview (Open Graph) image: dark panel with the page title on the left,
   the page's own picture on the right. Used by each route's opengraph-image.jsx. */
import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

const assets = join(process.cwd(), 'src/og-assets')
const file = (p) => readFile(join(assets, p))
const dataUrl = async (p, type) => `data:${type};base64,${(await file(p)).toString('base64')}`

export async function renderOg({ title, img, imgPos = '50% 30%' }) {
  const [a800, a900, o400, o600, logo, photo] = await Promise.all([
    file('fonts/Archivo-wght-800.ttf'),
    file('fonts/Archivo-wght-900.ttf'),
    file('fonts/Outfit-wght-400.ttf'),
    file('fonts/Outfit-wght-600.ttf'),
    dataUrl('logo-light.png', 'image/png'),
    img ? dataUrl('img/' + img, 'image/jpeg') : null,
  ])
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#141210', position: 'relative' }}>
        {photo && (
          <div style={{ position: 'absolute', right: 0, top: 0, width: 760, height: 630, display: 'flex' }}>
            <img src={photo} width={760} height={630} style={{ width: 760, height: 630, objectFit: 'cover', objectPosition: imgPos }} />
            <div style={{ position: 'absolute', left: 0, top: 0, width: 300, height: 630, display: 'flex', backgroundImage: 'linear-gradient(to right, #141210, rgba(20,18,16,0))' }} />
          </div>
        )}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: photo ? 520 : 1080, height: '100%', padding: '64px 0 64px 68px' }}>
          <img src={logo} width={130} height={80} style={{ width: 130, height: 80 }} />
          <div style={{ display: 'flex', fontFamily: 'Archivo', fontWeight: 900, fontSize: 72, lineHeight: 0.98, letterSpacing: -2.5, color: '#F7F3ED', maxWidth: photo ? 440 : 1000 }}>
            {title}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Archivo', data: a800, weight: 800, style: 'normal' },
        { name: 'Archivo', data: a900, weight: 900, style: 'normal' },
        { name: 'Outfit', data: o400, weight: 400, style: 'normal' },
        { name: 'Outfit', data: o600, weight: 600, style: 'normal' },
      ],
    }
  )
}

/* Full-bleed photo variant: realistic picture of the page's subject, logo and short title on a soft left shade */
export async function renderPhotoOg({ title, img }) {
  const [a900, o600, logo, photo] = await Promise.all([
    file('fonts/Archivo-wght-900.ttf'),
    file('fonts/Outfit-wght-600.ttf'),
    dataUrl('logo-light.png', 'image/png'),
    dataUrl('img/' + img, 'image/jpeg'),
  ])
  // Archivo's ampersand reads like a "G" at preview size, so "&" is set in Outfit; words wrap one by one
  const words = String(title).split(' ')
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#141210' }}>
        <img src={photo} width={1200} height={630} style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630 }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 760, height: 630, display: 'flex', backgroundImage: 'linear-gradient(to right, rgba(20,18,16,.82), rgba(20,18,16,.45) 55%, rgba(20,18,16,0))' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 520, height: '100%', padding: '60px 0 60px 68px' }}>
          <img src={logo} width={120} height={74} style={{ width: 120, height: 74 }} />
          <div style={{ display: 'flex', flexWrap: 'wrap', columnGap: 17, fontFamily: 'Archivo', fontWeight: 900, fontSize: 68, lineHeight: 0.98, letterSpacing: -2.5, color: '#F7F3ED', maxWidth: 440 }}>
            {words.map((w, i) => (
              <span key={i} style={w === '&' ? { fontFamily: 'Outfit', fontWeight: 600, letterSpacing: 0 } : {}}>{w}</span>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: 'Archivo', data: a900, weight: 900, style: 'normal' }, { name: 'Outfit', data: o600, weight: 600, style: 'normal' }] }
  )
}

/* Showcase variant (web design): a tilted wall of real site screenshots on the right, the brand chip and a big
   slanted headline on the left, on a near-black page. Screenshots live in src/og-assets/img/lib/<slug>.jpg */
export async function renderShowcaseOg({ title, sub, shots }) {
  const [a900, o600, logo, ...pics] = await Promise.all([
    file('fonts/Archivo-wght-900.ttf'),
    file('fonts/Outfit-wght-600.ttf'),
    dataUrl('logo-light.png', 'image/png'),
    ...shots.map((s) => dataUrl('img/lib/' + s + '.jpg', 'image/jpeg')),
  ])
  const cols = [pics.slice(0, 4), pics.slice(4, 8), pics.slice(8, 12)]
  const W = 330, H = 206
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#0B0A09', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 470, top: -190, display: 'flex', gap: 22, transform: 'rotate(-12deg)' }}>
          {cols.map((c, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: i * 70 }}>
              {c.map((p, j) => (
                <img key={j} src={p} width={W} height={H} style={{ width: W, height: H, borderRadius: 16, objectFit: 'cover', border: '1px solid rgba(255,255,255,.14)' }} />
              ))}
            </div>
          ))}
        </div>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 900, height: 630, display: 'flex', backgroundImage: 'linear-gradient(to right, #0B0A09 0%, #0B0A09 44%, rgba(11,10,9,.75) 66%, rgba(11,10,9,0) 100%)' }} />
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1200, height: 160, display: 'flex', backgroundImage: 'linear-gradient(to top, rgba(11,10,9,.9), rgba(11,10,9,0))' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', padding: '0 0 0 68px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 76, height: 76, borderRadius: 20, background: '#1F1C19', border: '1px solid rgba(255,255,255,.16)' }}>
              <img src={logo} width={52} height={32} style={{ width: 52, height: 32 }} />
            </div>
            <div style={{ display: 'flex', fontFamily: 'Outfit', fontWeight: 600, fontSize: 34, color: '#F7F3ED' }}>100bold.co</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 44, fontFamily: 'Archivo', fontWeight: 900, fontSize: 84, lineHeight: 0.98, letterSpacing: -3, color: '#FFFFFF' }}>
            {title.map((l, i) => <span key={i} style={{ display: 'flex', transform: 'skewX(-9deg)' }}>{l}</span>)}
          </div>
          {sub && <div style={{ display: 'flex', marginTop: 30, fontFamily: 'Outfit', fontWeight: 600, fontSize: 26, color: 'rgba(247,243,237,.72)' }}>{sub}</div>}
        </div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: 'Archivo', data: a900, weight: 900, style: 'normal' }, { name: 'Outfit', data: o600, weight: 600, style: 'normal' }] }
  )
}
