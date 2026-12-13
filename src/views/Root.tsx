import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import MainTemplate from '../templates/MainTemplate';
import MissionTemplate from '../templates/MissionTemplate';
import IncomingMissions from './IncomingMissions';
import PastMissions from './PastMissions';

const Root = () => (
  <BrowserRouter>
    <MainTemplate>
      <Routes>
        <Route path="/" element={<Navigate to="/pastmissions" replace />} />
        <Route path="/pastmissions" element={<PastMissions />} />
        <Route path="/mission/:id" element={<MissionTemplate />} />
        <Route path="/incomingmissions" element={<IncomingMissions />} />
      </Routes>
    </MainTemplate>
  </BrowserRouter>
);

export default Root;
