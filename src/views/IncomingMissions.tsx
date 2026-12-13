import Grid from '@mui/material/Grid';
import { useUpcomingLaunches } from '../api/launches';
import Loader, { LoadError } from '../components/atoms/Loader';
import MissionCard from '../components/molecules/MissionCard';

const IncomingMissions = () => {
  const { launches: launchesUpcoming, loading, error } = useUpcomingLaunches();
  if (loading) return <Loader />;
  if (error) return <LoadError>{error}</LoadError>;

  return (
    <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
      {launchesUpcoming.map((launch) => (
        <MissionCard key={launch.id} launch={launch} />
      ))}
    </Grid>
  );
};

export default IncomingMissions;
