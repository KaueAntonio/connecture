import { ICategorie } from "./interfaces";
import Cinema from "@/assets/pipoca.png";
import Mic from "@/assets/microfone.png";
import Museu from "@/assets/museu.png";
import Masc from "@/assets/masc.png";
import Esportes from "@/assets/esporte.png";
import Kinoplex from "@/assets/kinoplex.png";
import Cinemark from "@/assets/cinemark.png";
import Hillarious from "@/assets/hillarious.png";
import Masp from "@/assets/masp.jpg";
import Pina from "@/assets/pina.png";
import Uci from "@/assets/uci.png";

const categories: ICategorie[] = [
  {
    id: 1,
    name: "Cinemas",
    description: "",
    icon: Cinema.src,
    color: "#18A3F3",
  },
  {
    id: 2,
    name: "Teatros",
    description: "",
    icon: Masc.src,
    color: "#8D2CD9",
  },
  {
    id: 3,
    name: "Museus",
    description: "",
    icon: Museu.src,
    color: "#F5CD39",
  },
  {
    id: 4,
    name: "Standups",
    description: "",
    icon: Mic.src,
    color: "#3EB458",
  },
  {
    id: 5,
    name: "Esportes",
    description: "",
    icon: Esportes.src,
    color: "#F5280C",
  },
];

const institutions: ICategorie[] = [
  {
    id: 1,
    name: "Cinemark",
    description: "Park Shopping - Sao Caetano do Sul, SP",
    icon: Cinemark.src,
    color: "#F5280C",
    rate: 4
  },
  {
    id: 2,
    name: "Hillarious",
    description: "Av Salim Farah Maluf - Sao Paulo, SP",
    icon: Hillarious.src,
    color: "#ffff32",
    rate: 2
  },
  {
    id: 3,
    name: "MASP",
    description: "Av Paulista - Sao Paulo, SP",
    icon: Masp.src,
    color: "#ffffff",
    rate: 3
  },
  {
    id: 4,
    name: "Pinapoteca",
    description: "Luz - Sao Paulo, SP",
    icon: Pina.src,
    color: "#ffffff",
    rate: 4
  },
  {
    id: 5,
    name: "UCI",
    description: "Shopping ABC - Santo Andre",
    icon: Uci.src,
    color: "#218dcc",
    rate: 3
  },
  {
    id: 6,
    name: "Kinoplex",
    description: "Grand Plaza - Santo Andre, SP",
    icon: Kinoplex.src,
    color: "#d08419",
    rate: 1
  },
];

export { categories, institutions };
