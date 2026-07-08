export const connectDb = async (): Promise<void> => {
  console.log('Connecting to database...');
  return new Promise(resolve => setTimeout(() => {
    console.log('Database connected successfully');
    resolve();
  }, 500));
};
