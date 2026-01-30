export type Advice = {
  advice: string;
  id: number;
};

export const getAdvice = async (): Promise<Advice> => {
  const response = await fetch("https://api.adviceslip.com/advice", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Could not get resource");
  }

  const data = await response.json();
  return data.slip;
};
