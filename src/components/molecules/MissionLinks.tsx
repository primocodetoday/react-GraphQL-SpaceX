import styled from 'styled-components';
import Chip from '@mui/material/Chip';
import DescriptionIcon from '@mui/icons-material/Description';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import RedditIcon from '@mui/icons-material/Reddit';
import YouTubeIcon from '@mui/icons-material/YouTube';
import type { LaunchLinks } from '../../api/launches';

const LinksSection = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;

  a,
  div {
    margin: 5px 12px;
  }
`;

const chipSx = {
  color: 'white',
  borderColor: 'rgba(255, 255, 255, 0.7)',
};

const MissionLinks = ({ links }: { links: LaunchLinks }) => (
  <LinksSection>
    {links.article_link && (
      <Chip
        icon={<DescriptionIcon />}
        component="a"
        href={links.article_link}
        label="Article"
        variant="outlined"
        target="_blank"
        rel="noreferrer"
        sx={chipSx}
      />
    )}
    {links.video_link && (
      <Chip
        icon={<YouTubeIcon />}
        component="a"
        href={links.video_link}
        target="_blank"
        rel="noreferrer"
        label="Video"
        variant="outlined"
        sx={chipSx}
      />
    )}
    {links.reddit_campaign && (
      <Chip
        icon={<RedditIcon />}
        component="a"
        href={links.reddit_campaign}
        target="_blank"
        rel="noreferrer"
        label="Reddit"
        variant="outlined"
        sx={chipSx}
      />
    )}
    {links.wikipedia && (
      <Chip
        icon={<MenuBookIcon />}
        component="a"
        href={links.wikipedia}
        target="_blank"
        rel="noreferrer"
        label="Wikipedia"
        variant="outlined"
        sx={chipSx}
      />
    )}
  </LinksSection>
);

export default MissionLinks;
