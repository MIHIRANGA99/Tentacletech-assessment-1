import { createAsyncThunk } from "@reduxjs/toolkit";
import githubApiInstance from "../../api/githubApi";

// Async thunk for API call
export const fetchGitRepos = createAsyncThunk(
    'gitRepo/fetchRepos',
    async (params?: { page?: number, minDate?: string }) => {
        const { page = 1, minDate } = params || {};
        const response = await githubApiInstance.get(`/search/repositories?q=created:>${minDate || '2024-07-15'}&sort=stars&order=desc&page=${page}`);
        if (!response.data) {
            throw new Error('Failed to fetch repositories');
        }
        
        return response;
    }
);