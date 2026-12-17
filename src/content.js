// Every fact on the page lives here. Nothing below is invented: contact details
// and hours come from the brief, photos and film from lewasalon.com.
export const salon = {
  street: '23 Caroline Street',
  area: 'Jewellery Quarter, Birmingham',
  phone: '07706 438527',
  tel: 'tel:+447706438527',
  email: 'info@lewasalon.com',
  days: 'Monday to Friday',
  hours: '10:30 AM to 8:00 PM',
  instagram: 'https://www.instagram.com/lewa.hairsalon/',
  map: 'https://www.google.com/maps/search/?api=1&query=Lewa+Salon+23+Caroline+Street+Birmingham',
}

export const mailto = (subject = 'Appointment request') =>
  `mailto:${salon.email}?subject=${encodeURIComponent(subject)}`

export const services = [
  {
    name: 'Balayage',
    photo: 'balayage',
    alt: 'Colour being brushed onto foiled hair',
    text: 'Hand-painted colour that softens into your own.',
    position: '50% 30%',
  },
  {
    name: 'Bob cuts',
    photo: 'bob',
    alt: 'Client with a glossy, curled bob in a Lewa cape',
    text: 'Clean lines, cut to suit your face.',
    position: '50% 72%',
  },
  {
    name: 'Wigs',
    photo: 'wigs',
    alt: 'Straight, centre-parted dark wig on a gold stand',
    text: 'Fitted, styled and finished to look like you.',
    position: '50% 40%',
  },
  {
    name: 'Braids',
    photo: 'braids',
    alt: 'Smiling client with long box braids in a Lewa cape',
    text: 'Neat partings and an even finish, root to tip.',
    position: '27% 50%',
  },
  {
    name: 'Natural hair',
    photo: 'natural',
    alt: 'Client with a braided front and full curls in the salon chair',
    text: 'Styling that starts with healthy hair.',
    position: '50% 20%',
  },
  {
    name: 'Nails',
    photo: 'nails',
    alt: 'Almond nails with pink tips and painted flowers',
    text: 'Shape, colour and hand-painted detail.',
    position: '50% 85%',
  },
  {
    name: 'Barbering',
    photo: 'barbering',
    alt: 'Smiling client with a crisp hairline in a Lewa cape',
    text: 'Sharp cuts and a tidy line-up.',
    position: '50% 25%',
  },
]
