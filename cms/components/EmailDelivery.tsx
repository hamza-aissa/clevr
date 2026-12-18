'use client'
import { useEffect, useState } from 'react'
import { Button, useDocumentInfo } from '@payloadcms/ui'

type Delivery = { status: string; attempts?: number; sentAt?: string | null }
const messages: Record<string, string> = {
  pending: 'En attente d’envoi… Le départ prend en général moins de 15 secondes.',
  sending: 'Envoi en cours…',
  sent: 'Envoyé',
  failed: 'L’envoi a échoué. Vérifiez l’adresse du destinataire et votre compte Resend avant de réessayer.',
}

export default function EmailDelivery() {
  const { id } = useDocumentInfo()
  const [delivery, setDelivery] = useState<Delivery | null>(null)
  const [error, setError] = useState('')
  const done = delivery?.status === 'sent' || delivery?.status === 'failed'
  useEffect(() => {
    if (!id || done) return
    let active = true
    const load = async () => {
      try {
        const response = await fetch(`/api/emails/${id}?depth=0`, { credentials: 'include', cache: 'no-store' })
        if (!response.ok) throw new Error()
        const data = await response.json()
        if (active) { setDelivery(data); setError('') }
      } catch { if (active) setError('Le suivi de l’envoi est momentanément indisponible.') }
    }
    void load()
    const timer = setInterval(load, 3000)
    return () => { active = false; clearInterval(timer) }
  }, [id, done])
  async function retry() {
    const response = await fetch(`/api/emails/${id}`, {
      method: 'PATCH', credentials: 'include', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'pending', attempts: 0, nextAttemptAt: null, lastError: '' }),
    }).catch(() => null)
    if (response?.ok) setDelivery({ status: 'pending' })
    else setError('La relance n’a pas fonctionné. Réessayez.')
  }
  if (!id) return null
  const retrying = delivery?.status === 'pending' && Boolean(delivery.attempts)
  return <div className="clevr-delivery" data-status={delivery?.status} role="status">
    <p>{error || (!delivery ? 'Chargement du suivi…' : retrying ? `Échec temporaire (essai ${delivery.attempts} sur 5). Un nouvel essai est prévu automatiquement.` : messages[delivery.status])}
      {!error && delivery?.status === 'sent' && delivery.sentAt ? ` le ${new Date(delivery.sentAt).toLocaleString('fr-FR', { dateStyle: 'long', timeStyle: 'short' })}` : ''}</p>
    {delivery?.status === 'failed' && <Button buttonStyle="secondary" onClick={retry} size="small">Réessayer l’envoi</Button>}
  </div>
}
