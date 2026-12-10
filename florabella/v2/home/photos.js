// Florabella homepage: the photos and the stand's details. THE ONE FILE TO CHANGE.
// To use Dr Phil's own (or professional) photos: drop them in home/img/ and change the file names below.
// Stand-ins for now: Wikimedia Commons photos of Downtown Crossing (credited on the page), never Google Maps photos
// (those belong to whoever uploaded them).
window.FLORABELLA_HOME = {
  // the big blurred photo behind the name: light mode, dark mode (use the same file twice if there's one)
  hero: {
    light: { src: 'img/street-day.webp', alt: 'Washington Street in Downtown Crossing on a sunny morning' },
    dark: { src: 'img/street-snow.webp', alt: 'Downtown Crossing at night in the snow, with street carts and umbrellas' }
  },
  // "Around the stand" strip: real photos of the stand and its flowers go here (any number)
  gallery: [
    { src: 'img/street-snow.webp', caption: 'Downtown Crossing in December' },
    { src: 'img/street-day.webp', caption: 'Washington Street, a block from the stand' }
  ],
  sample: true, // true shows "stand-in photos" under the strip; set false once they're Florabella's own
  credits: [
    { what: 'Sunny street', who: 'Ethan Long', license: 'CC BY-SA 2.0', url: 'https://commons.wikimedia.org/wiki/File:MBTA_Silver_Line_Bus_-1007_on_Washington_Street,_Downtown_Crossing_(53827935862).jpg' },
    { what: 'Snowy night', who: 'Rhavasy', license: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Downtown_Crossing_Boston_Massachusetts_in_Winter_Snow.jpg' }
  ],
  // the stand (samples until Florabella sends its own; the builder's Visit card uses the same ones)
  where: 'Downtown Crossing, Boston',
  hours: 'Every day, 9 to 7 (sample)',
  pickup: 'Free, ready in about 20 minutes',
  delivery: '$10, close to the stand (sample)',
  phone: '+16175550142', // sample number; '' hides the Call button
  maps: 'Florabella Flowers Downtown Crossing Boston'
};
