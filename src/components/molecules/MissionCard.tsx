import styled from 'styled-components';
import { useNavigate } from 'react-router';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import type { Launch } from '../../api/launches';
import { formatFromNow } from '../../format-launch';
import spaceX from '../../assets/spacex_wall.webp';

const Frame = styled.div`
  height: 200px;
  background-color: black;
  background-repeat: no-repeat;
  background-size: 100%;
`;

const MissionCard = ({ launch }: { launch: Launch }) => {
  const navigate = useNavigate();
  const {
    id,
    mission_name: missionName,
    rocket,
    links,
    launch_date_utc: launchDateUtc,
  } = launch;
  const title =
    missionName.length > 25
      ? `${missionName.substring(0, 25)}...`
      : missionName;

  return (
    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
      <Card>
        <CardActionArea onClick={() => navigate(`/mission/${id}`)}>
          <CardMedia>
            <Frame
              style={{
                backgroundImage: `url(${links.flickr_images[0] || spaceX})`,
              }}
              title={title}
            />
          </CardMedia>
          <CardContent>
            <Typography gutterBottom variant="h5" component="h2">
              {title}
            </Typography>
            <Typography variant="body1" color="primary" component="p">
              Rocket: {rocket.rocket_name}
            </Typography>
            <Typography variant="body1" color="text.secondary" component="p">
              Launch: {launchDateUtc ? formatFromNow(launchDateUtc) : ''}
            </Typography>
          </CardContent>
        </CardActionArea>
        <CardActions>
          {links.article_link && (
            <Button
              color="primary"
              target="_blank"
              rel="noreferrer"
              href={links.article_link}
            >
              Article
            </Button>
          )}
          {links.video_link && (
            <Button
              color="primary"
              target="_blank"
              rel="noreferrer"
              href={links.video_link}
            >
              Video
            </Button>
          )}
        </CardActions>
      </Card>
    </Grid>
  );
};

export default MissionCard;
