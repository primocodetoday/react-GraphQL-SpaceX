import React from 'react';
import { Grid } from '@material-ui/core';
import { useUpcomingLaunches } from '../api/launches';
import MissionCard from '../components/molecules/MissionCard';

const IncomingMissions = () => {
  const launchesUpcoming = useUpcomingLaunches();

  return (
    <Grid container spacing={4} direction="row" justify="center">
      {launchesUpcoming &&
        launchesUpcoming.map((launch) => (
          <MissionCard key={launch.id} launch={launch} />
        ))}
    </Grid>
  );
};

export default IncomingMissions;
