// Florabella homepage: the photos and the stand's details. THE ONE FILE TO CHANGE.
// To use new photos (Dr Phil's own or professional ones): drop them in home/img/ and change the file names below.
// Now: the photo Florabella Boston posted of its own stand on its Google Maps listing (Jun 2026), and crops of it
// (Moo, Dec 10: "There's pics on their posted by florabella Boston use those"). Never customer uploads.
window.FLORABELLA_HOME = {
  // the big photo behind the name: light mode, dark mode (the same file twice is fine)
  hero: {
    light: { src: 'img/stand.webp', alt: 'The Florabella stand on Washington Street: yellow striped awning, sunflower sign, buckets of flowers' },
    dark: { src: 'img/stand.webp', alt: 'The Florabella stand on Washington Street' }
  },
  // "Around the stand" strip: any number of photos
  gallery: [
    { src: 'img/stand.webp', caption: 'The stand on Washington Street' },
    { src: 'img/stand-flowers.webp', caption: 'Sunflowers, succulents and plants by the pot' },
    { src: 'img/stand-counter.webp', caption: 'Crafted by nature, curated by us' }
  ],
  sample: false, // true shows "stand-in photos" under the strip
  credits: [
    { what: 'Stand photos', who: 'Florabella Boston', license: 'posted by the shop on Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=Florabella%20boston%20445%20Washington%20St%20Boston' }
  ],
  // the stand, from its Google Maps listing (Dec 10). Hours: only Thursday (10 to 7) was read; Dr Phil confirms the week.
  where: '445 Washington St, Downtown Crossing',
  hours: 'Every day, 10 to 7',
  pickup: 'Free, ready in about 20 minutes',
  delivery: '$10, close to the stand (sample)',
  phone: '+16178886488', // Florabella's own line: Dr Phil's second number, which he's adding to his phone's eSIM so order calls ring him (his text, Dec 12); '' hides the Call button
  maps: 'Florabella boston, 445 Washington St, Boston, MA 02108',
  slogan: 'Crafted by nature, curated by us'
};
