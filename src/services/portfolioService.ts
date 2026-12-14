import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { DEFAULT_PROJECTS } from '../data/portfolioData';
import type {
  ClientInquiry,
  InquiryStatus,
  InquiryType,
  PortfolioProject,
  ProjectCategory,
} from '../types/portfolio';

function toValidSlug(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_\-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return cleaned || `item-${Date.now()}`;
}

function mapProjectDoc(id: string, data: Record<string, unknown>): PortfolioProject {
  const validCategories: ProjectCategory[] = [
    'software',
    'commercial',
    'prototype',
    'venture',
  ];
  const category = validCategories.includes(data.category as ProjectCategory)
    ? (data.category as ProjectCategory)
    : 'software';

  return {
    id,
    title: typeof data.title === 'string' ? data.title : 'Untitled Project',
    category,
    summary: typeof data.summary === 'string' ? data.summary : '',
    description: typeof data.description === 'string' ? data.description : '',
    role: typeof data.role === 'string' ? data.role : 'Developer',
    focus: typeof data.focus === 'string' ? data.focus : 'Engineering',
    stack: Array.isArray(data.stack)
      ? data.stack.filter((s): s is string => typeof s === 'string').slice(0, 8)
      : ['Web'],
    status: typeof data.status === 'string' ? data.status : 'Shipped',
    year: typeof data.year === 'string' ? data.year : '2026',
    liveUrl: typeof data.liveUrl === 'string' ? data.liveUrl : '',
    repoUrl: typeof data.repoUrl === 'string' ? data.repoUrl : '',
    imageUrl: typeof data.imageUrl === 'string' ? data.imageUrl : '',
    featured: Boolean(data.featured),
    published: data.published !== false,
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 99,
    source: 'firestore',
  };
}

function mapInquiryDoc(id: string, data: Record<string, unknown>): ClientInquiry {
  const created =
    data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
  const updated =
    data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : created;

  return {
    id,
    senderUid: typeof data.senderUid === 'string' ? data.senderUid : '',
    senderName: typeof data.senderName === 'string' ? data.senderName : '',
    senderEmail: typeof data.senderEmail === 'string' ? data.senderEmail : '',
    organization:
      typeof data.organization === 'string' ? data.organization : '',
    inquiryType: (typeof data.inquiryType === 'string'
      ? data.inquiryType
      : 'general') as InquiryType,
    message: typeof data.message === 'string' ? data.message : '',
    status: (typeof data.status === 'string'
      ? data.status
      : 'new') as InquiryStatus,
    adminNote: typeof data.adminNote === 'string' ? data.adminNote : '',
    createdAtMs: created,
    updatedAtMs: updated,
  };
}

export async function fetchPublishedProjects(): Promise<PortfolioProject[]> {
  const path = 'projects';
  try {
    const q = query(
      collection(db, path),
      where('published', '==', true),
      limit(50)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return [];
    }
    const items = snap.docs.map((d) =>
      mapProjectDoc(d.id, d.data() as Record<string, unknown>)
    );
    return items.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllProjectsAdmin(): Promise<PortfolioProject[]> {
  const path = 'projects';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    const items = snap.docs.map((d) =>
      mapProjectDoc(d.id, d.data() as Record<string, unknown>)
    );
    return items.sort((a, b) => a.sortOrder - b.sortOrder);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function seedDefaultProjectsToFirestore(): Promise<void> {
  const path = 'projects';
  try {
    const batch = writeBatch(db);
    DEFAULT_PROJECTS.forEach((proj) => {
      const ref = doc(db, path, toValidSlug(proj.id));
      batch.set(ref, {
        title: proj.title.slice(0, 120),
        category: proj.category,
        summary: proj.summary.slice(0, 360),
        description: proj.description.slice(0, 1200),
        role: proj.role.slice(0, 80),
        focus: proj.focus.slice(0, 100),
        stack: proj.stack.slice(0, 8).map((s) => s.slice(0, 40)),
        status: proj.status.slice(0, 40),
        year: proj.year.slice(0, 20),
        liveUrl: proj.liveUrl.slice(0, 300),
        repoUrl: proj.repoUrl.slice(0, 300),
        imageUrl: proj.imageUrl.slice(0, 500),
        featured: proj.featured,
        published: proj.published,
        sortOrder: proj.sortOrder,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export interface SaveProjectInput {
  id?: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  role: string;
  focus: string;
  stack: string[];
  status: string;
  year: string;
  liveUrl: string;
  repoUrl: string;
  imageUrl: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  isNew: boolean;
}

export async function saveProjectToFirestore(
  input: SaveProjectInput
): Promise<string> {
  const projectId = toValidSlug(input.id || input.title);
  const path = `projects/${projectId}`;
  const cleanStack = input.stack
    .map((s) => s.trim().slice(0, 40))
    .filter(Boolean)
    .slice(0, 8);

  if (cleanStack.length === 0) {
    cleanStack.push('Web Development');
  }

  try {
    const docRef = doc(db, 'projects', projectId);
    if (input.isNew) {
      await setDoc(docRef, {
        title: input.title.trim().slice(0, 120),
        category: input.category,
        summary: input.summary.trim().slice(0, 360),
        description: input.description.trim().slice(0, 1200),
        role: input.role.trim().slice(0, 80),
        focus: input.focus.trim().slice(0, 100),
        stack: cleanStack,
        status: input.status.trim().slice(0, 40),
        year: input.year.trim().slice(0, 20),
        liveUrl: input.liveUrl.trim().slice(0, 300),
        repoUrl: input.repoUrl.trim().slice(0, 300),
        imageUrl: input.imageUrl.trim().slice(0, 500),
        featured: input.featured,
        published: input.published,
        sortOrder: Number.isFinite(input.sortOrder) ? input.sortOrder : 10,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(docRef, {
        title: input.title.trim().slice(0, 120),
        category: input.category,
        summary: input.summary.trim().slice(0, 360),
        description: input.description.trim().slice(0, 1200),
        role: input.role.trim().slice(0, 80),
        focus: input.focus.trim().slice(0, 100),
        stack: cleanStack,
        status: input.status.trim().slice(0, 40),
        year: input.year.trim().slice(0, 20),
        liveUrl: input.liveUrl.trim().slice(0, 300),
        repoUrl: input.repoUrl.trim().slice(0, 300),
        imageUrl: input.imageUrl.trim().slice(0, 500),
        featured: input.featured,
        published: input.published,
        sortOrder: Number.isFinite(input.sortOrder) ? input.sortOrder : 10,
        updatedAt: serverTimestamp(),
      });
    }
    return projectId;
  } catch (error) {
    handleFirestoreError(
      error,
      input.isNew ? OperationType.CREATE : OperationType.UPDATE,
      path
    );
  }
}

export async function deleteProjectFromFirestore(
  projectId: string
): Promise<void> {
  const path = `projects/${projectId}`;
  try {
    await deleteDoc(doc(db, 'projects', projectId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export interface SubmitInquiryInput {
  senderUid: string;
  senderName: string;
  senderEmail: string;
  organization: string;
  inquiryType: InquiryType;
  message: string;
}

export async function submitInquiryToFirestore(
  input: SubmitInquiryInput
): Promise<string> {
  const inquiryId = `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const path = `inquiries/${inquiryId}`;

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), {
      senderUid: input.senderUid,
      senderName: input.senderName.trim().slice(0, 100),
      senderEmail: input.senderEmail.trim().slice(0, 160),
      organization: input.organization.trim().slice(0, 120),
      inquiryType: input.inquiryType,
      message: input.message.trim().slice(0, 2000),
      status: 'new',
      adminNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return inquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserInquiries(
  uid: string
): Promise<ClientInquiry[]> {
  const path = 'inquiries';
  try {
    const q = query(
      collection(db, path),
      where('senderUid', '==', uid),
      limit(25)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapInquiryDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllInquiriesAdmin(): Promise<ClientInquiry[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapInquiryDoc(d.id, d.data() as Record<string, unknown>))
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryAdmin(
  inquiryId: string,
  status: InquiryStatus,
  adminNote: string
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await updateDoc(doc(db, 'inquiries', inquiryId), {
      status,
      adminNote: adminNote.trim().slice(0, 1000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryFromFirestore(
  inquiryId: string
): Promise<void> {
  const path = `inquiries/${inquiryId}`;
  try {
    await deleteDoc(doc(db, 'inquiries', inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
