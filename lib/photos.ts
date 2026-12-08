import type { Lang } from "@/lib/types"

export type PhotoGroup = "house" | "garden" | "island"

export type Photo = {
  src: string
  group: PhotoGroup
  alt: Record<Lang, string>
}

export const photos: Photo[] = [
  {
    src: "/photos/01-cabana.jpg",
    group: "house",
    alt: {
      es: "La cabaña bajo las hojas de plátano, con teja y hamaca en el porche",
      en: "The cabin under banana leaves, with a tiled roof and a hammock on the porch",
    },
  },
  {
    src: "/photos/02-bed.jpg",
    group: "house",
    alt: {
      es: "La cama con mosquitero, sábanas blancas y un ventilador",
      en: "The bed with a mosquito net, white sheets and a fan",
    },
  },
  {
    src: "/photos/03-kamer.jpg",
    group: "house",
    alt: {
      es: "La habitación: paredes de bambú, cortinas de lino y suelo rojo",
      en: "The bedroom: bamboo walls, linen curtains and a red floor",
    },
  },
  {
    src: "/photos/04-tuin-tafel.jpg",
    group: "garden",
    alt: {
      es: "Mesa de madera y sillas tejidas en el jardín, con bananos encima",
      en: "A wooden table and woven chairs in the garden, with bananas overhead",
    },
  },
  {
    src: "/photos/05-veranda.jpg",
    group: "house",
    alt: {
      es: "El porche de suelo rojo, postes de madera y una hamaca al fondo",
      en: "The porch with a red floor, wooden posts and a hammock beyond",
    },
  },
  {
    src: "/photos/06-meer.jpg",
    group: "island",
    alt: {
      es: "El lago y un volcán, vistos desde la caminata sobre el bosque",
      en: "The lake and a volcano, seen from the hike above the forest",
    },
  },
  {
    src: "/photos/07-pad.jpg",
    group: "island",
    alt: {
      es: "Dos caminantes y perros en un sendero junto al agua, entre la niebla",
      en: "Two hikers and dogs on a path beside the water, in the mist",
    },
  },
  {
    src: "/photos/08-tuin.jpg",
    group: "garden",
    alt: {
      es: "El sendero del jardín entre helechos, bananos y una cerca de paja",
      en: "The garden path among ferns, bananas and a thatch fence",
    },
  },
  {
    src: "/photos/09-bloem-rots.jpg",
    group: "garden",
    alt: {
      es: "Una flor morada entre las piedras, junto al suelo rojo del porche",
      en: "A purple flower among the stones by the red porch floor",
    },
  },
  {
    src: "/photos/10-kratermeer.jpg",
    group: "island",
    alt: {
      es: "La laguna del cráter en una cuenca verde, arriba en la caminata",
      en: "The crater lake in a green bowl, high on the hike",
    },
  },
  {
    src: "/photos/11-witte-bloemen.jpg",
    group: "garden",
    alt: {
      es: "Flores blancas al pie de un árbol, con la cabaña detrás",
      en: "White flowers at the foot of a tree, with the cabin behind",
    },
  },
  {
    src: "/photos/12-gele-bloem.jpg",
    group: "garden",
    alt: {
      es: "Una orquídea amarillo pálido entre las hojas del jardín",
      en: "A pale yellow orchid among the garden leaves",
    },
  },
  {
    src: "/photos/13-dier.jpg",
    group: "island",
    alt: {
      es: "Una salamandra sobre una piedra con musgo, en una caminata",
      en: "A salamander on a mossy stone during a hike",
    },
  },
  {
    src: "/photos/14-roze-bloem.jpg",
    group: "garden",
    alt: {
      es: "Una flor rosa con el centro naranja, entre hojas anchas",
      en: "A pink flower with an orange throat, among broad green leaves",
    },
  },
  {
    src: "/photos/15-banaanbloem.jpg",
    group: "garden",
    alt: {
      es: "Flores colgantes en amarillo y rojo, en el jardín de la casa",
      en: "Hanging yellow and red flowers in the garden of the house",
    },
  },
  {
    src: "/photos/16-zonsondergang.jpg",
    group: "island",
    alt: {
      es: "Atardecer sobre el lago, el sol justo detrás de la loma",
      en: "Sunset over the lake, the sun just behind the ridge",
    },
  },
  {
    src: "/photos/17-honden.jpg",
    group: "island",
    alt: {
      es: "Dos perros en el pasto, a la orilla nublada del lago",
      en: "Two dogs in the grass on the misty shore of the lake",
    },
  },
  {
    src: "/photos/18-kajak.jpg",
    group: "island",
    alt: {
      es: "La punta de un kayak en agua quieta, entre plantas y árboles",
      en: "The bow of a kayak on still water, among plants and trees",
    },
  },
  {
    src: "/photos/19-groep.jpg",
    group: "island",
    alt: {
      es: "Cuatro caminantes a la orilla de un lago entre la niebla",
      en: "Four hikers on the shore of a lake in the mist",
    },
  },
]
