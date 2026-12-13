import Grid from '@mui/material/Grid';
import { usePastLaunches } from '../api/launches';
import Loader, { LoadError } from '../components/atoms/Loader';
import MissionCard from '../components/molecules/MissionCard';

const PastMissions = () => {
  const { launches: launchesPast, loading, error } = usePastLaunches();
  if (loading) return <Loader />;
  if (error) return <LoadError>{error}</LoadError>;

  return (
    <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
      {launchesPast.map((launch) => (
        <MissionCard key={launch.id} launch={launch} />
      ))}
    </Grid>
  );
};

export default PastMissions;
