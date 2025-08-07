import React, { useCallback, useEffect } from 'react'
import calculateBeforeNDays from '../utils/calculateBeforeNDays';
import { useSelector } from 'react-redux';
import { RootState, useDispatch } from '../redux/store';
import { fetchGitRepos } from '../redux/asyncThunks/gitRepoThunk';
import convertDateToString from '../utils/convertDateToString';
import useLazyLoading from '../hooks/useLazyLoading';
import { getNextPage } from '../redux/slices/gitRepoSlice';
import Error from '../Components/Error/Error';
import Loading from '../Components/Loader/Loading';
import Header from '../Components/Header/Header';
import RepoList from '../Components/RepoList/RepoList';
import convertRepoPayload from '../utils/convertRepoPayload';

type Props = {}

const Trending = (props: Props) => {
    const today = new Date();
  const tenDaysBefore = calculateBeforeNDays(today, 10);

  const dispatch = useDispatch();
  const { errors, isLoading, items, page } = useSelector(
    (state: RootState) => state.gitRepo
  );

  const fetchRepos = useCallback(
    (page: number) => {
      dispatch(fetchGitRepos({ page, minDate: convertDateToString(tenDaysBefore) }));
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
  )
}

export default Trending