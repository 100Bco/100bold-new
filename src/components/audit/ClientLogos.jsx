import Image from 'next/image'

const logos = [
  ['/logos/dang-law-group.png', 'Dang Law Group'],
  ['/LT Commercial group logo.png', 'LT Commercial Group'],
  ['/logos/t98.png', 'T98 Rehab & Chiropractic'],
  ['/logos/bee-construction.png', 'Bee Construction', 'wide'],
]

/* Proof strip under the hero: client logos running right to left without a break.
   The row holds the set four times; the second half repeats the first, so a move of -50% loops cleanly.
   Only the first set is read out; the copies are hidden from screen readers and the text version. */
export default function ClientLogos() {
  const row = [0, 1, 2, 3].flatMap((k) => logos.map(([src, alt, w]) => [src, alt, k, w]))
  return (
    <section className="au-logos" aria-label="Clients">
      <div className="mx">
        <p className="au-logos-h rv">Service businesses we’ve worked with</p>
      </div>
      <div className="au-marquee">
        <ul className="au-logos-row">
          {row.map(([src, alt, k, w]) => (
            <li key={alt + k} aria-hidden={k ? 'true' : undefined} className={w}>
              <Image src={src} alt={k ? '' : alt} width={180} height={80} sizes="180px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
