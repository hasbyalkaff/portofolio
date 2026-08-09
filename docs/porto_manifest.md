# Enterprise Visitor Monitoring System

## Overview

Developed a real-time visitor monitoring platform for a manufacturing environment to provide instant visibility into visitor movements across operational areas.

The system was designed to replace delayed reporting mechanisms and provide operational teams with up-to-date visitor information whenever a visitor entered or exited the facility.

> Due to confidentiality agreements, company names, internal infrastructure, screenshots, and operational data are intentionally omitted.

---

## Industry

Manufacturing

---

## Role

Fullstack Developer

---

## Technology Stack

### Frontend

* Next.js
* React
* TypeScript

### Backend

* Golang
* REST API
* WebSocket

### Database

* PostgreSQL

---

## Background

The existing visitor monitoring process relied on dashboard reporting through a business intelligence platform.

Because data synchronization occurred periodically, visitor information could be delayed by up to 30 minutes.

This created several challenges:

* Visitor counts were not updated in real time.
* Operational teams lacked immediate visibility into facility occupancy.
* Decision-making relied on delayed information.
* High-traffic periods were difficult to monitor accurately.

---

## Solution

Designed and developed a real-time visitor monitoring system using an event-driven architecture.

The solution enables dashboards to update immediately whenever visitor activity occurs.

### Architecture Approach

1. Visitor performs check-in or check-out.
2. Access control data is stored in the database.
3. Database trigger detects new events.
4. Backend service processes the event.
5. WebSocket broadcasts updates to connected clients.
6. Dashboard refreshes automatically without requiring page reloads.

This architecture significantly reduced latency between visitor activity and dashboard visibility.

---

## Key Features

### Real-Time Dashboard

Developed monitoring dashboards displaying:

* Total visitors currently inside the facility.
* Visitor movement statistics.
* Entry and exit activities.
* Facility occupancy status.

### Live Data Updates

Implemented WebSocket communication to:

* Push updates instantly to connected users.
* Eliminate manual page refreshes.
* Improve monitoring responsiveness.

### Visitor Analytics

Built analytical views including:

* Current visitor counts.
* Historical visitor trends.
* Entry and exit activity summaries.
* Visitor category breakdowns.

### Data Integration

Integrated visitor access data from existing enterprise systems into a centralized monitoring platform.

### Performance Optimization

Optimized database queries and backend processing to support continuous real-time updates while maintaining application responsiveness.

---

## Responsibilities

### Dashboard Development

* Developed responsive monitoring dashboards.
* Implemented real-time data visualization.
* Created operational monitoring views.

### API Development

* Designed and implemented REST APIs.
* Developed WebSocket services for real-time communication.
* Integrated backend services with operational data sources.

### Query Optimization

* Analyzed and optimized PostgreSQL queries.
* Improved data retrieval performance.
* Reduced dashboard loading times.

### Data Integration

* Connected multiple data sources into a unified monitoring platform.
* Ensured reliable synchronization between operational systems and dashboards.

---

## Technical Highlights

* Real-time event-driven architecture.
* WebSocket-based communication.
* PostgreSQL trigger integration.
* Low-latency dashboard updates.
* Scalable monitoring infrastructure.
* Continuous live synchronization.

---

## Business Impact

* Reduced data visibility delay from approximately 30 minutes to near real time.
* Improved operational awareness and facility monitoring.
* Enabled faster response to visitor movement events.
* Increased accuracy of occupancy tracking.
* Enhanced monitoring efficiency through automated live updates.

---

## Key Contributions

* Designed and implemented real-time communication architecture.
* Built WebSocket infrastructure for live dashboard updates.
* Developed backend services using Golang.
* Optimized PostgreSQL queries for high-frequency data access.
* Created monitoring dashboards using Next.js.
* Integrated enterprise visitor data into a centralized platform.
