import image7 from "../assets/images/image 7.png";
import diningImage from "../assets/images/image 106.png";
import livingImage from "../assets/images/image 100.png";
import bedroomImage from "../assets/images/image 101.png";

export const categories = [
  { name: "Dining", image: diningImage },
  { name: "Living", image: livingImage },
  { name: "Bedroom", image: bedroomImage },
];

export const inspirationSlides = [
  {
    id: 1,
    image: diningImage,
    alt: "Dining room with a wooden table and chairs",
    room: "01 — Dining Room",
    title: "A Place to Gather",
  },
  {
    id: 2,
    image: livingImage,
    alt: "Sofa with cushions and a textured rug",
    room: "02 — Living Room",
    title: "Put Your Feet Up",
  },
  {
    id: 3,
    image: bedroomImage,
    alt: "Bedroom corner with a plant and a wooden screen",
    room: "03 — Bedroom",
    title: "A Cozy Corner",
  },
  {
    id: 4,
    image: image7,
    alt: "Living room with a gray sofa and glass coffee table",
    room: "04 — Living Room",
    title: "Room to Relax",
  },
];
