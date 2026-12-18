import {
  Users,
  Headphones,
  Smartphone,
  Building2,
  ShieldCheck,
} from "lucide-react";
import type pt from "./pt-BR";
export type Copybook = typeof pt;
export type Props = { t: Copybook };
export const git = "https://github.com/jonathanpestana",
  linkedin = "https://www.linkedin.com/in/jonathanpestana/",
  email = "jhoo.alves@hotmail.com";

export const ids = ["inicio", "projetos", "experiencia", "contato"] as const;
export function career(t: Copybook) {
  return [
    {
      id: "retail",
      icon: Users,
      name: t.service,
      date: "2012–2016 · 2018–2022",
      company: t.retail,
      text: t.retailText,
      tags: [t.inPerson, t.communication],
    },
    {
      id: "support",
      icon: Headphones,
      company: "CloudWalk",
      name: "Support Engineer I",
      date: t.supportDate,
      text: t.supportText,
      tags: ["Intercom", t.incidents],
    },
    {
      id: "mobile",
      icon: Smartphone,
      company: "CloudWalk",
      name: "Software Engineer I",
      date: t.mobileDate,
      text: t.mobileText,
      tags: ["Flutter", "Dart", "BLoC", "Git", "APIs"],
    },
  ];
}
export function projects(t: Copybook) {
  const infinite = "https://www.instagram.com/infinitepay/";
  return [
    {
      id: "cpf",
      name: "InfinitePay",
      topic: t.cpf,
      text: t.cpfText,
      url: infinite,
      icon: ShieldCheck,
    },
    {
      id: "cnpj",
      name: "InfinitePay",
      topic: t.cnpj,
      text: t.cnpjText,
      url: infinite,
      icon: Building2,
    },
    {
      id: "jim",
      name: "JIM.com",
      topic: t.jim,
      text: t.jimText,
      url: "https://www.instagram.com/chatwithjim/",
      icon: Smartphone,
    },
  ];
}
