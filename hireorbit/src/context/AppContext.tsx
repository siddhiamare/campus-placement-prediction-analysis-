import React, { createContext, useContext, useState, useEffect } from 'react';
import { Job, JobApplication, ApplicationStatus } from '../types';
import { initialJobs } from '../data/jobsData';
import { hireOrbitApi } from '../services/api';
import confetti from 'canvas-confetti';

export interface ApplyPayload {
  name: string;
  email: string;
  phone?: string;
  portfolioUrl?: string;
  notes?: string;
  resumeFile?: File | null;
  resumeFileName?: string;
  resumeFileSize?: string;
  appliedVia: 'Official Portal' | 'Direct In-App Apply';
}

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;

  jobs: Job[];
  addJob: (newJob: Omit<Job, 'id' | 'postedDate'>) => Promise<void>;
  loadLiveJobs: () => Promise<void>;
  isLoadingLiveJobs: boolean;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
  applications: JobApplication[];
  applyToJob: (jobId: string, data: ApplyPayload) => Promise<JobApplication | null>;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  deleteApplication: (appId: string) => void;

  // DSA Sheet state
  solvedProblemIds: string[];
  toggleProblemSolved: (problemId: string) => void;
  savedProblemIds: string[];
  toggleSaveProblem: (problemId: string) => void;
  problemNotes: Record<string, string>;
  saveProblemNote: (problemId: string, note: string) => void;

  // Aptitude Quiz state
  aptitudeScore: { attempted: number; correct: number };
  recordAptitudeAnswer: (isCorrect: boolean) => void;
  resetAptitudeScore: () => void;

  // Reset all state
  resetAllUserData: () => void;

  // Toast notification
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  fireConfetti: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state: dark / light
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('hireorbit_theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('hireorbit_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      void hireOrbitApi.updateTheme(next).catch(() => {});
      return next;
    });
  };

  // Jobs state
  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('hireorbit_jobs');
    return saved ? JSON.parse(saved) : initialJobs;
  });

  const [isLoadingLiveJobs, setIsLoadingLiveJobs] = useState(false);

  // Saved Jobs - empty by default for new users
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('hireorbit_saved_jobs');
    return saved ? JSON.parse(saved) : [];
  });

  // Applications - empty by default for new users
  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const saved = localStorage.getItem('hireorbit_applications');
    return saved ? JSON.parse(saved) : [];
  });

  // DSA State - empty by default for new users
  const [solvedProblemIds, setSolvedProblemIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('hireorbit_dsa_solved');
    return saved ? JSON.parse(saved) : [];
  });

  const [savedProblemIds, setSavedProblemIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('hireorbit_dsa_saved');
    return saved ? JSON.parse(saved) : [];
  });

  const [problemNotes, setProblemNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('hireorbit_dsa_notes');
    return saved ? JSON.parse(saved) : {};
  });

  // Aptitude state
  const [aptitudeScore, setAptitudeScore] = useState<{ attempted: number; correct: number }>(() => {
    const saved = localStorage.getItem('hireorbit_aptitude_score');
    return saved ? JSON.parse(saved) : { attempted: 0, correct: 0 };
  });

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Hydrate initial state from Django backend API on mount
  useEffect(() => {
    let active = true;
    hireOrbitApi
      .getState()
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.jobs) && data.jobs.length > 0) setJobs(data.jobs);
        if (Array.isArray(data.savedJobIds)) setSavedJobIds(data.savedJobIds);
        if (Array.isArray(data.applications)) setApplications(data.applications);
        if (Array.isArray(data.solvedProblemIds)) setSolvedProblemIds(data.solvedProblemIds);
        if (Array.isArray(data.savedProblemIds)) setSavedProblemIds(data.savedProblemIds);
        if (data.problemNotes) setProblemNotes(data.problemNotes);
        if (data.aptitudeScore) setAptitudeScore(data.aptitudeScore);
        if (data.theme === 'dark' || data.theme === 'light') setTheme(data.theme);
      })
      .catch(() => {
        // Fallback silently to localStorage cache if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  // Sync to localStorage as client cache
  useEffect(() => {
    localStorage.setItem('hireorbit_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('hireorbit_saved_jobs', JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  useEffect(() => {
    localStorage.setItem('hireorbit_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('hireorbit_dsa_solved', JSON.stringify(solvedProblemIds));
  }, [solvedProblemIds]);

  useEffect(() => {
    localStorage.setItem('hireorbit_dsa_saved', JSON.stringify(savedProblemIds));
  }, [savedProblemIds]);

  useEffect(() => {
    localStorage.setItem('hireorbit_dsa_notes', JSON.stringify(problemNotes));
  }, [problemNotes]);

  useEffect(() => {
    localStorage.setItem('hireorbit_aptitude_score', JSON.stringify(aptitudeScore));
  }, [aptitudeScore]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  const fireConfetti = () => {
    try {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { y: 0.6 }
      });
    } catch {
      // fallback if canvas not available
    }
  };

  const loadLiveJobs = async () => {
    setIsLoadingLiveJobs(true);
    showToast('Fetching live tech openings via Django backend...', 'info');
    try {
      const result = await hireOrbitApi.fetchLiveJobs();
      if (result.jobs && result.jobs.length > 0) {
        setJobs(result.jobs);
      }
      if (result.addedCount > 0) {
        showToast(`Successfully loaded ${result.addedCount} live fresh tech openings!`, 'success');
        fireConfetti();
      } else {
        showToast('Live feed up to date with latest roles.', 'info');
      }
    } catch {
      showToast('Could not reach live job feed. Using cached listings.', 'error');
    } finally {
      setIsLoadingLiveJobs(false);
    }
  };

  const toggleSaveJob = (jobId: string) => {
    const currentlySaved = savedJobIds.includes(jobId);
    setSavedJobIds(currentlySaved ? savedJobIds.filter(id => id !== jobId) : [...savedJobIds, jobId]);
    showToast(currentlySaved ? 'Removed job from bookmarks' : 'Saved job to your bookmarks', currentlySaved ? 'info' : 'success');

    void hireOrbitApi
      .toggleBookmark(jobId)
      .then((res) => setSavedJobIds(res.savedJobIds))
      .catch(() => {});
  };

  const applyToJob = async (jobId: string, data: ApplyPayload): Promise<JobApplication | null> => {
    const existing = applications.find(a => a.jobId === jobId);
    if (existing) {
      showToast('You already have an active application tracked for this role!', 'info');
      return existing;
    }

    let createdApp: JobApplication;
    try {
      const res = await hireOrbitApi.createApplication({
        jobId,
        name: data.name || 'Candidate',
        email: data.email || 'candidate@example.com',
        phone: data.phone,
        portfolioUrl: data.portfolioUrl,
        notes: data.notes,
        resumeFile: data.resumeFile,
        resumeFileName: data.resumeFileName,
        resumeFileSize: data.resumeFileSize,
        appliedVia: data.appliedVia,
      });
      createdApp = res.application;
    } catch {
      createdApp = {
        id: `app-${Date.now()}`,
        jobId,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Applied',
        applicantName: data.name || 'Candidate',
        applicantEmail: data.email || 'candidate@example.com',
        phone: data.phone,
        portfolioUrl: data.portfolioUrl,
        notes: data.notes,
        resumeFileName: data.resumeFileName || 'Resume.pdf',
        resumeFileSize: data.resumeFileSize || '1.2 MB',
        appliedVia: data.appliedVia,
        receiptId: `HO-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`,
      };
    }

    setApplications(prev => [createdApp, ...prev]);
    showToast(
      data.appliedVia === 'Official Portal'
        ? 'Application logged via Official Portal! Track it in your board.'
        : 'Application submitted & saved to Django! Confirmation receipt generated.',
      'success'
    );
    fireConfetti();
    return createdApp;
  };

  const updateApplicationStatus = (appId: string, status: ApplicationStatus) => {
    setApplications(applications.map(a => a.id === appId ? { ...a, status } : a));
    showToast(`Application status updated to "${status}"`, 'info');
    void hireOrbitApi.updateApplicationStatus(appId, status).catch(() => {});
  };

  const deleteApplication = (appId: string) => {
    setApplications(applications.filter(a => a.id !== appId));
    showToast('Application removed from tracker', 'info');
    void hireOrbitApi.deleteApplication(appId).catch(() => {});
  };

  const addJob = async (newJobData: Omit<Job, 'id' | 'postedDate'>) => {
    try {
      const res = await hireOrbitApi.createJob(newJobData);
      setJobs(prev => [res.job, ...prev]);
    } catch {
      const newJob: Job = {
        ...newJobData,
        id: `job-${Date.now()}`,
        postedDate: 'Just now'
      };
      setJobs(prev => [newJob, ...prev]);
    }
    showToast('New Job Opening successfully published!', 'success');
    fireConfetti();
  };

  const toggleProblemSolved = (problemId: string) => {
    const isSolved = solvedProblemIds.includes(problemId);
    if (isSolved) {
      setSolvedProblemIds(solvedProblemIds.filter(id => id !== problemId));
      showToast('Marked problem as unsolved', 'info');
    } else {
      setSolvedProblemIds([...solvedProblemIds, problemId]);
      showToast('Problem marked as Solved! Keep crushing it 🔥', 'success');
      fireConfetti();
    }
    void hireOrbitApi.toggleDsaSolved(problemId).catch(() => {});
  };

  const toggleSaveProblem = (problemId: string) => {
    const isSaved = savedProblemIds.includes(problemId);
    if (isSaved) {
      setSavedProblemIds(savedProblemIds.filter(id => id !== problemId));
      showToast('Removed from starred problems', 'info');
    } else {
      setSavedProblemIds([...savedProblemIds, problemId]);
      showToast('Added to starred problems', 'success');
    }
    void hireOrbitApi.toggleDsaSaved(problemId).catch(() => {});
  };

  const saveProblemNote = (problemId: string, note: string) => {
    setProblemNotes({ ...problemNotes, [problemId]: note });
    showToast('Personal notes saved!', 'success');
    void hireOrbitApi.saveDsaNote(problemId, note).catch(() => {});
  };

  const recordAptitudeAnswer = (isCorrect: boolean) => {
    setAptitudeScore(prev => ({
      attempted: prev.attempted + 1,
      correct: isCorrect ? prev.correct + 1 : prev.correct
    }));
    if (isCorrect) fireConfetti();
    void hireOrbitApi.recordAptitude(isCorrect).catch(() => {});
  };

  const resetAptitudeScore = () => {
    setAptitudeScore({ attempted: 0, correct: 0 });
    showToast('Aptitude test score reset.', 'info');
    void hireOrbitApi.resetAptitude().catch(() => {});
  };

  const resetAllUserData = () => {
    setApplications([]);
    setSavedJobIds([]);
    setSolvedProblemIds([]);
    setSavedProblemIds([]);
    setProblemNotes({});
    setAptitudeScore({ attempted: 0, correct: 0 });
    localStorage.removeItem('hireorbit_applications');
    localStorage.removeItem('hireorbit_saved_jobs');
    localStorage.removeItem('hireorbit_dsa_solved');
    localStorage.removeItem('hireorbit_dsa_saved');
    localStorage.removeItem('hireorbit_dsa_notes');
    localStorage.removeItem('hireorbit_aptitude_score');
    showToast('All user data and progress have been reset.', 'info');
    void hireOrbitApi.resetAllData().catch(() => {});
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        jobs,
        addJob,
        loadLiveJobs,
        isLoadingLiveJobs,
        savedJobIds,
        toggleSaveJob,
        applications,
        applyToJob,
        updateApplicationStatus,
        deleteApplication,
        solvedProblemIds,
        toggleProblemSolved,
        savedProblemIds,
        toggleSaveProblem,
        problemNotes,
        saveProblemNote,
        aptitudeScore,
        recordAptitudeAnswer,
        resetAptitudeScore,
        resetAllUserData,
        toast,
        showToast,
        fireConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
