
export interface Asset {
  type: 'image' | 'slide';
  url: string;
  label: string;
}

export interface Experience {
  company: string;
  location: string;
  title: string;
  period: string;
  points: string[];
  assets?: Asset[];
}

export interface Project {
  name: string;
  award?: string;
  period: string;
  points: string[];
  assets?: Asset[];
}

export interface Education {
  school: string;
  degree: string;
  period: string;
  location: string;
}

export interface ResumeData {
  name: string;
  email: string;
  phone: string;
  location: string;
  profilePicture?: string;
  summary: string;
  professionalExperience: Experience[];
  earlyCareerExperience: Experience[];
  projects: Project[];
  education: Education[];
  skills: {
    core: string[];
    tools: string[];
    languages: string[];
    certifications: string[];
  };
  interests: string[];
}
