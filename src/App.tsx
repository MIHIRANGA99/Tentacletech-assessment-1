import React, { useCallback, useEffect } from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import { RootState, useDispatch, useSelector } from "./redux/store";
import { fetchGitRepos } from "./redux/asyncThunks/gitRepoThunk";
import RepoList from "./Components/RepoList/RepoList";
import convertRepoPayload from "./utils/convertRepoPayload";
import Loading from "./Components/Loader/Loading";
import { getNextPage } from "./redux/slices/gitRepoSlice";
import Error from "./Components/Error/Error";
import useLazyLoading from "./hooks/useLazyLoading";

function App() {
  const dispatch = useDispatch();
  const { errors, isLoading, items, page } = useSelector(
    (state: RootState) => state.gitRepo
  );

  const fetchRepos = useCallback(
    (page: number) => {
      dispatch(fetchGitRepos({ page }));
    },
    [dispatch]
  );

  useLazyLoading(() => {
    if (!isLoading) {
      dispatch(getNextPage())
    }
  }, isLoading)

  useEffect(() => {
    fetchRepos(page);
  }, [page, fetchRepos]);

  return (
    <div>
      {errors && <Error message={errors} />}
      <Loading isLoading = {isLoading} />
      <Header name="Trending Repos" />
      <RepoList repoList={convertRepoPayload(items)} />
    </div>
  );
}

export default App;
