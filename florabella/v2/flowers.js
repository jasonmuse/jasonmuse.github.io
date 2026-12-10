// Florabella's starting flower list (sample names and prices until Dr Phil sends his).
// He changes it on admin.html; the vase builder reads his changes first, then this list.
window.FLORABELLA_FLOWERS = [
  {"id": "rose_red", "name": "Red rose", "price": 4, "photo": "rose_red", "inStock": true},
  {"id": "rose_pink", "name": "Pink rose", "price": 4, "photo": "rose_pink", "inStock": true},
  {"id": "rose_white", "name": "White rose", "price": 4, "photo": "rose_white", "inStock": true},
  {"id": "rose_yellow", "name": "Yellow rose", "price": 4, "photo": "rose_yellow", "inStock": true},
  {"id": "tulip_red", "name": "Red tulip", "price": 3, "photo": "tulip_red", "inStock": true},
  {"id": "tulip_pink", "name": "Blush tulip", "price": 3, "photo": "tulip_pink", "inStock": true},
  {"id": "tulip_purple", "name": "Purple tulip", "price": 3, "photo": "tulip_purple", "inStock": false},
  {"id": "sunflower", "name": "Sunflower", "price": 5, "photo": "sunflower", "inStock": true},
  {"id": "daisy_orange", "name": "Orange daisy", "price": 3, "photo": "daisy_orange", "inStock": true},
  {"id": "daisy_coral", "name": "Coral daisy", "price": 3, "photo": "daisy_coral", "inStock": true},
  {"id": "lily_pink", "name": "Pink lily", "price": 6, "photo": "lily_pink", "inStock": true},
  {"id": "lily_white", "name": "White lily", "price": 6, "photo": "lily_white", "inStock": true},
  {"id": "hydrangea", "name": "Hydrangea", "price": 8, "photo": "hydrangea", "inStock": true},
  {"id": "carnation", "name": "Carnation", "price": 2, "photo": "carnation", "inStock": true},
  {"id": "eucalyptus", "name": "Eucalyptus", "price": 2, "photo": "eucalyptus", "inStock": true},
  {"id": "babys", "name": "Baby’s breath", "price": 2, "photo": "babys", "inStock": true}
];

// Specials and combos: a name, a short tag, and the stems in it. The price adds up from the flower prices.
// One with a flower that's out of stock hides itself until it's back.
window.FLORABELLA_SPECIALS = [
  {"id": "sunny", "n": "Sunny day", "note": "Our bestseller", "s": {"sunflower": 5, "eucalyptus": 3}, "on": true},
  {"id": "dozen", "n": "A dozen red roses", "note": "Wrapped", "s": {"rose_red": 12, "babys": 3}, "on": true, "mode": "wrap"},
  {"id": "blush", "n": "Blush", "note": "This week only", "s": {"rose_pink": 3, "rose_white": 3, "carnation": 3, "babys": 2}, "on": true},
  {"id": "garden", "n": "Garden mix", "note": "", "s": {"hydrangea": 1, "lily_pink": 2, "daisy_orange": 2, "rose_yellow": 2, "eucalyptus": 2}, "on": true},
  {"id": "bright", "n": "Just because", "note": "", "s": {"daisy_orange": 3, "daisy_coral": 3, "rose_yellow": 2, "eucalyptus": 2}, "on": true},
  {"id": "spring", "n": "Spring tulips", "note": "", "s": {"tulip_red": 4, "tulip_pink": 3, "tulip_purple": 3, "eucalyptus": 2}, "on": true}
];

// Vase or wrap. PLACEHOLDER prices until Dr Phil sets his: what a glass vase adds, and the kraft wrap (0 = free).
window.FLORABELLA_OPTIONS = { vasePrice: 5, wrapPrice: 0, sample: true };
