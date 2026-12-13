import styled from 'styled-components';
import moment from 'moment';
import { useParams } from 'react-router-dom';
import { Card, Typography, Grid } from '@mui/material';
import MissionLinks from '../components/molecules/MissionLinks';
import { useLaunch } from '../api/launches';
import spaceX from '../assets/spacex_wall.webp';

const StyledWrapper = styled(Card)`
  display: flex;
  flex-direction: column;
  align-items: center;
  color: white;
  padding: 10px;
`;

const TopSection = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const BottomSection = styled(Grid)`
  padding: 20px;

  img {
    width: 100%;
    border-radius: 10px;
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
  const launch = useLaunch(id);

  const {
    mission_name: missionName,
    rocket,
    links,
    details,
    launch_date_utc: launchDateUtc,
  } = launch;

  if (!launch.id) return null;

  return (
    <StyledWrapper>
      <TopSection>
        <BadgeSection>
          {links && (
            <img
              src={links.mission_patch_small || spaceX}
              alt="mission badge"
            />
          )}
        </BadgeSection>
        <InfoSection>
          <Typography variant="h4" component="h4" sx={{ mb: 2 }}>
            Mission: {missionName}
          </Typography>
          <Typography variant="subtitle1" gutterBottom component="p">
            Rocket: <strong>{rocket && rocket.rocket_name}</strong>
          </Typography>
          <Typography gutterBottom component="p" sx={{ mb: 2 }}>
            Launch:
            <strong>{` ${moment
              .utc(launchDateUtc)
              .format('YYYY Do MMMM, h:mm:ss a')} UTC`}</strong>
          </Typography>
          <Typography
            align="justify"
            gutterBottom
            component="article"
            sx={{ mb: 2 }}
          >
            Info: {details || `SpaceX has not yet completed this information`}
          </Typography>
          {links && <MissionLinks links={links} />}
        </InfoSection>
      </TopSection>
      <BottomSection container spacing={3} sx={{ justifyContent: 'center' }}>
        {links &&
          links.flickr_images.map((image) => (
            <Grid size={{ xs: 12, md: 6 }} key={image}>
              <img src={image} alt="launch" />
            </Grid>
          ))}
      </BottomSection>
    </StyledWrapper>
  );
};

export default MissionTemplate;
