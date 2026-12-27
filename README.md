# UstadLink

Bharosay wala mistri, ghar par — bina server home-services app.

Electrician, plumber, carpenter, AC technician, painter, mason/mistri, welder,
appliance repair, cleaning aur fiber/internet technician kahin bhi bulayen:
Shahdara, Bhara Kahu, Mandi, Islamabad ya koi bhi sheher/ilaqa.

## Kaise chalta hai
- Static app, GitHub Pages par muft. Koi backend, koi API key, koi login server nahi.
- Data browser localStorage mein + repo mein JSON seed (`data.json`).
- Booking company ke WhatsApp number par jati hai. Banday ka personal number
  customer ko kabhi nahi diya jata.
- Payment Easypaisa / JazzCash / cash company ko hoti hai, seedha banday ko nahi.
  Kaam mukammal honay par company banday ko us ka hissa deti hai, commission
  company ka rehta hai.
- Bharosa: verified badge, CNIC/police check ka sirf status (asal CNIC number
  kabhi store/display nahi), rating, kaam ki guarantee, shikayat ka rasta.
- Admin (local): naya banda, naya ilaqa, commission %, company WhatsApp number,
  export/import JSON backup.
- Urdu + English, mobile-first, dark/light, offline (PWA service worker).
- Demo banday saaf "Demo" label ke saath hain, asal banday nahi hain.

## Chalana
`index.html` kholein ya GitHub Pages link use karein. Pehle Admin mein company
ka asal WhatsApp number likhein, phir booking WhatsApp par jayegi.

## Tests
`node tests/run.js`
