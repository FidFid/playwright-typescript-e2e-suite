function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  baseUrl: 'https://practicesoftwaretesting.com',
  apiUrl: 'https://api.practicesoftwaretesting.com',
};

export function getUser() {
  return {
    email: required('USER_EMAIL'),
    password: required('USER_PASSWORD'),
  };
}

export const authFile = 'playwright/.auth/user.json';