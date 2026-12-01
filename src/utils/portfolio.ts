import type {
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SkillItem,
} from '../data/resumeData';

export type SkillFilter = 'all' | SkillCategory;
export type ProjectFilter = 'all' | ProjectCategory;

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function filterSkills(
  skills: SkillItem[],
  category: SkillFilter,
  query: string
): SkillItem[] {
  const normalizedQuery = query.trim().toLowerCase();

  return skills.filter((skill) => {
    const matchesCategory = category === 'all' || skill.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      skill.name.toLowerCase().includes(normalizedQuery) ||
      skill.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      skill.summary.toLowerCase().includes(normalizedQuery) ||
      skill.usedIn.some((item) => item.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function filterProjects(
  projects: ProjectItem[],
  filter: ProjectFilter
): ProjectItem[] {
  if (filter === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === filter);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues
): { isValid: boolean; errors: ContactFormErrors } {
  const errors: ContactFormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a message before sending.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  values: ContactFormValues
): string {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Hi Manan,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()} (${values.email.trim()})`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
