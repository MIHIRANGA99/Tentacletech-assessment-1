import { createSlice } from "@reduxjs/toolkit";
import { IGitRepoState } from "../../types/gitRepoTypes";
import { fetchGitRepos } from "../asyncThunks/gitRepoThunk";

const initialState: IGitRepoState = {
    isLoading: false,
    items: [],
    page: 1,
    errors: null,
}

export const gitRepoSlice = createSlice({
    name: 'gitRepo',
    initialState,
    reducers: {
        getNextPage: ( state ) => {
            state.page += 1;
        },
    },
    extraReducers: ( builder ) => {
        builder
            .addCase(fetchGitRepos.pending, ( state ) => {
                state.isLoading = true;
                state.errors = null
            })
            .addCase(fetchGitRepos.fulfilled, ( state, action ) => {
                state.isLoading = false;
                state.items = [...state.items, ...action.payload.data.items];
            })
            .addCase(fetchGitRepos.rejected, (state, action) => {
                state.isLoading = false;
                state.errors = action.error.message || 'Failed to fetch repositories';
            });
    }
});

export const { getNextPage } = gitRepoSlice.actions;

export default gitRepoSlice.reducer;