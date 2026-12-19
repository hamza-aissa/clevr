// Name, colours and icon used when the site is added to a phone's home screen.
export default function manifest() {
  return {
    name: 'Clevr Agency', short_name: 'Clevr', description: 'Agence de croissance digitale à La Marsa.', lang: 'fr',
    start_url: '/', display: 'browser', background_color: '#ffffff', theme_color: '#ffffff',
    icons: [{ src: '/icon.png', sizes: '512x512', type: 'image/png' }],
  };
}
