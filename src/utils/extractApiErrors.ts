export function extractErrorMessages(data: { [key: string]: string[] }): string[] {
  const errorMessages: string[] = [];
  Object.values(data).forEach((errors) => {
    errorMessages.push(...errors);
  });
  return errorMessages;
}
