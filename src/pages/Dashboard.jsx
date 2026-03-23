import React, { useState } from 'react';
import { LearningDashboard } from './Studentdashbord';
import { TeacherDashboard } from './Teacherdashboard';
import { InstitutionDashboard } from './Instituedashboard';

function Dashboard({ user, role, onLogout }) {
  if (role === 'teacher') {
    return <TeacherDashboard userName={user} onLogout={onLogout} />;
  }
  if (role === 'institute') {
    return <InstitutionDashboard institutionName={user} onLogout={onLogout} />;
  }
  return <LearningDashboard userName={user} onLogout={onLogout} />;
}

export default Dashboard;