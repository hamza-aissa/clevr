export const getWorkPageElements = () => ({
  workStage: document.querySelector('.work-stage'),
  workItems: [...document.querySelectorAll('[data-work-item]')],
  workMedia: [...document.querySelectorAll('[data-work-media]')],
  workCount: document.querySelector('.work-stage-count b')
});

export const activateWorkItem = (page, index) => {
  if (!page.workItems.length) return null;

  const activeWork = Math.max(0, Math.min(page.workItems.length - 1, index));
  page.workItems.forEach((item, itemIndex) => item.classList.toggle('active', itemIndex === activeWork));
  page.workMedia.forEach((media, mediaIndex) => media.classList.toggle('active', mediaIndex === activeWork));
  if (page.workCount) page.workCount.textContent = String(activeWork + 1).padStart(2, '0');
  return activeWork;
};
