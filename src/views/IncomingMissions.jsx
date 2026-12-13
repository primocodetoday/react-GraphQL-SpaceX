import { Grid } from '@mui/material';
import { useUpcomingLaunches } from '../api/launches';
import MissionCard from '../components/molecules/MissionCard';

const IncomingMissions = () => {
  const launchesUpcoming = useUpcomingLaunches();

  return (
    <Grid
      container
      spacing={4}
      direction="row"
      sx={{ justifyContent: 'center' }}
    >
      {launchesUpcoming &&
        launchesUpcoming.map((launch) => (
          <MissionCard key={launch.id} launch={launch} />
        ))}
    </Grid>
  );
};

export default IncomingMissions;
