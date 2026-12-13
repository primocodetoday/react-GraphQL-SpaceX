import type { ReactNode } from 'react';
import Container from '@mui/material/Container';
import Header from '../components/molecules/Header';

const MainTemplate = ({ children }: { children: ReactNode }) => (
  <Container sx={{ display: 'flex', flexDirection: 'column' }}>
    <Header />
    {children}
  </Container>
);

export default MainTemplate;
