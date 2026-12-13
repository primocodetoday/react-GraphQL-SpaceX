import React from 'react';
import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom';
import PastMissions from './PastMissions';
import IncomingMissions from './IncomingMissions';
import MissionTemplate from '../templates/MissionTemplate';
import MainTemplate from '../templates/MainTemplate';

const Root = () => (
  <BrowserRouter>
    <MainTemplate>
      <Switch>
        <Route exact path="/" render={() => <Redirect to="/pastmissions" />} />
        <Route path="/pastmissions" component={PastMissions} />
        <Route path="/mission/:id" component={MissionTemplate} />
        <Route path="/incomingmissions" component={IncomingMissions} />
      </Switch>
    </MainTemplate>
  </BrowserRouter>
);

export default Root;
