import { Job } from '../types';
import { hireOrbitApi } from './api';

export async function fetchLiveTechJobs(): Promise<Job[]> {
  try {
    const result = await hireOrbitApi.fetchLiveJobs();
    return result.addedJobs;
  } catch (error) {
    console.error('Error fetching live jobs via Django API:', error);
    return [];
  }
}
