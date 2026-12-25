function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} in the .env file (see .env.example)`);
  return value;
}

export const env = {
  apiUrl: () => (process.env.API_URL ?? 'https://api.eventhub.rahulshettyacademy.com/api').replace(/\/?$/, '/'),
  email: () => required('EVENTHUB_EMAIL'),
  password: () => required('EVENTHUB_PASSWORD'),
};
