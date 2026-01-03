import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import StatsGrid from './components/Stats/StatsGrid';
import ActiveCourse from './components/ActiveCourse/ActiveCourse';
import AnalyticsSection from './components/Analytics/AnalyticsSection';
import MyCourses from './components/Courses/MyCourses';
import MyExams from './components/Exams/MyExams';
import SkillsRadar from './components/Skills/SkillsRadar';
import Certificates from './components/Certificates/Certificates';
import EventsList from './components/Events/EventsList';
import RecommendedCourses from './components/Recommended/RecommendedCourses';
import LearningMaterials from './components/Materials/LearningMaterials';
import dashboardData from './data/dashboardData.json';
import './App.css';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(dashboardData);
  }, []);

  if (!data) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Header user={data.user} currentDate={data.currentDate} />
        
        <div className="dashboard-content">
          <StatsGrid stats={data.stats} />
          
          <ActiveCourse course={data.activeCourse} />
          
          <AnalyticsSection analytics={data.analytics} />
          
          <div className="row">
            <div className="col-half">
              <MyCourses courses={data.myCourses} />
            </div>
            <div className="col-half">
              <MyExams exams={data.myExams} />
            </div>
          </div>

          <div className="row">
            <div className="col-half">
              <SkillsRadar skills={data.skills} />
            </div>
            <div className="col-half">
              <Certificates certificates={data.certificates} />
            </div>
          </div>

          <EventsList events={data.events} />

          <div className="row">
            <div className="col-half">
              <RecommendedCourses courses={data.recommendedCourses} />
            </div>
            <div className="col-half">
              <LearningMaterials materials={data.learningMaterials} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
