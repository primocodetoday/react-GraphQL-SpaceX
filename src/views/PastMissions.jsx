import { Grid } from '@mui/material';
import { usePastLaunches } from '../api/launches';
import MissionCard from '../components/molecules/MissionCard';

const PastMissions = () => {
  const launchesPast = usePastLaunches();

  return (
    <Grid
      container
      spacing={4}
      direction="row"
      sx={{ justifyContent: 'center', alignItems: 'stretch' }}
    >
      {launchesPast &&
        launchesPast.map((launch) => (
          <MissionCard key={launch.id} launch={launch} />
        ))}
    </Grid>
  );
};

export default PastMissions;
