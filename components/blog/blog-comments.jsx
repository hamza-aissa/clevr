'use client';

import { useEffect, useState } from 'react';
import { CaretDownIcon } from '@phosphor-icons/react/dist/csr/CaretDown';
import { prepareForm, submitForm } from '../../lib/form-submit.js';
import styles from '../../styles/blog.module.css';

export default function BlogComments({ postSlug }) {
  const [comments, setComments] = useState([]);
  const [notice, setNotice] = useState('');
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setReady(false); setComments([]); setNotice('');
    fetch('/api/comments?postSlug='+encodeURIComponent(postSlug),{signal:controller.signal})
      .then(res=>{if(!res.ok)throw new Error();return res.json()})
      .then(data=>{setComments(data.comments);setReady(data.enabled);if(!data.enabled)setNotice('Les commentaires ne sont pas encore ouverts.')})
      .catch(()=>{if(!controller.signal.aborted)setNotice('Les commentaires sont momentanément indisponibles.')});
    return ()=>controller.abort();
  }, [postSlug]);

  async function submitComment(event) {
    event.preventDefault();
    if (!ready || sending) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setSending(true);setNotice('Envoi du commentaire…');
    try{
      await submitForm('/api/comments',{...values,postSlug});
      form.reset();setNotice('Merci ! Votre commentaire sera visible après validation par Clevr.');
    }catch(error){setNotice(error.status===429?'Vous avez déjà envoyé plusieurs commentaires. Réessayez dans une heure.':'Le commentaire n’a pas pu être enregistré. Vous pouvez réessayer.')}
    finally{setSending(false)}
  }

  return <details className={styles.comments}>
    <summary><h2>Commentaires <span>({comments.length})</span></h2><CaretDownIcon size={22} aria-hidden="true" /></summary>
    <p id="comment-scope" className={styles.commentScope}>Les commentaires sont publics après validation. Aucun compte n’est nécessaire.</p>
    <form className={styles.commentForm} onFocus={()=>{if(ready)prepareForm().catch(()=>{})}} onSubmit={submitComment} aria-describedby="comment-scope">
      <label>Votre nom<input autoComplete="name" maxLength={80} name="name" required /></label>
      <label>Votre commentaire<textarea maxLength={2000} name="message" required rows={4} /></label>
      <div hidden aria-hidden="true"><label>Ne pas remplir<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="home-button" disabled={!ready||sending} type="submit">Ajouter un commentaire</button>
      <p role="status" className={styles.commentNotice}>{notice}</p>
    </form>
    <ol className={styles.commentList}>{comments.map(comment => <li key={comment.id}>
      <div><strong>{comment.name}</strong><time dateTime={comment.createdAt}>{new Intl.DateTimeFormat('fr-TN',{dateStyle:'medium'}).format(new Date(comment.createdAt))}</time></div>
      <p>{comment.message}</p>
      {comment.reply && <div><strong>Équipe Clevr</strong><p>{comment.reply}</p></div>}
    </li>)}</ol>
  </details>;
}
