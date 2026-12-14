'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useAnimate, useReducedMotion } from 'motion/react';
import styles from '../../styles/project-detail.module.css';
import ProjectVideo from './project-video.jsx';

export default function MediaDialog({ item, children, triggerClass, label }) {
  const [dialog, animate] = useAnimate();
  const trigger = useRef(null);
  const closeButton = useRef(null);
  const closing = useRef(false);
  const previousOverflow = useRef(null);
  const reduced = useReducedMotion();
  const [opened, setOpened] = useState(false);
  const titleId = useId();
  const title = item.caption ?? item.label ?? item.alt;

  useEffect(() => () => {
    if (previousOverflow.current !== null) document.documentElement.style.overflow = previousOverflow.current;
  }, []);

  useEffect(() => {
    if (!opened) return;
    closeButton.current?.focus({ preventScroll: true });
    dialog.current?.querySelector('video')?.play().catch(() => {});
  }, [opened, dialog]);

  function finishClose() {
    dialog.current?.querySelector('video')?.pause();
    if (previousOverflow.current !== null) {
      document.documentElement.style.overflow = previousOverflow.current;
      previousOverflow.current = null;
    }
    closing.current = false;
    setOpened(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function open() {
    const element = dialog.current;
    if (!element || element.open) return;
    closing.current = false;
    setOpened(true);
    element.showModal();
    previousOverflow.current = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeButton.current?.focus({ preventScroll: true });
    animate(element, { opacity: [0, 1], y: [reduced ? 0 : 10, 0], scale: [reduced ? 1 : .985, 1] }, { duration: reduced ? 0 : .2, ease: [.16, 1, .3, 1] });
  }

  async function close() {
    if (!dialog.current?.open || closing.current) return;
    closing.current = true;
    dialog.current.querySelector('video')?.pause();
    if (!reduced) await animate(dialog.current, { opacity: 0, y: 8, scale: .985 }, { duration: .16 });
    dialog.current?.close();
  }

  return (
    <>
      <button ref={trigger} type="button" className={triggerClass} aria-label={label} onClick={open}>{children}</button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} data-project-dialog
        onCancel={event => { event.preventDefault(); close(); }} onClose={finishClose}
        onKeyDown={event => {
          if (event.key !== 'Tab') return;
          const controls = [...event.currentTarget.querySelectorAll('button:not([disabled]), a[href], video[controls]')];
          const first = controls[0];
          const last = controls.at(-1);
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last && last?.tagName !== 'VIDEO') {
            event.preventDefault();
            first?.focus();
          }
        }}
        onPointerDown={event => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
        }}>
        {opened && <><div className={styles.dialogHeader}>
          <h2 id={titleId}>{title}</h2>
          <button ref={closeButton} type="button" className={styles.dialogClose} onClick={close} aria-label="Fermer l’aperçu">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m6 6 12 12M6 18 18 6" /></svg>
          </button>
        </div>
        {item.type === 'video' ? (
          <ProjectVideo className={styles.dialogVideo} item={item} />
        ) : <img className={styles.dialogImage} src={item.src} alt={item.alt ?? title} width={item.width} height={item.height} decoding="async" />}
        {item.type !== 'video' && item.download && <a className={styles.dialogDownload} download href={item.download.href}>{item.download.label}</a>}
        </>}
      </dialog>
    </>
  );
}
