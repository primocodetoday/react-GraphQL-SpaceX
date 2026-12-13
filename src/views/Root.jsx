import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PastMissions from './PastMissions';
import IncomingMissions from './IncomingMissions';
import MissionTemplate from '../templates/MissionTemplate';
import MainTemplate from '../templates/MainTemplate';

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
