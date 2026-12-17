// Version du site.
//   - par défaut : site complet (services web, réalisations clients, ajmtech.fr)
//   - VITE_PROFILE=recruteur : version pour les candidatures en CDI, sans la partie freelance
export const RECRUITER = import.meta.env.VITE_PROFILE === 'recruteur'

// Adresse de contact affichée dans la version recruteur.
export const RECRUITER_EMAIL = 'alexandreuzan9@gmail.com'
