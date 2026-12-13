import styled from 'styled-components';
import Button from '@mui/material/Button';
import { NavLink } from 'react-router';
import Logo from '../atoms/Logo';

const StyledWrapper = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  padding: 10px 10px;

  @media (max-width: 760px) {
    justify-content: center;
  }
`;

const MenuWrapper = styled.div`
  margin-left: auto;

  @media (max-width: 760px) {
    margin: 20px auto;
    display: flex;
  }
`;

const navSx = {
  m: '10px',
  textTransform: 'uppercase',
  bgcolor: 'white',
  color: 'black',
  fontSize: '0.8em',
  '&:hover': { bgcolor: 'grey.100' },
};

const Header = () => (
  <StyledWrapper>
    <NavLink to="/">
      <Logo />
    </NavLink>
    <MenuWrapper>
      <Button
        variant="contained"
        component={NavLink}
        to="/pastmissions"
        sx={navSx}
      >
        Past Launches
      </Button>
      <Button
        variant="contained"
        component={NavLink}
        to="/incomingmissions"
        sx={navSx}
      >
        Incoming Launches
      </Button>
    </MenuWrapper>
  </StyledWrapper>
);

export default Header;
