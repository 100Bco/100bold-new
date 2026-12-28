import Image from 'next/image'

const logos = [
  ['/logos/dang-law-group.png', 'Dang Law Group'],
  ['/LT Commercial group logo.png', 'LT Commercial Group'],
  ['/logos/t98.png', 'T98 Rehab & Chiropractic'],
  ['/Bee Con Logo.png', 'Bee Construction'],
]

/* Proof strip under the hero: four service businesses we have worked with */
export default function ClientLogos() {
  return (
    <section className="au-logos" aria-label="Clients">
      <div className="mx">
        <p className="au-logos-h rv">Service businesses we’ve worked with</p>
        <ul className="au-logos-row">
          {logos.map(([src, alt], i) => (
            <li key={alt} className="rv" style={{ '--d': i * 0.08 + 's' }}>
              <Image src={src} alt={alt} width={180} height={80} sizes="180px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
