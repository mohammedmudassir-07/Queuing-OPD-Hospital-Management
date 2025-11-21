# Use Case Diagram - Smart Hospital Management System

## Actors
- **Patient**: Person seeking medical treatment
- **Admin**: Hospital administrator/staff managing the system

## Use Case Diagram (Text Format)

```
                    Smart Hospital Management System
    ┌─────────────────────────────────────────────────────────────────┐
    │                                                                 │
    │  ┌─────────────────┐                                           │
    │  │                 │    ◊ View Landing Page                    │
    │  │                 │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Access Patient Dashboard             │
    │  │    Patient      │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ View Queue Status                    │
    │  │                 │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Track Patient Journey                │
    │  └─────────────────┘ ◄──────────────────────────────────────── │
    │                                                                 │
    │                                                                 │
    │                                                                 │
    │                        ◊ Login to System                       │
    │                     ◄──────────────────────────────────────── │
    │                                                                 │
    │  ┌─────────────────┐    ◊ Access Admin Dashboard               │
    │  │                 │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Register New Patient                 │
    │  │     Admin       │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Manage Patient Queue                 │
    │  │                 │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Assign Bed to Patient                │
    │  │                 │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Admit Patient                        │
    │  │                 │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Discharge Patient                    │
    │  │                 │ ◄──────────────────────────────────────── │
    │  │                 │                                           │
    │  │                 │    ◊ Manage Bed Allocation                │
    │  └─────────────────┘ ◄──────────────────────────────────────── │
    │                                                                 │
    └─────────────────────────────────────────────────────────────────┘
```

## Detailed Use Cases

### Patient Use Cases:

1. **View Landing Page**
   - **Description**: Patient accesses the main page of the system
   - **Actor**: Patient
   - **Precondition**: System is running
   - **Postcondition**: Patient can choose their role

2. **Access Patient Dashboard**
   - **Description**: Patient views their dedicated dashboard
   - **Actor**: Patient
   - **Precondition**: Patient selects "Patient" role
   - **Postcondition**: Patient dashboard is displayed

3. **View Queue Status**
   - **Description**: Patient checks their position in the waiting queue
   - **Actor**: Patient
   - **Precondition**: Patient is on patient dashboard
   - **Postcondition**: Current queue position is displayed

4. **Track Patient Journey**
   - **Description**: Patient monitors their status (waiting → admitted → discharged)
   - **Actor**: Patient
   - **Precondition**: Patient is registered in the system
   - **Postcondition**: Current patient status is shown

### Admin Use Cases:

1. **Login to System**
   - **Description**: Admin authenticates to access admin features
   - **Actor**: Admin
   - **Precondition**: Admin has valid credentials
   - **Postcondition**: Admin is authenticated

2. **Access Admin Dashboard**
   - **Description**: Admin views the administrative control panel
   - **Actor**: Admin
   - **Precondition**: Admin is logged in
   - **Postcondition**: Admin dashboard is displayed

3. **Register New Patient**
   - **Description**: Admin adds a new patient to the system
   - **Actor**: Admin
   - **Precondition**: Admin is on admin dashboard
   - **Postcondition**: New patient is added to queue

4. **Manage Patient Queue**
   - **Description**: Admin views and manages the patient waiting queue
   - **Actor**: Admin
   - **Precondition**: Admin is logged in
   - **Postcondition**: Queue status is updated

5. **Assign Bed to Patient**
   - **Description**: Admin allocates an available bed to a patient
   - **Actor**: Admin
   - **Precondition**: Patient is in queue and bed is available
   - **Postcondition**: Bed is assigned to patient

6. **Admit Patient**
   - **Description**: Admin moves patient from queue to admitted status
   - **Actor**: Admin
   - **Precondition**: Patient is in queue
   - **Postcondition**: Patient status changes to "admitted"

7. **Discharge Patient**
   - **Description**: Admin completes patient treatment and discharge
   - **Actor**: Admin
   - **Precondition**: Patient is admitted
   - **Postcondition**: Patient is discharged and bed is freed

8. **Manage Bed Allocation**
   - **Description**: Admin oversees bed availability and assignments
   - **Actor**: Admin
   - **Precondition**: Admin is logged in
   - **Postcondition**: Bed status is updated

## Relationships

### Include Relationships:
- "Access Admin Dashboard" includes "Login to System"
- "Assign Bed to Patient" includes "Manage Bed Allocation"

### Extend Relationships:
- "Track Patient Journey" extends "View Queue Status" (provides more detailed information)
- "Discharge Patient" extends "Manage Bed Allocation" (frees up bed resources)

## System Boundary
All use cases are within the Smart Hospital Management System boundary, representing the complete functionality of your project.
