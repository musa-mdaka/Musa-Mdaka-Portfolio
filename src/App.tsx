import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AboutAndExperienceSection } from './components/AboutAndExperienceSection';
import { AdminStudioModal } from './components/AdminStudioModal';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { DEFAULT_PROJECTS } from './data/portfolioData';
import { auth, isOwnerUser, testFirestoreConnection } from './firebase';
import { useLenisGsap } from './hooks/useLenisGsap';
import { fetchPublishedProjects } from './services/portfolioService';
import type { PortfolioProject } from './types/portfolio';

function PortfolioApp() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [projects, setProjects] = useState<PortfolioProject[]>(DEFAULT_PROJECTS);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  useLenisGsap();

  const loadProjects = useCallback(async () => {
    setProjectsLoading(true);
    try {
      const firestoreProjects = await fetchPublishedProjects();
      if (firestoreProjects.length > 0) {
        setProjects(firestoreProjects);
      } else {
        setProjects(DEFAULT_PROJECTS);
      }
    } catch {
      setProjects(DEFAULT_PROJECTS);
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    void testFirestoreConnection();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    void loadProjects();
    return unsubscribe;
  }, [loadProjects]);

  const isAdmin = isOwnerUser(user);

  return (
    <div className="min-h-screen bg-[#F6F5F2] text-[#111111]">
      <Navbar
        isAdmin={isAdmin}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main>
        <HeroSection />
        <ProjectsSection projects={projects} loading={projectsLoading} />
        <AboutAndExperienceSection />
        <CapabilitiesSection />
      </main>

      <ContactFooterSection
        user={user}
        authReady={authReady}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      {isAdmin && (
        <AdminStudioModal
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
          onProjectsUpdated={() => void loadProjects()}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioApp />
    </ErrorBoundary>
  );
}
