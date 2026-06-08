/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ThemeMode = 'navy' | 'orange';

export interface KPIItem {
  id: string;
  value: string;
  label: string;
  sub: string;
  accent?: boolean;
}

export interface SkillItem {
  number: string;
  name: string;
  description: string;
}

export interface ExperienceItem {
  company: string;
  period: string;
  location: string;
  role: string;
  projects: {
    title: string;
    details: string;
  }[];
  tasksGroup: {
    title: string;
    items: string[];
  }[];
  equipments?: string[];
  brands?: string[];
  areas?: string[];
}

export interface SoftwareSkill {
  name: string;
  level: string;
  levelValue: number; // 0-100
}

export interface CertificateItem {
  date: string;
  title: string;
  issuer: string;
}

export interface InternshipItem {
  period: string;
  company: string;
  location: string;
  description: string;
}

