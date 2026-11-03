type Publishable = { data: { consent?: boolean; draft?: boolean } };

export const isPublished = (entry: Publishable) => entry.data.consent === true && !entry.data.draft;

export const showReferences = (studies: Publishable[]) => studies.filter(isPublished).length >= 2;

export const hasLivePosts = (posts: Publishable[]) => posts.some((p) => !p.data.draft);
