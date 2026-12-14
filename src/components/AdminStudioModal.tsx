import React, { useEffect, useState } from 'react';
import { Plus, Trash2, UploadCloud, X } from 'lucide-react';
import {
  deleteInquiryFromFirestore,
  deleteProjectFromFirestore,
  fetchAllInquiriesAdmin,
  fetchAllProjectsAdmin,
  saveProjectToFirestore,
  seedDefaultProjectsToFirestore,
  updateInquiryAdmin,
} from '../services/portfolioService';
import type {
  ClientInquiry,
  InquiryStatus,
  PortfolioProject,
  ProjectCategory,
} from '../types/portfolio';

interface AdminStudioModalProps {
  open: boolean;
  onClose: () => void;
  onProjectsUpdated: () => void;
}

const EMPTY_FORM = {
  id: '',
  title: '',
  category: 'software' as ProjectCategory,
  summary: '',
  description: '',
  role: 'Lead Developer',
  focus: 'Full-Stack Delivery',
  stackText: 'TypeScript, React, Firebase',
  status: 'Shipped',
  year: '2026',
  liveUrl: '',
  repoUrl: 'https://github.com/musa-mdaka',
  imageUrl: '/src/assets/images/project_enactus_hub_1797245758606.jpg',
  featured: false,
  published: true,
  sortOrder: 10,
  isNew: true,
};

export const AdminStudioModal: React.FC<AdminStudioModalProps> = ({
  open,
  onClose,
  onProjectsUpdated,
}) => {
  const [activeTab, setActiveTab] = useState<'inquiries' | 'projects'>(
    'inquiries'
  );
  const [inquiries, setInquiries] = useState<ClientInquiry[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [editingForm, setEditingForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);

  const loadAdminData = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const [inqList, projList] = await Promise.all([
        fetchAllInquiriesAdmin(),
        fetchAllProjectsAdmin(),
      ]);
      setInquiries(inqList);
      setProjects(projList);
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? error.message
          : 'Failed to load admin records.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    void loadAdminData();
  }, [open]);

  if (!open) return null;

  const handleSeedProjects = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      await seedDefaultProjectsToFirestore();
      await loadAdminData();
      onProjectsUpdated();
      setFeedback('Default portfolio projects synced to Firestore.');
    } catch (error) {
      setFeedback(
        error instanceof Error ? error.message : 'Unable to sync projects.'
      );
      setLoading(false);
    }
  };

  const handleSaveProject = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setFeedback(null);
    try {
      await saveProjectToFirestore({
        id: editingForm.id || undefined,
        title: editingForm.title,
        category: editingForm.category,
        summary: editingForm.summary,
        description: editingForm.description,
        role: editingForm.role,
        focus: editingForm.focus,
        stack: editingForm.stackText.split(','),
        status: editingForm.status,
        year: editingForm.year,
        liveUrl: editingForm.liveUrl,
        repoUrl: editingForm.repoUrl,
        imageUrl: editingForm.imageUrl,
        featured: editingForm.featured,
        published: editingForm.published,
        sortOrder: Number(editingForm.sortOrder) || 10,
        isNew: editingForm.isNew,
      });
      setShowForm(false);
      setEditingForm(EMPTY_FORM);
      await loadAdminData();
      onProjectsUpdated();
      setFeedback('Project saved to Firestore.');
    } catch (error) {
      setFeedback(
        error instanceof Error ? error.message : 'Unable to save project.'
      );
      setLoading(false);
    }
  };

  const handleEditProject = (proj: PortfolioProject) => {
    setEditingForm({
      id: proj.id,
      title: proj.title,
      category: proj.category,
      summary: proj.summary,
      description: proj.description,
      role: proj.role,
      focus: proj.focus,
      stackText: proj.stack.join(', '),
      status: proj.status,
      year: proj.year,
      liveUrl: proj.liveUrl,
      repoUrl: proj.repoUrl,
      imageUrl: proj.imageUrl,
      featured: proj.featured,
      published: proj.published,
      sortOrder: proj.sortOrder,
      isNew: false,
    });
    setShowForm(true);
  };

  const handleDeleteProject = async (id: string) => {
    setLoading(true);
    try {
      await deleteProjectFromFirestore(id);
      await loadAdminData();
      onProjectsUpdated();
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateInquiry = async (
    inq: ClientInquiry,
    status: InquiryStatus,
    adminNote: string
  ) => {
    setLoading(true);
    try {
      await updateInquiryAdmin(inq.id, status, adminNote);
      await loadAdminData();
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    setLoading(true);
    try {
      await deleteInquiryFromFirestore(id);
      await loadAdminData();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-admin-title"
      onClick={onClose}
    >
      <div
        className="bg-[#F6F5F2] text-[#111111] max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-black/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#F6F5F2]/95 backdrop-blur-md px-6 lg:px-8 py-4 border-b border-black/10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2
              id="studio-admin-title"
              className="font-display text-xl font-semibold"
            >
              Skyframe Studio Admin
            </h2>
            <p className="font-mono text-xs text-[#52525B]">
              Manage Firestore inquiries and live portfolio works
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-[#ECEAE4] rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === 'inquiries'
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#52525B]'
                }`}
              >
                Inquiries ({inquiries.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('projects')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  activeTab === 'projects'
                    ? 'bg-white text-[#111111] shadow-xs'
                    : 'text-[#52525B]'
                }`}
              >
                Projects ({projects.length})
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close studio admin"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#ECEAE4] hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-6 lg:p-8 space-y-6">
          {feedback && (
            <div className="px-4 py-3 rounded-lg bg-white border border-black/10 text-xs font-medium text-[#111111]">
              {feedback}
            </div>
          )}

          {activeTab === 'inquiries' ? (
            inquiries.length === 0 ? (
              <div className="p-10 rounded-xl bg-white border border-black/8 text-center">
                <p className="font-display text-lg font-medium mb-1">
                  No inquiries yet
                </p>
                <p className="text-sm text-[#52525B]">
                  Verified inquiries submitted from the portfolio footer will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-5 rounded-xl bg-white border border-black/8 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="font-display text-lg font-semibold">
                          {inq.senderName}{' '}
                          <span className="font-mono text-xs text-[#52525B] font-normal">
                            · {inq.senderEmail}
                          </span>
                        </div>
                        <div className="font-mono text-xs text-[#52525B] mt-0.5">
                          {inq.inquiryType}
                          {inq.organization ? ` · ${inq.organization}` : ''} ·{' '}
                          {new Date(inq.createdAtMs).toLocaleString()}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          aria-label="Inquiry status"
                          value={inq.status}
                          disabled={loading}
                          onChange={(e) =>
                            void handleUpdateInquiry(
                              inq,
                              e.target.value as InquiryStatus,
                              inq.adminNote
                            )
                          }
                          className="px-3 py-1.5 text-xs font-medium bg-[#ECEAE4] rounded-md border border-black/10"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="replied">Replied</option>
                          <option value="archived">Archived</option>
                        </select>

                        <button
                          type="button"
                          onClick={() => void handleDeleteInquiry(inq.id)}
                          aria-label="Delete inquiry"
                          className="p-2 text-[#52525B] hover:text-red-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <p className="text-sm text-[#111111] leading-relaxed">
                      {inq.message}
                    </p>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingForm(EMPTY_FORM);
                      setShowForm(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#111111] text-white rounded-lg hover:bg-[#FF4D00] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Add Project</span>
                  </button>

                  {projects.length === 0 && (
                    <button
                      type="button"
                      disabled={loading}
                      onClick={handleSeedProjects}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#FF4D00] text-white rounded-lg hover:bg-[#111111] transition-colors cursor-pointer"
                    >
                      <UploadCloud className="w-4 h-4" aria-hidden="true" />
                      <span>Sync Bundled Projects to Firestore</span>
                    </button>
                  )}
                </div>
              </div>

              {showForm && (
                <form
                  onSubmit={handleSaveProject}
                  className="p-6 rounded-xl bg-white border border-black/10 space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      placeholder="Project Title"
                      value={editingForm.title}
                      onChange={(e) =>
                        setEditingForm((f) => ({ ...f, title: e.target.value }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />

                    <select
                      value={editingForm.category}
                      onChange={(e) =>
                        setEditingForm((f) => ({
                          ...f,
                          category: e.target.value as ProjectCategory,
                        }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    >
                      <option value="software">Software &amp; Mobile</option>
                      <option value="commercial">Commercial Build</option>
                      <option value="prototype">System Prototype</option>
                      <option value="venture">Campus Venture</option>
                    </select>
                  </div>

                  <input
                    type="text"
                    required
                    minLength={10}
                    maxLength={360}
                    placeholder="Concise Summary (10-360 chars)"
                    value={editingForm.summary}
                    onChange={(e) =>
                      setEditingForm((f) => ({ ...f, summary: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                  />

                  <textarea
                    rows={3}
                    required
                    minLength={10}
                    maxLength={1200}
                    placeholder="Detailed Case Study Description"
                    value={editingForm.description}
                    onChange={(e) =>
                      setEditingForm((f) => ({
                        ...f,
                        description: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <input
                      type="text"
                      required
                      maxLength={80}
                      placeholder="Role"
                      value={editingForm.role}
                      onChange={(e) =>
                        setEditingForm((f) => ({ ...f, role: e.target.value }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Focus"
                      value={editingForm.focus}
                      onChange={(e) =>
                        setEditingForm((f) => ({ ...f, focus: e.target.value }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      maxLength={40}
                      placeholder="Status"
                      value={editingForm.status}
                      onChange={(e) =>
                        setEditingForm((f) => ({ ...f, status: e.target.value }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      maxLength={20}
                      placeholder="Year"
                      value={editingForm.year}
                      onChange={(e) =>
                        setEditingForm((f) => ({ ...f, year: e.target.value }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Stack (comma separated, max 8)"
                      value={editingForm.stackText}
                      onChange={(e) =>
                        setEditingForm((f) => ({
                          ...f,
                          stackText: e.target.value,
                        }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />
                    <input
                      type="url"
                      placeholder="Live URL (optional)"
                      value={editingForm.liveUrl}
                      onChange={(e) =>
                        setEditingForm((f) => ({ ...f, liveUrl: e.target.value }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Image Path or URL"
                      value={editingForm.imageUrl}
                      onChange={(e) =>
                        setEditingForm((f) => ({
                          ...f,
                          imageUrl: e.target.value,
                        }))
                      }
                      className="px-3.5 py-2 text-sm border border-black/15 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex items-center gap-6 text-xs font-medium">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingForm.featured}
                          onChange={(e) =>
                            setEditingForm((f) => ({
                              ...f,
                              featured: e.target.checked,
                            }))
                          }
                        />
                        <span>Featured</span>
                      </label>

                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingForm.published}
                          onChange={(e) =>
                            setEditingForm((f) => ({
                              ...f,
                              published: e.target.checked,
                            }))
                          }
                        />
                        <span>Published</span>
                      </label>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="px-4 py-2 text-xs font-medium bg-[#ECEAE4] rounded-lg cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={loading}
                        className="px-4 py-2 text-xs font-semibold bg-[#FF4D00] text-white rounded-lg cursor-pointer"
                      >
                        Save Project
                      </button>
                    </div>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {projects.map((proj) => (
                  <div
                    key={proj.id}
                    className="p-4 rounded-xl bg-white border border-black/8 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-display text-base font-semibold">
                        {proj.title}
                      </div>
                      <div className="font-mono text-xs text-[#52525B]">
                        {proj.category} · {proj.status} · Order {proj.sortOrder}{' '}
                        · {proj.published ? 'Published' : 'Draft'}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleEditProject(proj)}
                        className="px-3 py-1.5 text-xs font-medium bg-[#ECEAE4] rounded-md hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteProject(proj.id)}
                        aria-label={`Delete ${proj.title}`}
                        className="p-2 text-[#52525B] hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
