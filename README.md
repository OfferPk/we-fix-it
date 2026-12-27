# We Fix It

Bharosay wala mistri, ghar par — bina server home-services app.

Electrician, plumber, carpenter, AC technician, painter, mason/mistri, welder,
appliance repair, cleaning, fiber/internet technician, car wash, CCTV,
solar/UPS, water motor/pump, pest control aur house shifting kahin bhi bulayen:
Shahdara, Bhara Kahu, Mandi, Islamabad ya koi bhi sheher/ilaqa.

## Kaise chalta hai
- Static app, GitHub Pages par muft. Koi backend, koi API key, koi login server nahi.
- Asal bandon ki shared list repo ki `data/workers.json` mein hai, GitHub
  Pages se live serve hoti hai. App khulte hi ye file fetch hoti hai, is liye
  jo banda list mein add ho woh har customer ke phone par nazar aata hai.
  Offline ke liye aakhri copy cache hoti hai. Purani local list ke banday
  merge mein ghayab nahi hotay, woh "Pending" nazar aatay hain.
- Naya banda: Admin mein add karein, app tayyar message banati hai, woh
  Muse ko WhatsApp kar dein, Muse shared list mein daal kar live kar de ga.
  App mein koi API key ya token nahi hai.
- Har category card par us ilaqay ke bandon ki tadaad nazar aati hai.
- App download nahi hoti: link kholein, browser menu se "Add to Home
  Screen" dabayen. Koi harmful warning nahi aati.
- Booking aur shikayat company ke shared WhatsApp number +92 315 5701942 par
  jati hai (`data/settings.json`, har customer ke phone par ek hi number). Banday ka personal number
  customer ko kabhi nahi diya jata.
- Payment Easypaisa / JazzCash / cash company ko hoti hai, seedha banday ko nahi.
  Kaam mukammal honay par company banday ko us ka hissa deti hai, commission
  company ka rehta hai.
- Bharosa: verified badge, CNIC/police check ka sirf status (asal CNIC number
  kabhi store/display nahi), rating, kaam ki guarantee, shikayat ka rasta.
- Admin: naya banda, naya ilaqa, commission % (local), company WhatsApp number
  shared settings mein,
  export/import JSON backup.
- Urdu + English, mobile-first, dark/light, offline (PWA service worker).
- Demo banday saaf "Demo" label ke saath hain, asal banday nahi hain.

## Chalana
`index.html` kholein ya GitHub Pages link use karein. Booking seedha company
ke WhatsApp +92 315 5701942 par jayegi, kuch set karne ki zaroorat nahi.

## Tests
`node tests/run.js`
