'use client'
import { FormSubmit, useForm, useOperation } from '@payloadcms/ui'

// Creating an email record queues it for delivery. Existing records are a read-only
// history, so there is nothing to save once the message has been queued.
export default function SendEmailButton() {
  const { getData, submit } = useForm()
  const operation = useOperation()
  if (operation !== 'create') return null
  const send = () => {
    const to = String(getData().to ?? '').trim()
    if (to && !window.confirm(`Envoyer cet e-mail à ${to} ?\nUn e-mail envoyé ne peut pas être annulé.`)) return
    void submit()
  }
  return <FormSubmit buttonId="action-save" onClick={send} size="medium" type="button">Envoyer</FormSubmit>
}
