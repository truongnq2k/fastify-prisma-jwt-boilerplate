export const delay = async (ms: number): Promise<void> => {
  // eslint-disable-next-line promise/avoid-new
  await new Promise((resolve) => setTimeout(resolve, ms));
};
