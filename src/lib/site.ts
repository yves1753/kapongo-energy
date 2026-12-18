export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.kapongoenergycorp.com').replace(/\/$/, '')

export const company = {
  legalName: 'KAPONGO ENERGY CORPORATION LIMITED',
  name: 'Kapongo Energy Corporation Limited',
  established: 2017,
  phone: '+255 684 635 039',
  phoneHref: 'tel:+255684635039',
  email: 'kapongoenergcorp@gmail.com',
  emailHref: 'mailto:kapongoenergcorp@gmail.com',
  website: 'www.kapongoenergycorp.com',
  slogan: 'Powering Progress Through Reliable Engineering.',
  secondarySlogan: 'Commitment to Quality. Dedication to Growth.',
  philosophy: 'People. Expertise. Solutions. A Stronger Tanzania.',
  description:
    'Kapongo Energy Corporation Limited is a Tanzania-based electrical engineering and contracting company specializing in electrical installations, power distribution, electrical maintenance and related technical services.',
}

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function emailHref(email: string) {
  return `mailto:${email}`
}
