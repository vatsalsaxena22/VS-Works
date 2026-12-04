
import { Globe2, Lightbulb, Smartphone, type LucideIcon } from "lucide-react";

export const services: {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
}[] = [
  {
    title: "Web Development",
    description:
      "Fast, polished websites and online stores that tell your story, earn trust, and turn visitors into customers.",
    icon: Globe2,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Developer working on a website at a desktop workstation",
  },
  {
    title: "App Development",
    description:
      "Custom web and mobile applications that simplify workflows and help your business serve customers better.",
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Modern smartphone representing mobile application development",
  },
  {
    title: "Technical Consultancy",
    description:
      "Straightforward advice on technology, architecture, and digital priorities-so you can make confident decisions.",
    icon: Lightbulb,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Technology planning and professional business consultation",
  },
];
