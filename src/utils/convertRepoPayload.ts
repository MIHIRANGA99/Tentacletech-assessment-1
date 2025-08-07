import { IGitRepoType } from "../types/gitRepoTypes";

const convertRepoPayload = (payload: any): IGitRepoType[] => {
    const convertedPayload: IGitRepoType[] = payload.map((item: any) => {
        return({
            name: item.name,
            decription: item.description,
            stars: item.stargazers_count,
            username: item.owner?.login,
            avatarUrl: item.owner?.avatar_url,
        })
    });

    return convertedPayload.filter((item) => item.avatarUrl || item.decription || item.name || item.stars || item.username);
};

export default convertRepoPayload;