import styled, { keyframes } from 'styled-components';
import Typography from '@mui/material/Typography';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const Ring = styled.div`
  width: 48px;
  height: 48px;
  border: 4px solid rgba(255, 255, 255, 0.25);
  border-top-color: #fff;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

const Loader = () => (
  <Typography
    component="div"
    role="status"
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      mt: 10,
      color: 'white',
    }}
  >
    <Ring />
    Loading
  </Typography>
);

export const LoadError = ({ children }: { children: string }) => (
  <Typography sx={{ color: 'white', textAlign: 'center', mt: 10 }}>
    {children}
  </Typography>
);

export default Loader;
