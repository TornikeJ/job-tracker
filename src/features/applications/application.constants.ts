export const STAGES = ["Wishlist", "Applied", "Interview", "Offer"] as const;

export const ACTIVE_STAGES: readonly (typeof STAGES)[number][] = ["Applied", "Interview", "Offer"];

export const STAGE_OPTIONS = STAGES.map(stage => ({label: stage, value: stage}));
