export interface EducationItem {
  id: number;
  degree: string;
  period: string;
  institution: string;
  location: string;
  level: string;
}

export const educationData: EducationItem[] = [
  {
    id: 1,
    degree: "Master in Computer Science",
    period: "2018 - 2020",
    institution: "University of Arid Agriculture, Rawalpindi",
    location: "Rawalpindi, Pakistan",
    level: "Graduate Degree",
  },
  {
    id: 2,
    degree: "Bachelor in Commerce",
    period: "2013 - 2015",
    institution: "University of Punjab, Kharian",
    location: "Kharian, Gujrat",
    level: "Undergraduate Degree",
  },
  {
    id: 3,
    degree: "Secondary Education",
    period: "2011 - 2013",
    institution: "Darul Salam, Kharian",
    location: "Kharian, Gujrat",
    level: "Foundation",
  },
];
