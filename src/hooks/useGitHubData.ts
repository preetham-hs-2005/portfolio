import { useQuery } from '@tanstack/react-query';

const GITHUB_USERNAME = 'preetham-hs-2005';

export const useGitHubData = () => {
  const { data: profile, isLoading: isProfileLoading } = useQuery({
    queryKey: ['github-profile'],
    queryFn: async () => {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
      if (!res.ok) throw new Error('Failed to fetch profile');
      return res.json();
    },
  });

  const { data: repos, isLoading: isReposLoading } = useQuery({
    queryKey: ['github-repos'],
    queryFn: async () => {
      const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
      if (!res.ok) throw new Error('Failed to fetch repos');
      return res.json();
    },
  });

  return {
    profile,
    repos,
    isLoading: isProfileLoading || isReposLoading,
  };
};
