'use client';

import { useEffect, useState } from 'react';

const storagePrefix = 'clevr-blog-comments:';

function isComment(value) {
  return (
    value &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.message === 'string' &&
    typeof value.createdAt === 'string'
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

  return (
    <section aria-labelledby="comments-title" className="blog-comments max-w-[720px] mt-[100px] mb-[50px] pt-[45px] mx-[auto] [border-top:1px_solid_var(--line-dark)] mobile:mt-[70px]">
      <div className="blog-comments-heading [&_h2]:text-[clamp(30px,4vw,48px)] [&_h2]:tracking-[-.05em] [&_h2]:my-[14px] [&_h2]:mx-[0] [&_h2_span]:text-muted-dark [&_h2_span]:text-[.65em] [&>p]:max-w-[600px] [&>p]:mb-[28px] [&>p]:text-muted-dark [&>p]:text-[13px] [&>p]:leading-[1.7]">
        <span className="section-eyebrow uppercase [.statement-about>&]:[justify-self:center] mobile:[.statement-about>&]:[justify-self:start] [.home-section-head_&]:block [.services-intro-compact_&]:block [.agency-note_&]:block [.contact-top_&]:block [.statement-about>.statement-copy>&]:block [.about-story_&]:block [.contact-page-copy_&]:block">La conversation</span>
        <h2 id="comments-title">Commentaires <span>({comments.length})</span></h2>
        <p>
          Les commentaires sont enregistrés uniquement dans ce navigateur. Ils ne sont ni envoyés
          ni visibles par d’autres personnes.
        </p>
      </div>
      <form className="comment-form grid mb-[35px] gap-[20px] [&_label]:grid [&_label]:gap-[9px] [&_label>span]:text-[11px] [&_label>span]:font-semibold [&_label>span]:tracking-[.06em] [&_input]:w-full [&_input]:rounded-[8px] [&_input]:[background:transparent] [&_input]:text-black [&_input]:text-[14px] [&_input]:[resize:vertical] [&_input]:py-[14px] [&_input]:px-[15px] [&_input]:[border:1px_solid_#17191630] [&_textarea]:w-full [&_textarea]:rounded-[8px] [&_textarea]:[background:transparent] [&_textarea]:text-black [&_textarea]:text-[14px] [&_textarea]:[resize:vertical] [&_textarea]:py-[14px] [&_textarea]:px-[15px] [&_textarea]:[border:1px_solid_#17191630] [&_input:focus]:[outline:2px_solid_var(--green)] [&_input:focus]:[outline-offset:2px] [&_textarea:focus]:[outline:2px_solid_var(--green)] [&_textarea:focus]:[outline-offset:2px]" onSubmit={submitComment}>
        <label>
          <span>Votre nom</span>
          <input autoComplete="name" maxLength={80} name="name" required />
        </label>
        <label>
          <span>Votre commentaire</span>
          <textarea maxLength={2000} name="message" required rows={4} />
        </label>
        <button className="contact-submit flex justify-between items-center w-full rounded-[999px] [background:var(--black)] text-ink text-[13px] font-semibold cursor-pointer py-[15px] px-[19px] gap-[20px] [border:0] [&:hover:not(:disabled)]:[background:var(--green)] [&:disabled]:cursor-not-allowed [&_span]:text-[17px]" disabled={!storageReady} type="submit">
          Ajouter un commentaire
          <span aria-hidden="true">↗</span>
        </button>
        <p aria-live="polite" className="contact-form-notice min-h-[1.5em] text-muted-dark text-[11px] leading-[1.6]">{notice}</p>
      </form>
      <ol className="comment-list [list-style:none] p-[0]">
        {comments.map(comment => (
          <li className="comment-item py-[20px] px-[0] [border-top:1px_solid_var(--line-dark)] [&>div]:flex [&>div]:justify-between [&>div]:mb-[10px] [&>div]:gap-[20px] narrow:[&>div]:items-start narrow:[&>div]:flex-col narrow:[&>div]:gap-[5px] [&_time]:text-muted-dark [&_time]:text-[11px] [&_p]:leading-[1.7] [&_p]:[overflow-wrap:anywhere]" key={comment.id}>
            <div>
              <strong>{comment.name}</strong>
              <time dateTime={comment.createdAt}>
                {new Intl.DateTimeFormat('fr-TN', { dateStyle: 'medium' }).format(
                  new Date(comment.createdAt)
                )}
              </time>
            </div>
            <p>{comment.message}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
