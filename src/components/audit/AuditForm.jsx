'use client'

import { useEffect } from 'react'
import { FORM_ID, audit } from '@/data/audit'

/* The MinAI sign-up form (4 required fields). MinAI saves the lead, sends the confirmation email
   and writes the PENDING row to the audit Masterfile. Until FORM_ID is set, previews show a stand-in. */
export default function AuditForm() {
  const f = audit.form
  useEffect(() => {
    if (!FORM_ID) return
    if (!document.querySelector('script[src="https://link.minai.biz/js/form_embed.js"]')) {
      const sc = document.createElement('script'); sc.src = 'https://link.minai.biz/js/form_embed.js'; document.body.appendChild(sc)
    }
  }, [])
  return (
    <div className="au-form" id="audit-form">
      {FORM_ID && <link rel="preconnect" href="https://link.minai.biz" />}
      <p className="au-form-h">Get your free audit</p>
      {FORM_ID ? (
        <div className="au-embed">
          <iframe src={`https://link.minai.biz/widget/form/${FORM_ID}`} id={`inline-${FORM_ID}`} data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-activation-type="alwaysActivated" data-deactivation-type="neverDeactivate" data-form-name="FREE AI SEARCH AUDIT - WEBSITE 100BOLD" data-layout-iframe-id={`inline-${FORM_ID}`} data-form-id={FORM_ID} data-height="515" data-cookie-consent="true" data-cookie-consent-provider="auto" title="Get your free AI search audit" />
        </div>
      ) : (
        <div className="au-stand" aria-hidden="true">
          {f.fields.map(([l, ph]) => <label key={l}><span>{l} *</span><i>{ph}</i></label>)}
          <b className="au-stand-btn">{f.button} ↗</b>
          <em>Preview only: the MinAI form loads here once its form ID is set.</em>
        </div>
      )}
      <p className="au-form-note">{f.note}</p>
    </div>
  )
}
