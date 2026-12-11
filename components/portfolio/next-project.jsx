import { withBasePath } from '../../lib/paths.js';
export default function NextProject({ nextProject }) {
  return (
    <a className="next-project min-h-[82svh] grid grid-cols-[1fr_auto] grid-rows-[auto_1fr] items-center [background:var(--surface)] text-foreground py-[12vh] px-[7vw] mobile:min-h-[68svh] mobile:flex mobile:items-start mobile:flex-col mobile:justify-center mobile:py-[10vh] mobile:px-[6vw] mobile:gap-[45px] [&>span]:text-[15px] [&_strong]:[align-self:center] [&_strong]:font-semibold [&_strong]:tracking-[-.08em] [&_strong]:text-[clamp(44px,7vw,112px)] [&_strong]:leading-[1] [&_strong]:[overflow-wrap:anywhere] [&_strong]:max-w-[75vw] mobile:[&_strong]:text-[12vw] mobile:[&_strong]:max-w-[100%] [&_i]:[align-self:center] [&_i]:rounded-[999px] [&_i]:text-[12px] [&_i]:not-italic [&_i]:[background:var(--black)] [&_i]:text-ink [&_i]:py-[14px] [&_i]:px-[20px]" href={withBasePath(nextProject.href)}>
      <span>Projet suivant</span><strong>{nextProject.name}</strong><i>Découvrir le projet</i>
    </a>
  );
}
