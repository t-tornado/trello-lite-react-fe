import { Header } from "./header";

export const AppPage = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className='mx-auto flex flex-col h-screen w-screen'>
      <Header />
      <div className='w-screen h-full flex flex-col overflow-hidden'>
        {children}
      </div>
    </section>
  );
};
