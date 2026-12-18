// Chedly's favourite pieces, best first. They open every gallery, and the first
// videos make the home page carousel when the CMS list is empty.
const p = '/content/portfolio/';
export const favoriteVideos = [
  'darkafe/reel-1-showroom', 'ishri/vf-reel-1-month-2-final', 'asia/25-ans-intro', 'archigora/reel-ads',
  'laffa/noknes-laffa-reel-3', 'darkafe/reel-2-a-la-maison', 'laffa/sabri-yahki', 'archigora/reel-2',
  'darkafe/reel-8-anti-calcaire', 'landalucci/landalucci-final', 'electroshop/reel-2', 'remember-me/remember-me-teaser-v2-0',
].map(name => `${p}${name}.mp4`);
export const favoritePhotos = [
  'remember-me/dsc00422', 'defensy/dsc01016', 'remember-me/dsc00164', 'remember-me/dsc00348', 'laffa/photo-11', 'remember-me/dsc00405',
  'defensy/dsc00857', 'sg-creations/dsc00485', 'remember-me/dsc00440', 'defensy/dsc01020', 'remember-me/dsc00411', 'defensy/dsc00828',
].map(name => `${p}${name}.webp`);
