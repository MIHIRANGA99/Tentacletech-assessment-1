import { createAsyncThunk } from "@reduxjs/toolkit";
import githubApiInstance from "../../api/githubApi";

// Async thunk for API call
export const fetchGitRepos = createAsyncThunk(
    'gitRepo/fetchRepos',
    async (params?: { page?: number }) => {
        const { page = 1 } = params || {};
        const response = await githubApiInstance.get(`/search/repositories?q=created:%3E2024-07-15&sort=stars&order=desc&page=${page}`);
        if (!response.data) {
            throw new Error('Failed to fetch repositories');
        }
        
        return response;
    }
);