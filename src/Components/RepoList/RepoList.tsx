import React from 'react'
import { IGitRepoType } from '../../types/gitRepoTypes'
import RepoItem from '../RepoItem/RepoItem'

type Props = {
    repoList: IGitRepoType[]
}

const RepoList = (props: Props) => {
  return (
    <div>
        {props.repoList.map((repo, index) => (
            <RepoItem key={index} avatarUrl={repo.avatarUrl} description={repo.decription} name={repo.name} noOfStars={repo.stars} username={repo.username} />
        ))}
    </div>
  )
}

export default RepoList