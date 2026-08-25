// Em device físico, "localhost" aponta para o próprio aparelho:
// rode o app com EXPO_PUBLIC_API_URL=http://<IP-da-máquina>:3000.
export const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';
