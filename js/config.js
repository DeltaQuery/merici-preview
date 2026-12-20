/**
 * CONFIGURACIÓN CENTRALIZADA — COLEGIOS MÉRICI
 * Edita aquí cualquier dato (teléfonos, correos, enlaces, fotos del hero o testimonios)
 * y se actualizará automáticamente en toda la página.
 */
window.SITE_CONFIG = {
  foundingYear: 1983,
  admissionsUrl: "https://linktr.ee/colegiosmerici",
  whatsappUrl: "https://linktr.ee/colegiosmerici",
  schedule: "Lun – Vie · 7:00 a.m. – 1:30 p.m.",

  campuses: {
    villa: {
      shortName: "Villa Mérici",
      legalName: "I.I.E.I. Villa Mérici",
      levels: "Educación Inicial y Primaria (3 a 12 años)",
      phoneDisplay: "+58 414-6880808",
      phoneHref: "tel:+584146880808",
      whatsappHref: "https://wa.me/584146880808",
      address: "Urbanización Sucre, Calle 64, No. 26-87, Maracaibo.",
      emails: ["admvillamerici@gmail.com", "secretariavillamerici@gmail.com"],
      instagramHandle: "@villamerici",
      instagramUrl: "https://www.instagram.com/villamerici/",
      googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=UEP+Villa+Merici+Maracaibo",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5544.036815314764!2d-71.63617289425272!3d10.663712016927034!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x2deb7bbc477d254d!2sUEP%20VILLA%20MERICI!5e0!3m2!1ses!2sve!4v1641526787023!5m2!1ses!2sve"
    },
    experimental: {
      shortName: "Experimental Mérici",
      legalName: "Instituto Experimental Mérici",
      levels: "Educación Media / Bachillerato (1° a 5° Año)",
      phoneDisplay: "+58 424-6103573",
      phoneHref: "tel:+584246103573",
      whatsappHref: "https://wa.me/584246103573",
      address: "Urbanización Sucre, Calle 63, No. 26-17, Maracaibo.",
      emails: ["mericiadm@gmail.com", "mericidireccion@gmail.com"],
      instagramHandle: "@mericiexp",
      instagramUrl: "https://www.instagram.com/mericiexp/",
      googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Instituto+Experimental+Merici+Maracaibo",
      mapEmbed:
        "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5544.036815314764!2d-71.63617289425272!3d10.663712016927034!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x4fca3b71c338cf5f!2sInstituto%20Experimental%20%27%27M%C3%A9rici%27%27!5e0!3m2!1ses!2sve!4v1641528331706!5m2!1ses!2sve"
    }
  },

  /**
   * MODO DEL HERO BANNER
   * - "mosaic"   : Opción A (mosaico editorial de 3 fotos)
   * - "rotating" : Opción B (foto única que rota al recargar — ideal para retratos de maestras)
   * Para cambiar entre una y otra, solo cambia el valor de `mode`.
   */
  hero: {
    mode: "mosaic",
    mosaicPhotos: [
      {
        src: "./assets/hero/gallery_img48.jpg",
        alt: "Estudiantes de Educación Primaria en I.I.E.I. Villa Mérici",
        caption: "Villa Mérici · Inicial y Primaria"
      },
      {
        src: "./assets/hero/gallery_img40.jpg",
        alt: "Estudiantes de Bachillerato en Instituto Experimental Mérici",
        caption: "Experimental Mérici · Bachillerato"
      },
      {
        src: "./assets/hero/gallery_img50.jpg",
        alt: "Docentes y comunidad de Colegios Mérici en actividad institucional",
        caption: "Comunidad y Valores"
      }
    ],
    // Cuando quieras usar la Opción B (maestras rotando al recargar),
    // agrega aquí sus fotos y cambia `mode` arriba a "rotating".
    rotatingPhotos: [
      {
        src: "./assets/hero/gallery_img50.jpg",
        alt: "Equipo docente de Colegios Mérici",
        caption: "Equipo docente con vocación"
      }
    ]
  },

  /**
   * TESTIMONIOS DESTACADOS
   * Recomendación: mantener entre 4 y 6 testimonios variados (exalumnos + padres actuales)
   * y dirigir el resto a Reseñas de Google.
   */
  testimonials: [
    {
      name: "Giovanni Sánchez",
      role: "Ex alumno y representante",
      quote: "Fue una gran experiencia. Muy buenos docentes, tanto así que mi hijo va a estudiar ahí. ¡Gracias Mérici!",
      photo: "./assets/social-proof/giovannisanchez.jpeg"
    },
    {
      name: "María Vera",
      role: "Ex alumna",
      quote: "Más que un colegio, una familia. Agradecida por todo lo aprendido durante esos años. ¡Mericista a donde vaya!",
      photo: "./assets/social-proof/mariavera.jpg"
    },
    {
      name: "Camila Laviera",
      role: "Ex alumna · 14 años en la institución",
      quote: "Estudié 14 años en la institución, me siento muy agradecida con todo el personal y feliz de haber formado parte de la familia Mericista.",
      photo: "./assets/social-proof/camilalaviera.jpg"
    },
    {
      name: "Gabriel Rodríguez",
      role: "Ex alumno",
      quote: "Estudiar en el Mérici fue grato y estimulante. Personal docente capacitado y un programa de estudios muy completo.",
      photo: "./assets/social-proof/gabrielrodriguez.jpeg"
    },
    {
      name: "Ananda Prato",
      role: "Ex alumna",
      quote: "Cuando recuerdo mi tiempo en el Mérici vienen a mí sentimientos de amor, orgullo, seguridad y la satisfacción de decir «Yo soy Mericista».",
      photo: "./assets/social-proof/anandaprato.jpg"
    },
    {
      name: "Víctor Figueredo",
      role: "Ex alumno",
      quote: "Años excelentes, donde crecí como persona y profesional. Mérici nos acogió y educó con amor y dedicación.",
      photo: "./assets/social-proof/victorfigueredo.jpeg"
    }
  ]
};
