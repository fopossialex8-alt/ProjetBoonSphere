
export enum UserRole {
  PUBLIC = 'PUBLIC',
  CONTRIBUTOR = 'CONTRIBUTOR',
  MODERATOR = 'MODERATOR',
  ADMIN = 'ADMIN'
}

export interface TermRecord {
  id: string;
  termeFr: string;
  termeNgiem: string;
  termeEn?: string;
  phonetique: string;
  domaine: string;
  sousDomaine: string;
  definition: string;
  sourceDefinition: string;
  synonymes: string;
  contexte: string;
  notesLinguistiques?: string;
  variantesRegionales?: string;
  genreNombre?: string;
  auteur: string;
  dateCreation: string;
  statut: 'en_attente' | 'valide' | 'rejete';
  imageUrl: string;
  idFiche: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isQualified: boolean;
  score: number;
  cauris: number;
  level: number;
  completedStages: number[];
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  completed: boolean;
  villageName: string;
}
