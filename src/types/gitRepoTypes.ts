export type IGitRepoState = {
    isLoading: boolean;
    items: IGitRepoState[];
    page: number;
    errors: any
};

export type IGitRepoType = {
    name: string;
    decription: string;
    stars: number;
    username: string;
    avatarUrl: string;
}