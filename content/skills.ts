export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: ["React", "Vue.js", "Bootstrap 5", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", "Express", "REST APIs", "n8n"],
  },
  {
    category: "Bases de datos",
    items: ["MySQL", "PostgreSQL"],
  },
  {
    category: "DevOps e infraestructura",
    items: ["VPS", "Docker", "Linux", "Google Cloud"],
  },
  {
    category: "Herramientas",
    items: ["Git", "GitHub", "Postman", "Scrum"],
  },
];
