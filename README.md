# FuturePath AI
### An AI-Powered Internship Matching and Career Readiness Platform

---

## 1. Project Overview

FuturePath AI is an AI-powered web platform designed to help university students and fresh graduates find suitable internship opportunities and prepare for their future careers.

The system analyzes students' academic backgrounds, skills, interests, CVs, and career goals to recommend relevant internships. It also provides AI-based CV analysis, skill gap identification, personalized learning roadmaps, and career guidance.

The main goal of FuturePath AI is to connect students with suitable opportunities and help them become more confident and career-ready.

## 2. Problem Statement

Many university students and fresh graduates face difficulties finding suitable internships and preparing for their future careers. They often lack proper career guidance, professional CVs, and knowledge about the skills required in the job market.

FuturePath AI aims to address these challenges through AI-powered internship matching, CV analysis, skill assessment, and personalized career guidance.

## 3.Key Features

AI-Powered Internship Matching
AI-Based CV Analysis
Smart Skill Gap Analysis
Personalized Learning Roadmap
AI Career Guidance Assistant
Internship Application Tracking
Student Profile Management
Internship Search and Filtering
Internship Eligibility Checker
AI Interview Preparation
Personalized Job Role Suggestions
Skill Development Resource Suggestions
Application Deadline Notifications



## 4. User Interfaces & UI/UX Design

The platform consists of two main interfaces: Student Panel and Admin Panel.
The UI/UX design includes 11 screens:
Landing / Home Page
Login Page
Registration Page
Student Dashboard
Student Profile
Internship Search
AI CV Analysis
Skill Gap & Learning Roadmap
AI Career Assistant
Application Tracking
Admin Panel


## 5. User Roles

### Student
Students can:

- Register and Login.
- Manage Personal and Academic Profiles.
- Upload CVs for AI Analysis.
- Search and Apply for Internships.
- Receive AI-Powered Internship Recommendations.
- Check Skill Gaps and Internship Eligibility.
- Get Personalized Learning Roadmaps.
- Track Internship Applications.
- Receive AI-Based Career Guidance.
- Prepare for Interviews.

### Admin
Administrators can:

- Manage Student Accounts.
- Manage Internship Listings.
- Add, Update, and Remove Internship Posts.
- Manage Internship Information.
- Manage Application Deadlines.
- Monitor Platform Activities.

## 6. Database Overview (ER Diagram)

The FuturePath AI database is designed to manage student information, internship opportunities, applications, and AI-generated career reports.

The main database entities include:

1. **Student:** Stores student information, academic details, skills, interests, and career goals.
2. **Skill:** Stores skill information required for career development and internship matching.
3. **Employer:** Stores employer information, including company name, email, industry type, and website.
4. **Internship Post:** Stores internship details, required skills, and application deadlines.
5. **Application:** Stores student internship applications, application dates, and progress status.
6. **AI Analysis Report:** Stores CV analysis results, match scores, skill gaps, and career readiness scores.
7. **Learning Roadmap:** Stores personalized learning goals, learning plans, and progress information.
8. **Learning Resource:** Stores recommended learning materials, resource titles, and resource links.

## 7. Technology Stack

Category               Technology

Frontend               React.js,,,
UI Styling.            CSS / Bootstrap,,,
Backend                Python (Django),,,
API                    Django REST Framework,,,
Database               PostgreSQL,,,
AI Integration         Google Gemini API,,,
UI/UX Design.          Figma,,,
Diagram Design         Draw.io,,,
Version Control.       Git & GitHub


## 8.Student User Flow

Home Page → Registration → Login → Student Dashboard → Feature Selection → User Input → AI Processing → Personalized Results → Internship Application → Application Tracking → Logout

 ## 9.Repository Structure

frontend/ – Frontend development 

backend/ – Backend and API development

database/ – Database design

documentation/ – Project documentation and Diagrams

README.md – Project overview


## 10. Team Members

| No. | Name |
|---|---|
| 1 | Farhana Zaman Ahona |
| 2 | Sumaia |
| 3 | Sumaiya Hafiz |

**Course:** Software Development III  
**Department:** Computer Science and Engineering (CSE)  
**Team Name:** CSE4104-7A-T07


## 11.Development Roadmap

Week                Planned Activities

Week 06             Backend Development & Database Setup,,,,,
Week 07             Frontend Development & UI Implementation,,,,,,,,
Week 08             Core Features Development,,,,,,
Week 09             AI Integration,,,,,,,
Week 10             Feature Completion & System Integration,,,,,,
Week 11             Testing, Debugging & Deployment



## 12. Project Status

Currently in the planning and initial development stage.


**FuturePath AI**  
*Helping Students Find Opportunities and Build Their Future.*

## Frontend Development Progress - Week 07

### Frontend Technology Stack
- React.js
- Vite
- CSS and Bootstrap
- React Router DOM
- Axios
- React Icons
- JWT Authentication

### Implemented Pages
- Landing Page
- Login and Registration
- Student Dashboard
- Student Profile
- Internship Search and Filtering
- Skill Gap Analysis
- CV Analysis Interface
- AI Assistant Interface
- Application Tracking Interface
- Admin Dashboard Preview

### Integrated Functionalities
- User Registration and Login
- Student Profile Management
- Internship API Integration
- Dynamic Dashboard Data
- Skill-based Internship Matching
- Protected Routes and Logout
- Form Validation
- Responsive Layout

### Under Development
- Google Gemini AI Integration
- AI-based CV Scoring
- Real Application Tracking
- Live Admin Dashboard Statistics

### Run Frontend

cd frontend
npm ci
npm run dev

Frontend URL: http://localhost:5173

### Run Backend

Activate the Python virtual environment, then run:

cd backend
python manage.py runserver

Backend URL: http://127.0.0.1:8000

### Build Verification

npm run build

The frontend production build has been tested successfully.

