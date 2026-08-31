# Cirrhosis Predict

I want you to build a modern, responsive, professional Machine Learning web application for my IEEE research project.

Project Title

A Machine Learning Framework for Early and Advanced Stage Prediction of Liver Cirrhosis

The web application is a frontend for my trained Machine Learning model that predicts whether a patient belongs to the Early Stage (Stage 1 & 2) or Advanced Stage (Stage 3 & 4) of Liver Cirrhosis.

The website should have a clean medical theme with modern UI/UX.

Design Requirements

The UI should look like a premium healthcare AI platform.

Use

 White background

 Blue gradient

 Light green accents

 Glassmorphism cards

 Rounded corners

 Smooth animations

 Professional icons

 Attractive illustrations

 Responsive on desktop, tablet and mobile

 Soft shadows

 Clean typography (Poppins)

Use subtle animations while scrolling.

Use Framer Motion animations if React is used.

The website should feel like a premium AI healthcare product.

Tech Stack

Use

React.js

Tailwind CSS

React Router

Framer Motion

React Icons

Axios

Chart.js (if needed)

The project should be well structured.

Navigation Bar

Sticky Navbar

Logo

Project Name

Menu

 Home

 About

 Single Prediction

 Batch Prediction

 Sample Dataset

Right side

Primary Button

Start Prediction

Hero Section (Home)

Large modern hero.

Left Side

Heading

AI Powered Liver Cirrhosis Prediction

Subtitle

Early diagnosis using Machine Learning helps improve treatment outcomes and supports clinicians in making accurate healthcare decisions.

Buttons

Start Prediction

Learn More

Right Side

Medical AI Illustration

Background should have animated gradient blobs.

Features Section

Show 4 cards.

Each card with icon.

Machine Learning Prediction

Predict liver disease stage using Gradient Boosting.

SMOTE Data Balancing

Balanced dataset improves prediction reliability.

Clinical Data Analysis

Supports prediction using biochemical and demographic attributes.

Fast Predictions

Instant predictions with high accuracy.

Statistics Section

Animated counters

77.38%

Model Accuracy

20+

Clinical Features

419

Patient Records

2

Prediction Classes

Workflow Section

Create a beautiful horizontal workflow.

Clinical Data

↓

Preprocessing

↓

SMOTE

↓

Gradient Boosting

↓

Prediction

↓

Early / Advanced Stage

Each step inside beautiful animated cards.

Footer

Project title

Authors

IEEE Research Project

Copyright

Social Icons

GitHub

LinkedIn

Email

About Page

Design a professional research page.

Include

Project Overview

Objectives

Problem Statement

Methodology

Dataset Information

Workflow

Model Used

Performance

Future Scope

Contact

Project Overview

This project proposes an AI-based framework for predicting Early and Advanced Liver Cirrhosis using Machine Learning.

The framework uses clinical and biochemical patient information to assist healthcare professionals with early diagnosis.

Objectives

Display inside cards.

Early diagnosis

Improve prediction accuracy

Assist clinicians

Reduce healthcare risks

Problem Statement

Medical diagnosis is difficult because datasets are imbalanced and disease progression is complex.

This project uses SMOTE and Gradient Boosting to improve prediction performance.

Dataset Information

Beautiful table

Patient Records

419

Features

20

Prediction Type

Binary Classification

Target

Stage

Classes

Early

Advanced

Workflow

Display this visually

Clinical Dataset

↓

Missing Value Handling

↓

Encoding

↓

Feature Scaling

↓

SMOTE

↓

Gradient Boosting

↓

Prediction

↓

Early Stage

Advanced Stage

Machine Learning Model

Show cards.

Gradient Boosting

SMOTE

Feature Scaling

Train Test Split

Performance Metrics

Performance

Show

Accuracy

77.38%

Metrics

Accuracy

Precision

Recall

F1 Score

ROC-AUC

Display progress bars.

Future Scope

Cards

Deep Learning

XAI

Cloud Deployment

Hospital Integration

Mobile App

Single Prediction Page

This page predicts one patient.

Beautiful card centered.

All patient features should have proper labels.

Input fields

Time

Status

Treatment

Age

Sex

Ascites

Hepatomegaly

Spiders

Edema

Bilirubin

Cholesterol

Albumin

Copper

Alkaline Phosphatase

AST

Triglycerides

Platelets

Prothrombin Time

Predict Button

Reset Button

After prediction show a beautiful result card.

If prediction is Early Stage

Green Card

Green icon

Prediction

Early Stage Liver Cirrhosis

Recommendation

Regular monitoring and healthy lifestyle.

If prediction is Advanced Stage

Red Card

Warning icon

Prediction

Advanced Stage Liver Cirrhosis

Recommendation

Immediate consultation with a liver specialist is recommended.

Include loading animation while predicting.

Batch Prediction Page

Professional upload interface.

Drag and Drop upload area.

Accept

CSV

Excel

Buttons

Upload

Predict

Download Results

Display uploaded file name.

Display table after prediction.

Columns

Patient ID

Prediction

Confidence

Status

Search

Pagination

Export

Download CSV

Include progress bar while processing.

Sample Dataset Page

Professional download page.

Show sample dataset information.

Dataset Preview

Display first 10 rows inside a table.

Buttons

Download CSV

Download Excel

Instructions

Step 1

Download sample dataset.

Step 2

Fill patient information.

Step 3

Upload the dataset.

Step 4

Get predictions.

Additional Features

Dark Mode Toggle

Loading Screen

Animated Buttons

Hover Effects

Smooth Page Transitions

Toast Notifications

404 Page

Back To Top Button

Scroll Progress Indicator

Responsive Drawer Menu

Breadcrumb Navigation

API Integration

Use Axios.

Backend endpoints

POST

/api/predict

for single prediction

POST

/api/predict-batch

for batch prediction

GET

/api/sample-dataset

to download sample dataset

Keep API URLs inside a separate configuration file.

Folder Structure

src/
│
├── components/
│     Navbar
│     Footer
│     Hero
│     FeatureCard
│     Workflow
│     Stats
│     PredictionForm
│     BatchUploader
│
├── pages/
│     Home
│     About
│     SinglePrediction
│     BatchPrediction
│     SampleDataset
│
├── services/
│     api.js
│
├── assets/
│
├── hooks/
│
├── utils/
│
└── App.jsx

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/66f3387e-3145-4ee3-b586-5f735100a1bf).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
