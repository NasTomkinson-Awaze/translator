export const getAllDocuments = async (locale: string) => {
  const response = await fetch("/api/translations", {
    method: "POST",
    body: JSON.stringify({ locale }),
  });

  const data = await response.json();

  console.log(data);

  return data;
};
