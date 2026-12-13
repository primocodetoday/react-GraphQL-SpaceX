import styled from 'styled-components';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useParams } from 'react-router';
import Loader, { LoadError } from '../components/atoms/Loader';
import MissionLinks from '../components/molecules/MissionLinks';
import { useLaunch } from '../api/launches';
import { formatLaunchUtc } from '../format-launch';
import spaceX from '../assets/spacex_wall.webp';

const TopSection = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const BadgeSection = styled.section`
  padding: 20px;
  width: 230px;
  flex-shrink: 0;

  img {
    width: 100%;
  }
`;

const InfoSection = styled.section`
  display: flex;
  flex-direction: column;
  padding: 20px;

  @media (max-width: 900px) {
    align-items: center;

    p,
    h4 {
      text-align: center;
    }
  }
`;

const MissionTemplate = () => {
  const { id } = useParams();
  const { launch, loading, error } = useLaunch(id);
  if (loading) return <Loader />;
  if (error) return <LoadError>{error}</LoadError>;
  if (!launch) return null;

  const {
    mission_name: missionName,
    rocket,
    links,
    details,
    launch_date_utc: launchDateUtc,
  } = launch;

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        color: 'white',
        bgcolor: 'transparent',
        boxShadow: 'none',
        p: '10px',
      }}
    >
      <TopSection>
        <BadgeSection>
          <img src={links.mission_patch_small || spaceX} alt="mission badge" />
        </BadgeSection>
        <InfoSection>
          <Typography variant="h4" component="h4" sx={{ mb: 2 }}>
            Mission: {missionName}
          </Typography>
          <Typography variant="subtitle1" gutterBottom component="p">
            Rocket: <strong>{rocket.rocket_name}</strong>
          </Typography>
          <Typography gutterBottom component="p" sx={{ mb: 2 }}>
            Launch:
            <strong>
              {launchDateUtc ? ` ${formatLaunchUtc(launchDateUtc)}` : ''}
            </strong>
          </Typography>
          <Typography
            gutterBottom
            component="article"
            sx={{ mb: 2, textAlign: 'justify' }}
          >
            Info: {details || 'SpaceX has not yet completed this information'}
          </Typography>
          <MissionLinks links={links} />
        </InfoSection>
      </TopSection>
      <Grid
        container
        spacing={3}
        sx={{
          justifyContent: 'center',
          p: '20px',
          '& img': { width: '100%', borderRadius: '10px' },
        }}
      >
        {links.flickr_images.map((image) => (
          <Grid key={image} size={{ xs: 12, md: 6 }}>
            <img src={image} alt="launch" />
          </Grid>
        ))}
      </Grid>
    </Card>
  );
};

export default MissionTemplate;
