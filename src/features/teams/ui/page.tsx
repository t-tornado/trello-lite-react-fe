import { Header } from "./components/Header";
import { Invitation } from "./components/Invitation";
import { TeamCard } from "./components/TeamCard";

export const TeamsPage = () => {
  return (
    <main className='mx-auto px-6 py-8'>
      <Header />
      <div className='mb-8'>
        <h3 className='text-lg font-semibold text-slate-900 mb-4'>My Teams</h3>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
          <TeamCard />
          <TeamCard />
          <TeamCard />
        </div>
      </div>

      <div>
        <h3 className='text-lg font-semibold text-slate-900 mb-4'>
          Pending Invitations
        </h3>
        <Invitation />
        <Invitation />
      </div>
    </main>
  );
};
