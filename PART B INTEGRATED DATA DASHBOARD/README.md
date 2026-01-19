 Student Portal System

A complete web application featuring a Course Registration System and a Global Data Dashboard.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Part A: Course Registration](#part-a-course-registration)
- [Part B: Data Dashboard](#part-b-data-dashboard)
- [Installation](#installation)
- [Usage](#usage)
- [Technologies](#technologies)
- [API Reference](#api-reference)

## ✨ Features

### Part A: Course Registration Module
- ✅ Complete registration form with validation
- ✅ Matric number format validation (LCU/CS/2023/001)
- ✅ Data persistence using localStorage
- ✅ View registered courses in a table
- ✅ Delete functionality
- ✅ Responsive design

### Part B: Integrated Data Dashboard
- ✅ Consumes REST Countries API
- ✅ Displays 3+ data fields per country
- ✅ Loading state with spinner
- ✅ Error handling with retry option
- ✅ Refresh data button
- ✅ Search/filter functionality
- ✅ Statistics summary

## 📁 Project Structure

```
student-portal/
├── index.html              # Course Registration page
├── styles.css              # Course Registration styles
├── script.js               # Course Registration logic
├── dashboard.html          # Data Dashboard page
├── dashboard.css           # Data Dashboard styles
├── dashboard.js            # Data Dashboard logic
├── README.md               # Documentation
└── .gitignore             # Git ignore file
```