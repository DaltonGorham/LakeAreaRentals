const now = new Date();

/** The year being rung in: next year from July on, otherwise the current one. */
export const NEW_YEAR = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
