import { ApplicationStatus, Job, JobApplication } from '../types';

const API_BASE = '/api';

export interface BackendStateResponse {
  jobs: Job[];
  savedJobIds: string[];
  applications: JobApplication[];
  solvedProblemIds: string[];
  savedProblemIds: string[];
  problemNotes: Record<string, string>;
  aptitudeScore: { attempted: number; correct: number };
  theme: 'dark' | 'light';
}

export interface CreateApplicationPayload {
  jobId: string;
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

async function requestJson<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, options);
  if (!response.ok) {
    let detail = `Request failed with status ${response.status}`;
    try {
      const errBody = await response.json();
      if (errBody?.error) detail = errBody.error;
    } catch {
      // ignore non-json error bodies
    }
    throw new Error(detail);
  }
  return response.json() as Promise<T>;
}

export const hireOrbitApi = {
  getState: () => requestJson<BackendStateResponse>('/state/'),

  createJob: (newJob: Omit<Job, 'id' | 'postedDate'>) =>
    requestJson<{ job: Job }>('/jobs/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newJob),
    }),

  fetchLiveJobs: () =>
    requestJson<{ addedCount: number; addedJobs: Job[]; jobs: Job[] }>('/jobs/fetch-live/', {
      method: 'POST',
    }),

  toggleBookmark: (jobId: string) =>
    requestJson<{ saved: boolean; savedJobIds: string[] }>(`/jobs/${encodeURIComponent(jobId)}/bookmark/`, {
      method: 'POST',
    }),

  createApplication: (payload: CreateApplicationPayload) => {
    if (payload.resumeFile) {
      const formData = new FormData();
      formData.append('jobId', payload.jobId);
      formData.append('name', payload.name);
      formData.append('email', payload.email);
      formData.append('appliedVia', payload.appliedVia);
      if (payload.phone) formData.append('phone', payload.phone);
      if (payload.portfolioUrl) formData.append('portfolioUrl', payload.portfolioUrl);
      if (payload.notes) formData.append('notes', payload.notes);
      formData.append('resumeFile', payload.resumeFile);
      return requestJson<{ application: JobApplication }>('/applications/', {
        method: 'POST',
        body: formData,
      });
    }

    return requestJson<{ application: JobApplication }>('/applications/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jobId: payload.jobId,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        portfolioUrl: payload.portfolioUrl,
        notes: payload.notes,
        resumeFileName: payload.resumeFileName,
        resumeFileSize: payload.resumeFileSize,
        appliedVia: payload.appliedVia,
      }),
    });
  },

  updateApplicationStatus: (appId: string, status: ApplicationStatus) =>
    requestJson<{ application: JobApplication }>(`/applications/${encodeURIComponent(appId)}/`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    }),

  deleteApplication: (appId: string) =>
    requestJson<{ deleted: boolean; id: string }>(`/applications/${encodeURIComponent(appId)}/`, {
      method: 'DELETE',
    }),

  toggleDsaSolved: (problemId: string) =>
    requestJson<{ solved: boolean; solvedProblemIds: string[] }>('/progress/dsa/toggle-solved/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problemId }),
    }),

  toggleDsaSaved: (problemId: string) =>
    requestJson<{ saved: boolean; savedProblemIds: string[] }>('/progress/dsa/toggle-saved/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problemId }),
    }),

  saveDsaNote: (problemId: string, note: string) =>
    requestJson<{ problemNotes: Record<string, string> }>('/progress/dsa/note/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problemId, note }),
    }),

  recordAptitude: (isCorrect: boolean) =>
    requestJson<{ aptitudeScore: { attempted: number; correct: number } }>('/progress/aptitude/record/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isCorrect }),
    }),

  resetAptitude: () =>
    requestJson<{ aptitudeScore: { attempted: number; correct: number } }>('/progress/aptitude/reset/', {
      method: 'POST',
    }),

  updateTheme: (theme: 'dark' | 'light') =>
    requestJson<{ theme: 'dark' | 'light' }>('/progress/theme/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ theme }),
    }),

  resetAllData: () =>
    requestJson<{ reset: boolean }>('/reset/', {
      method: 'POST',
    }),
};
