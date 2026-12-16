'use client';

import { useEffect, useState } from 'react';
import { CaretDownIcon } from '@phosphor-icons/react/dist/csr/CaretDown';
import styles from '../../styles/blog.module.css';

const storagePrefix = 'clevr-blog-comments:';

function isComment(value) {
  return (
    value &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.message === 'string' &&
    typeof value.createdAt === 'string' &&
    Number.isFinite(new Date(value.createdAt).getTime())
  );
}

export default function BlogComments({ postSlug }) {
  const [comments, setComments] = useState([]);
  const [notice, setNotice] = useState('');
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`${storagePrefix}${postSlug}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed) || !parsed.every(isComment)) {
          throw new Error('Stored comments have an invalid format.');
        }
        setComments(parsed);
      }
      setStorageReady(true);
    } catch (error) {
      console.error('Unable to load browser-local comments.', error);
      setNotice('Les commentaires enregistrés dans ce navigateur n’ont pas pu être chargés.');
      setStorageReady(false);
    }
  }, [postSlug]);

  function submitComment(event) {
    event.preventDefault();
    if (!storageReady) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    if (!name || !message) return;

    const nextComments = [
      ...comments,
      {
        id: window.crypto.randomUUID(),
        name,
        message,
        createdAt: new Date().toISOString()
      }
    ];

    try {
      window.localStorage.setItem(`${storagePrefix}${postSlug}`, JSON.stringify(nextComments));
      setComments(nextComments);
      setNotice('Commentaire ajouté sur cet appareil.');
      form.reset();
    } catch (error) {
      console.error('Unable to save browser-local comment.', error);
      setNotice('Le commentaire n’a pas pu être enregistré dans ce navigateur.');
    }
  }

  return <details className={styles.comments}>
    <summary><h2>Commentaires <span>({comments.length})</span></h2><CaretDownIcon size={22} aria-hidden="true" /></summary>
    <p id="comment-scope" className={styles.commentScope}>Les commentaires restent sur cet appareil. Ils sont visibles uniquement dans ce navigateur.</p>
    <form className={styles.commentForm} onSubmit={submitComment} aria-describedby="comment-scope">
      <label>Votre nom<input autoComplete="name" maxLength={80} name="name" required /></label>
      <label>Votre commentaire<textarea maxLength={2000} name="message" required rows={4} /></label>
      <button className="home-button" disabled={!storageReady} type="submit">Ajouter un commentaire</button>
      <p role="status" className={styles.commentNotice}>{notice}</p>
    </form>
    <ol className={styles.commentList}>{comments.map(comment => <li key={comment.id}>
      <div><strong>{comment.name}</strong><time dateTime={comment.createdAt}>{new Intl.DateTimeFormat('fr-TN', { dateStyle: 'medium' }).format(new Date(comment.createdAt))}</time></div>
      <p>{comment.message}</p>
    </li>)}</ol>
  </details>;
}
