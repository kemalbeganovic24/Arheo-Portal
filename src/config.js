// Centralna podešavanja portala — popunite prije objave.
export const SITE_NAME = 'Arheo Portal';

// E-mail za rezervaciju obilazaka, prijave nalaza i volontere.
// Dok je prazan, dugmad koja šalju e-mail se ne prikazuju.
export const CONTACT_EMAIL = '';

// Društvene mreže (prazno = ne prikazuje se)
export const SOCIAL = {
    instagram: '',
    facebook: '',
};

export const mailto = (subject, body = '') =>
    CONTACT_EMAIL
        ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
        : null;
