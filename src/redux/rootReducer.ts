import { combineReducers } from "@reduxjs/toolkit";
import gitRepoReduser from './slices/gitRepoSlice';

export const rootReducer = combineReducers({
    gitRepo: gitRepoReduser,
})