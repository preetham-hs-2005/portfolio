import React from 'react';
import { motion } from 'framer-motion';
import { useGitHubData } from '@/hooks/useGitHubData';
import { Github, Star, GitFork, Book, Code2, History, ExternalLink } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';
import { cn } from '@/lib/utils';

export const GitHub = () => {
  const { profile, repos, isLoading } = useGitHubData();

  return (
    <section id="github" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Profile Stats */}
          <div className="lg:col-span-1 space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
              >
                <Github className="w-4 h-4" />
                Live Analytics
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl font-display font-bold tracking-tighter"
              >
                GITHUB <span className="text-primary italic">ACTIVITY</span>
              </motion.h2>
            </div>

            {isLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-24 w-full bg-white/5 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : profile && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="glass-card p-8 rounded-3xl border-white/5 space-y-8"
              >
                <div className="flex items-center gap-4">
                  <img src={profile.avatar_url} alt="GitHub Avatar" className="w-20 h-20 rounded-full border-2 border-primary/20 p-1" />
                  <div>
                    <h3 className="text-xl font-display font-bold">{profile.name}</h3>
                    <p className="text-sm text-muted-foreground">@{profile.login}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <StatItem icon={<Book className="w-4 h-4 text-primary" />} label="Repos" value={profile.public_repos} />
                  <StatItem icon={<History className="w-4 h-4 text-accent" />} label="Gists" value={profile.public_gists} />
                  <StatItem icon={<Star className="w-4 h-4 text-yellow-500" />} label="Followers" value={profile.followers} />
                  <StatItem icon={<GitFork className="w-4 h-4 text-secondary" />} label="Following" value={profile.following} />
                </div>

                <Button asChild className="w-full gap-2 rounded-xl">
                  <a href={profile.html_url} target="_blank" rel="noreferrer">
                    <Github className="w-4 h-4" />
                    Visit GitHub Profile
                  </a>
                </Button>
              </motion.div>
            )}
          </div>

          {/* Recent Repositories */}
          <div className="lg:col-span-2">
            <div className="grid sm:grid-cols-2 gap-6">
              {isLoading ? (
                [...Array(4)].map((_, i) => (
                  <div key={i} className="h-48 w-full bg-white/5 animate-pulse rounded-2xl" />
                ))
              ) : repos?.map((repo: any, i: number) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-6 rounded-2xl border-white/5 group hover:border-primary/20 transition-all flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                      <Code2 className="w-5 h-5" />
                    </div>
                    {repo.name.toLowerCase().includes('minecraft') && (
                      <span className="px-2 py-0.5 rounded-md bg-green-500/10 border border-green-500/20 text-green-500 text-[8px] font-bold uppercase tracking-widest">
                        Mod Project
                      </span>
                    )}
                    <ExternalLink className="w-4 h-4 text-muted-foreground/50 group-hover:text-primary transition-colors" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-display font-bold tracking-tight truncate group-hover:text-primary transition-colors">
                      {repo.name}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 h-8">
                      {repo.description || 'No description available for this repository.'}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      {repo.language || 'Unknown'}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                      <Star className="w-3 h-3" />
                      {repo.stargazers_count}
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                      <GitFork className="w-3 h-3" />
                      {repo.forks_count}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const StatItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) => (
  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-1">
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/50">{label}</span>
    </div>
    <span className="text-xl font-display font-bold">{value}</span>
  </div>
);

export default GitHub;
