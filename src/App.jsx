import React, { useState, useMemo, useReducer, useEffect, useRef } from "react";
import {
  LayoutDashboard, ListChecks, CalendarDays, Users2, Shield, BookOpen,
  Plus, Search, Filter, Download, Flag, Check, Trash2, X, ChevronRight,
  Sparkles, AlertTriangle, Clock, TrendingUp, Activity, Layers, Settings2,
  ExternalLink, Copy, Gauge, CircleDot, Wand2, Info, Menu,
  Maximize2, BarChart3, Target, ArrowRight, TrendingDown,
  Award, Hash, Briefcase,
} from "lucide-react";

/* AUTO-GENERATED from Synexa_DSR_2026.xlsx — real DSR data + demo fill (587 entries) */
const REAL_USERS = [
  {name:"Vatsav",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Srivani",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Nikhil",role:"pm",entity:"Synexa",billingCycle:"April 2026",active:true,projects:["Client Bespoke Projects","Learning & R&D","Internal Tools"]},
  {name:"Ram Charan",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Manasa",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Rahul B",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Srikar",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Rahul P",role:"employee",entity:"VILS",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Bhanu",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Pranat",role:"employee",entity:"VILS",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Kiran",role:"admin",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Kartheek",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[]},
  {name:"Praneeth",role:"pm",entity:"Synexa",billingCycle:"April 2026",active:true,projects:["Nxtagent Product","Internal Operations","Events & Sponsorships"]},
];
const REAL_COLS = ["owner", "project", "subProject", "appSide", "taskType", "workCategory", "description", "priority", "status", "startDate", "estEndDate", "actEndDate", "estHours", "actHours", "timeWorked", "breakdown", "comments", "deliverable", "domain", "vana"];
const REAL_ROWS = [
  ["Vatsav","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-20","2026-05-20","2026-05-20",1.0,0.5,"11:15am-11:45am","","Standing cadence.","","—","NVA-Coord"],
  ["Vatsav","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-30","2026-04-30","2026-04-30",1.0,1,"10am-11am","","Standing cadence.","","—","NVA-Coord"],
  ["Vatsav","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-02","2026-05-02","2026-05-02",1.0,1,"3:30pm-4:30pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Vatsav","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-28","2026-04-28","2026-04-28",1.0,1,"9:15am-10:15am","","Daily touchpoint.","","—","NVA-Coord"],
  ["Vatsav","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-29","2026-04-29","2026-04-29",1.0,0.5,"2:15pm-2:45pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Vatsav","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-16","2026-05-16","2026-05-16",1.0,1,"11am-12pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Vatsav","Nxtagent Product","Holistic","Both / Holistic","Planning & Requirements","Planned","Holistic platform requirements consolidation","High","Completed","2026-05-11","2026-05-14","2026-05-14",6.5,6,"10am-2pm","","Delivered as planned.","https://docs.google.com/document/d/fmIBRe08TU","Planning","VA"],
  ["Vatsav","Nxtagent Product","Holistic","Both / Holistic","Architecture & Tech Design","Planned","Super Admin RBAC layer — tech design","High","Completed","2026-04-23","2026-04-24","2026-04-24",8.75,8,"2pm-6pm","","","https://github.com/synexa/BWIh6d08U6","Development","VA"],
  ["Vatsav","Nxtagent Product","Holistic","Both / Holistic","Development","Planned","Internal Tools — Super Admin console build","Medium","In Progress","2026-05-09","2026-05-11","",14.5,16,"12:15pm-4:15pm","","On track for ETA.","https://github.com/synexa/Vx6cEcw9h9","Development","VA"],
  ["Vatsav","Nxtagent Product","Holistic","Both / Holistic","Research and Analysis","Planned","Evaluation of feature-flag approaches","Medium","Completed","2026-05-08","2026-05-09","2026-05-09",3.25,3,"3pm-6pm","","On track for ETA.","https://docs.google.com/document/d/sf045UJdDV","Planning","VA"],
  ["Vatsav","Internal Tools","Super Admin","Admin / Management","Development","Planned","Internal Tools — Super Admin work","High","In Progress","2026-05-11","2026-05-15","",4.5,4,"3pm-7pm","","","","Development","VA"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 21/04/2026","High","Recurring","2026-04-21","2026-04-21","2026-04-21",1.0,1.75,"12:30- 2:00pm","","","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Student","Research and Analysis","Planned","\"Velocity3 Assessment \" Post Review task + Mapping with AI hiring platform","Medium","Completed","2026-04-18","2026-04-21","2026-04-21",4.0,5.5,"10am-11:30am","18/04/2026- 2 21/04/2026- 3.5","","","Planning","VA"],
  ["Srivani","Learning & R&D","Hiring Module","Student","TechOps & Support","Planned","AI Hiring Platform - explore the entire lovable dev","High","Completed","2026-04-20","2026-04-22","2026-04-23",8.0,8.0,"2:15pm-3:15pm","20/04/2026- 3 22/04/2026 - 3 23/04/2026- 2","Prudhvi garu asked me to go throught the provided link and clearly understand the journey of HR end. Prudhvi garu asked to find out the missing elements as we are planning for quick assesment","","TechOps","VA"],
  ["Srivani","Nxtagent Product","Finance Ops","Student","TechOps & Support","Planned","Mapping and updating the reports of Client:SEOS Program – APSSDC to Srinivas Pykl garu","High","Completed","2026-04-21","2026-04-20","2026-04-21",0.75,1.0,"10am-11am","","Checked the dashboard,mapped,updated 2 missing report links to Srinivas Pykl garu and also provided the entire report to Prudhvi Raju Mantena garu - Total Candidates 32 Reports received 26 Pending 6","SEOS Program – APSSDC","TechOps","VA"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 22/04/2026","High","Recurring","2026-04-22","2026-04-22","2026-04-22",1.0,1.0,"9:30am-10:30am","","","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Notice period mail to Intern: Sadiq","High","Completed","2026-04-22","2026-04-23","2026-04-22",1.0,1.0,"10:15am-11:15am","","Prepared the mailcontent. validated by Prudhvi Raju Mantena garu and taken confirmation regd. CC list and send the mail to the Intern","","Others","NVA-Admin"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 23/04/2026","High","Recurring","2026-04-23","2026-04-23","2026-04-23",1.0,1.0,"4pm-5pm","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 24/04/2026","High","Recurring","2026-04-24","2026-04-24","2026-04-24",1.0,1.0,"11am-12pm","","","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","Internal Meeting / Sync","Planned","Intern: Sadiq regd. Reporting to his HOD about working hours and task at higher level","High","Completed","2026-04-23","2026-04-23","2026-04-24",0.75,0.75,"9:15am-10am","23/04/2026- 0.15 24/04/2026- 0.30","Had a call with Intern:Sadiq. regd. the working hours and tasks during his internship. I have asked how to proceed with this to Prudhvi garu- asked to send at higher level. I have informed to Praneeth garu regd. the reporting process Praneeth garu provided the input of what things to add in the report. Composed mail and sent to his HOD.","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 25/04/2026","High","Recurring","2026-04-25","2026-04-25","2026-04-25",1.0,1.0,"4:15pm-5:15pm","","Routine sync.","","—","NVA-Coord"],
  ["Srivani","Internal Operations","Governance","N/A","Internal Meeting / Sync","Planned","DSR Dashboard meeting with Praneeth Konda garu","High","Completed","2026-04-25","2026-04-26","2026-04-25",0.5,0.5,"2pm-2:30pm","","Reviewed and signed off.","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Updation and validation of Synexa Leave tacker+Holidays list","High","Completed","2026-04-25","2026-04-25","2026-04-25",2.5,2.0,"2pm-4pm","","Closed out, no blockers.","","Others","NVA-Admin"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Prepare Leave policies doc #Firstdraft","High","Completed","2026-04-25","2026-04-25","2026-04-25",2.5,2.0,"9am-10am","","Wrapped up; notes shared with team.","","Others","NVA-Admin"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 27/04/2026","Low","Recurring","2026-04-27","2026-04-27","2026-04-27",1.0,1.0,"4:15pm-5:15pm","","Standing cadence.","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Blocked / Waiting","Send Primehire link to Candidate: Mukesh .K","High","On Hold","2026-04-27","2026-04-28","",1.0,1.0,"3:30pm-4:30pm","","Blocked on dependency.","","Others","NVA-Admin"],
  ["Srivani","Learning & R&D","Holistic","Student","Internal Meeting / Sync","Planned","Collect Standard BRD template from Srinivas Pykl garu","High","Completed","2026-04-27","2026-04-27","2026-04-27",0.25,0.25,"10:15am-10:30am","","received mail from Srinivas garu.the 5 files containing BRD,FRD,Testcases,frontend and backend technical design docs","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Student","Research and Analysis","Planned","Self Analysis of my documentation with standard documentation provided by Srinivas Pykl garu","High","Completed","2026-04-27","2026-04-27","2026-04-27",3.5,4.0,"3:15pm-4:15pm","","Delivered as planned.","BRD SELF Analysis","Planning","VA"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Prepared a separate Leave record doc of Full time employees and forwarded to Praneeth Kondagaru","High","Completed","2026-04-27","2026-04-27","2026-04-27",0.5,0.5,"12:15pm-12:45pm","","Prepared a separate monthly leave tracker from March 21-April 20 and forwarded to Praneeth Konda garu","https://docs.google.com/spreadsheets/d/1yfAYyTSuN28l0kPnoEBTSyNOY8OAftnefkoY9TldZA4/edit?usp=sharing","Others","NVA-Admin"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 28/04/2026","High","Recurring","2026-04-28","2026-04-28","2026-04-28",0.75,1.0,"2:30pm-3:30pm","","","","—","NVA-Coord"],
  ["Srivani","Client Bespoke Projects","SRM TDIP","Admin / Management","Internal Meeting / Sync","Planned","KT Meeting provided by Srinivas Pykl garu","High","Completed","2026-04-28","2026-04-29","2026-04-28",1.75,1.75,"10:15am-11:45am","","End to end KT has been provided by Srinivas Pyklgaru . I was assigned to write test cases on \"DEAN portal\". uploaded the KT meeting in the respective drive","https://drive.google.com/file/d/1MCEcQVxJSt9jWoL8Yql3qD4HMOI_Cw9s/view?usp=drive_link","—","NVA-Coord"],
  ["Srivani","Client Bespoke Projects","SRM TDIP","Admin / Management","QA & Testing","Planned","Preparing test cases on \"DEAN Portal\"","High","Completed","2026-04-28","2026-05-01","2026-05-01",23.5,27.5,"3:30pm-6pm","28/04/2026 - 5 29/04/2026- 8 30/04/2026 -8.5 01/05/2026- 6","written testcases until \"overview\" section need to write for remaining 4 submodules","https://docs.google.com/spreadsheets/d/1PdOCZYlSb8oU49QxKfF_4ov2f35k4HeQH5YK2hweiQc/edit?gid=1037374476#gid=1037374476","QA","VA"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Blocked / Waiting","Sadiq have requested for certain date leaves for his exams. Need to ask Prudhvi Raju Mantenagaru regarding further processing","High","On Hold","2026-04-28","2026-04-30","",1.0,1.0,"11am-12pm","28/04/2026- 0.40 05/05/2026- 0.20","He was informed at the time of hiring that leaves will be provided and later informed that it is informed the leaves would be LOP. Sadiq is requesting for 4 days leave in the mail I was asked to reach out Mini Maam(HR) for leave policies for intern. I have called her and sent the text regd the leave policies. Mail has been sent to Mini mam(HR) regarding the Intern Policy doc 05/05/2026- Reminder mail has been sent to Mini Maam(HR) 06/05/2026- No information has been provided on Sadiq issue and generic policies document will be forwarded by HR to Praneeth Konda garu","","Others","NVA-Admin"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Blocked / Waiting","ZOHO Details like invite and complete profile creation - contact person details are required from Mini Mam","High","On Hold","2026-04-29","2026-05-01","",1.0,1.0,"9am-10am","29/04/2026- 0.35 30/04/2026-0.15 05/05/2026- 0.10","Prudhvi garu informed to take the zoho contact person details but havent found the details. Praneeth Konda garu asked me to mail but dint get the confirmation from Prudhvi garu regarding CClist adding as the access and details are with Mini Mam(HR) I was asked to reach out Mini Maam(HR) for leave policies for intern. I have called her and sent the text regd the leavepolicies. Mail has been sent to Mini mam(HR) regarding the Zoho details 05/05/2026- Reminder mail has been sent to Mini Maam(HR) 06/05/2026- Individual mails have been sent to HR as she has informed to Praneeth Konda garu","","Others","NVA-Admin"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 30/04/2026","High","Recurring","2026-04-30","2026-04-30","2026-04-30",0.75,1.0,"3pm-4pm","","Still working on writing test cases","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 01/05/2026","High","Recurring","2026-05-01","2026-05-01","2026-05-01",1.0,1.0,"2pm-3pm","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 01/05/2026","High","Recurring","2026-05-01","2026-05-01","2026-05-01",0.25,0.25,"11:30am-11:45am","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 02/05/2026","High","Recurring","2026-05-02","2026-05-02","2026-05-02",0.25,0.25,"3:30pm-3:45pm","","","","—","NVA-Coord"],
  ["Srivani","Internal Tools","Holistic","N/A","Internal Meeting / Sync","Planned","DSR Dashboard KT Meeting with Praneeth Konda garu","High","Completed","2026-05-02","2026-05-01","2026-05-02",0.75,0.75,"11:15am-12pm","","Reviewed and signed off.","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Prepare Leave policies doc #Seconddraft","High","Completed","2026-05-02","2026-05-05","2026-05-05",6.0,6.0,"2pm-6pm","02/05/2026- 3 04/05/2026- 2.5 05/05/2026- 0.5","Praneeth garu asked to check the leave policies","https://docs.google.com/document/d/132MLA3mpYrujUWj_VQqO3OA4laW7mCPD_0qdUCSdmsI/edit?tab=t.0","Others","NVA-Admin"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Send Leave Record sheet to Team","High","Completed","2026-05-02","2026-05-02","2026-05-02",1.0,1.0,"10:15am-11:15am","","Two mails have been sent to VILS and Syneexa team for adding their leaves","","Others","NVA-Admin"],
  ["Srivani","Nxtagent Product","","N/A","Internal Meeting / Sync","Planned","WSR Review Meeting","High","Completed","2026-05-02","2026-05-01","2026-05-02",0.5,0.5,"2:15pm-2:45pm","","Praneeth garu and Srinivas garu have taken the WSR meeting. I have noted the MoM and mailed to Kiran garu","","—","NVA-Coord"],
  ["Srivani","Client Bespoke Projects","APSSDC","Both / Holistic","TechOps & Support","Planned","Client: AP Govt - Mapping reports","High","Completed","2026-05-02","2026-05-04","2026-05-05",4.0,5.25,"11:15am-12:45pm","02/05/2026- 2.5 03/05/2026- 1.5 04/05/2026- 1 05/05/2026- 0.15","315 reports have been mapped and forwarded the report links to Prudhvi garu and Srinivas garu till 2026-05-03 16:05pm 35 more reports have been mapped and forwarded the report links to Prudhvi garu and Srinivasgaru till 2026-05-04 10:26 AM 05/05/2026 update: checked and updated the status to Prudhvi garu 06/05/2026 update: New reports havent been generated","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=0#gid=0","TechOps","VA"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 02/05/2026","High","Recurring","2026-05-02","2026-05-02","2026-05-02",0.25,0.25,"10:30am-10:45am","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 04/05/2026","High","Recurring","2026-05-04","2026-05-04","2026-05-04",1.25,1.0,"9:30am-10:30am","","","","—","NVA-Coord"],
  ["Srivani","Client Bespoke Projects","APSSDC","Both / Holistic","TechOps & Support","Planned","Client: AP Govt - Mapping Names and Districts of 509 candidates names and districts out of 544 list","High","Completed","2026-05-04","2026-05-04","2026-05-04",2.0,2.0,"11:30am-1:30pm","","509 names and districts out of 544 users have been mapped and updated the data to Prudhvi garu and Srinivas garu till 2026-05-04 11:14 AM. Pending list (dint receive) are of 35 35 more reports have been mapped and forwarded the report links to Prudhvi garu and Srinivas garu till 2026-05-05 12:07 PM","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=0#gid=0","TechOps","VA"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 04/05/2026","High","Recurring","2026-05-04","2026-05-04","2026-05-04",0.25,0.25,"10:30am-10:45am","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 05/05/2026","High","Recurring","2026-05-05","2026-05-05","2026-05-05",1.75,1.5,"11:15am-12:45pm","","","","—","NVA-Coord"],
  ["Srivani","Client Bespoke Projects","APSSDC","Both / Holistic","TechOps & Support","Planned","Client: AP Govt - Verifying the roles","High","Completed","2026-05-05","2026-05-06","2026-05-05",1.0,1.0,"9am-10am","","Forwarded the reqd material-sheets and files to Nikhil Penumetchaand validated after the task","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=0#gid=0","TechOps","VA"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","HR POLICIES Validation and Review meeting with Praneeth Konda garu","High","Completed","2026-05-05","2026-05-05","2026-05-05",0.75,1.0,"9:30am-10:30am","","Praneeth garu has added comments to the documentation and asked me to validate points like non-negotiables,Health policies, incentives etc with Prudhvi garu updated the Prudhvi garu response to Praneeth garu i.e. to send a followup email to Nxtagent HR for getting ZOHO access for tracking leaves, policies related email that has been sent from my end to Nxtagent HR","https://docs.google.com/document/d/132MLA3mpYrujUWj_VQqO3OA4laW7mCPD_0qdUCSdmsI/edit?tab=t.0","Others","NVA-Admin"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","HR POLICIES Validation and Review meeting with Prudhvi Raju Mantena garu","High","Completed","2026-05-05","2026-05-05","2026-05-05",0.25,0.25,"9am-9:15am","","updated the Prudhvi Raju Mantena garu response to Praneeth Kondagaru i.e. to send a followup email to Nxtagent HR for getting ZOHO access for tracking leaves, policies related email that has been sent from my end to Nxtagent HR","https://docs.google.com/document/d/132MLA3mpYrujUWj_VQqO3OA4laW7mCPD_0qdUCSdmsI/edit?tab=t.0","Others","NVA-Admin"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Research and Analysis","Planned","Prepare the V3 Assessment creation documentation with standard (Delloite) BRD","High","Completed","2026-05-05","2026-05-06","2026-05-07",13.75,12.5,"10am-11am","05/05/2026 - 1 06/05/2026 - 5.5 07/05/2026 - 6","Prudhvi garu assigned task to go through the docuemntation (Deloitte BRD) and try to prepare the documentation.Once the documentation is preapred- willbe validated by dev team and then will implement to avoid architecture related issues) 06-06-2026- First working on 1 out 3 assessment types . Started preparing the \"OVERVIEW\" section and worked on User stories for a single assessment","https://docs.google.com/document/d/1V-Oe8L6VAFcqkzfoV3LLXqmejaisU5-mB25Rpp3YHCw/edit?tab=t.0","Planning","VA"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 05/05/2026","High","Recurring","2026-05-05","2026-05-05","2026-05-05",0.25,0.25,"11am-11:15am","","","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Mail to Team regd WFH and WFO Policy","High","Completed","2026-05-05","2026-05-05","2026-05-05",0.25,0.25,"3:30pm-3:45pm","","Team may Work from home(WFH) on Tuesdays, Thursdays, and Saturdays. However, it is mandatory for everyone to Work from the office (WFO) on Mondays, Wednesdays, and Fridays. work-from-home privileges will be revoked for any employee whose performance is negatively affected by this arrangement.","","Others","NVA-Admin"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 06/05/2026","High","Recurring","2026-05-06","2026-05-06","2026-05-06",1.0,1.0,"10:15am-11:15am","","Routine sync.","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","HR Pending information from HR has been conveyed byPraneeth Konda garu","High","Completed","2026-05-06","2026-05-07","2026-05-06",0.25,0.25,"11:15am-11:30am","","Praneeth garu discussed with HR and informed me that whoever hasnt received the ZOHO new links are asked to send a SS and mail to her.","","Others","NVA-Admin"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","ZOHO Pending invite links -Informing to the team and sending mail individually to HR as informed to Praneeth Kondagaru","High","Completed","2026-05-06","2026-05-05","2026-05-06",0.25,0.25,"3:30pm-3:45pm","","Informed to the team- Ram Katta Rahul Baskar whose links are on pending state and I have sent mail from my end. couldnt inform to Kartheek Kanumuru as he is on leave today(06/05/2026)","","Others","NVA-Admin"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 06/05/2026","High","Recurring","2026-05-06","2026-05-06","2026-05-06",0.25,0.25,"9:15am-9:30am","","Routine sync.","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 07/05/2026","High","Recurring","2026-05-07","2026-05-07","2026-05-07",0.25,0.25,"10am-10:15am","","","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Research and Analysis","Planned","BRD Draft #V1 sent to Prudhvi Raju Mantena garu for validation","High","Completed","2026-05-07","2026-05-07","2026-05-07",0.5,0.5,"12pm-12:30pm","","Forwarded to Prudvi garu,Praneeth garu and Srinivas garu for validation","V1 Assessment #BRD","Planning","VA"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 07/05/2026","High","Recurring","2026-05-07","2026-05-07","2026-05-07",0.25,0.25,"4:30pm-4:45pm","","Routine sync.","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Other","Planned","Daily Standup Call 08/05/2026","High","Recurring","2026-05-08","2026-05-08","2026-05-08",0.75,1.0,"4pm-5pm","","","","Others","NVA-Admin"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Mail to team about adding me to the CC list while asking for LEAVE or WFH requests","High","Completed","2026-05-08","2026-05-09","2026-05-08",0.5,0.5,"9am-9:30am","","Wrapped up; notes shared with team.","","Others","NVA-Admin"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Research and Analysis","Planned","Prepare the V3 Assessment creation documentation with standard (Delloite) FRD","High","Completed","2026-05-08","2026-05-09","2026-05-08",3.5,4.0,"11:15am-3:15pm","","While BRD is being validated, I am parallely working on preparing FRD as per standard documentation.","https://docs.google.com/document/d/1-ryCzuWaGX9XHT1azu6RtPz9t_3GnaGZ8-4YMoxLQ_4/edit?tab=t.0","Planning","VA"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 08/05/2026","High","Recurring","2026-05-08","2026-05-08","2026-05-08",0.25,0.25,"4:30pm-4:45pm","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 09/05/2026","High","Recurring","2026-05-09","2026-05-09","2026-05-09",0.75,1.0,"10:15am-11:15am","","","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Meeting regarding Metrics Framework Discussion","High","Completed","2026-05-09","2026-05-08","2026-05-09",1.0,1.0,"3:15pm-4:15pm","","Discussion focused on defining and standardizing the assessment metrics framework, communication metrics, proctoring parameters, scoring mechanisms, transcript processing, and industry benchmark alignment for the upcoming assessment platform versions.","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Research and Analysis","Planned","MoM regarding Metrics Framework Discussion","High","Completed","2026-05-09","2026-05-10","2026-05-09",0.75,1.0,"2:30pm-3:30pm","","Done — handed over for next step.","https://docs.google.com/document/d/lKPoh3pKMz","Planning","VA"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Status meeting - Metrics Framework","High","Recurring","2026-05-09","2026-05-09","2026-05-09",0.5,0.5,"11am-11:30am","","","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Research and Analysis","Planned","Metrics Framework Task - COMMUNICATION METRICS","High","In Progress","2026-05-09","2026-05-15","",22.5,26.5,"12/05/2026 - 11:00-12:15 , 2:00-4:15, 04:40 - 5:40 13/05/2026 - 11:00-12:00, 12:30-01:00,2:30-4:00,05:15-05:45 14/05/2026 - 11:30-12:00, 12:30-01:30,02:00-05:00 15/05/2026 - 11:30-1,2:30-5:30 16/05/2026- 03:30- 06:00 18/05/2026- 12:00-1:00,2:00-2:30,04:30-05:30,6:45-7:45","09/05/2026- 1 11/05/2026 - 4.5 12/05/2026 - 4.5 13/05/2026- 3.5 14/05/2026- 4.5 15/05/2026- 5.5 16/05/2026- 2.5 18/05/2026- 3.5","I have currently picked up the Communication Metrics section and started working on: Technical communication metrics Gathered existing previous research","https://docs.google.com/spreadsheets/d/1ATjVEFdj9agZixcg7BioZk1T23lUPBRLUOjYvD3BUqg/edit?gid=0#gid=0","Planning","VA"],
  ["Srivani","Internal Operations","Governance","N/A","TechOps & Support","Planned","New DSR Filling","High","Completed","2026-05-09","2026-05-09","2026-05-09",1.75,2.0,"12pm-2pm","","","","TechOps","VA"],
  ["Srivani","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Review Meeting","High","Completed","2026-05-09","2026-05-09","2026-05-09",0.25,0.25,"11am-11:15am","","I was asked to finish the New DSR sheet filling and informed that i have been provided with the Metrics framework task","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 11/05/2026","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.0,1.5,"12:30pm-2pm","","","","—","NVA-Coord"],
  ["Srivani","Internal Operations","Governance","N/A","Internal Meeting / Sync","Reactive / Unplanned","Clarity on HR tasks- responsibilties from my end","High","Completed","2026-05-11","2026-05-10","2026-05-11",1.0,1.0,"2pm-3pm","","Sent a mail to Leadership team and requested to provide proper role clarity, access alignment, and process communication so that I can support the activities effectively and ensure smooth coordination without operational gaps or misunderstandings as few things like credentials were not forwarded yet they have said that i have changed the password from my end- to avoid these miscommynications and misunderstandings i had a call with prudhvi@vils.ai garu and Praneeth nxtagent garu","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Status meeting - Metrics Framework","High","Recurring","2026-05-11","2026-05-11","2026-05-11",0.5,0.5,"11am-11:30am","","I have presented the existing metrics - in this format like Metric existing Formula need of change in existing formula, Revised Formula(if any), HOW TO CALCULATE,Reference - Pronunciation . I have got two more sub metrics like - Phoneme Accuracy,Prosody,Word Stress Accuracy . I have presented the formula- Srinivas nxtagent garu asked to research about the tool for automatic calculation of above said metrics- continuing in doing that along with other metrics","https://docs.google.com/spreadsheets/d/1ATjVEFdj9agZixcg7BioZk1T23lUPBRLUOjYvD3BUqg/edit?gid=1776969110#gid=1776969110","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 11/05/2026","High","Recurring","2026-05-11","2026-05-11","2026-05-11",0.5,0.5,"11am-11:30am","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 12/05/2026","High","Recurring","2026-05-12","2026-05-12","2026-05-12",1.0,1.0,"10:00-11:00","","","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Mail to Team regd \"Submission of Leave Details and WFH Requests \"","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.5,0.5,"12:00-12:30","","Submission of Leave Details and WFH Requests Mails have been sent to Synexa and VILS team members","","Others","NVA-Admin"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Consolidated the List of received Leave Details from Teammembers - Synexa and VILS \"","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.5,0.5,"12:30-01:00","","I have received Synexa - 8 out of 9 members leave updates - Pending: Srikar I have received VILS - 2 out of 3 members leave updates - Pending: Pranat","My HR Leave Tracker 2026","Others","NVA-Admin"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Status meeting - Metrics Framework","High","Recurring","2026-05-12","2026-05-12","2026-05-12",0.5,0.5,"04:15-04:45","","I have provided the status of existing formula, revised formula - interconnected formula along with reference, tools(if any) to caluculate for our existing metrics in communication aspects. Srinivas nxtagent garu asked to forward my research document. I have mailed and will be working on new metrics.","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 12/05/2026","High","Recurring","2026-05-12","2026-05-12","2026-05-12",0.5,0.5,"4:30pm-5pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 13/05/2026","High","Recurring","2026-05-13","2026-05-13","2026-05-13",1.0,1.0,"10:00-11:00","","","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=2075904753#gid=2075904753","—","NVA-Coord"],
  ["Srivani","Client Bespoke Projects","APSSDC","Both / Holistic","TechOps & Support","Reactive / Unplanned","Client: AP Govt - Mapping reports","High","In Progress","2026-05-13","2026-05-13","",8.25,11.0,"13/05/2026-->12:00- 12:30 , 2:00-2:15, 03:30-03:40, 05:15-05:20 14/05/2026-->11:00- 11:30 , 12:30-01:00 , 03:00-03:30, 05:00-05:45 15/05/2026--> 11:00-11:30 , 1:00-1:30, 2:00-2:30, 04:00-04:30 16/05/2026 --> 09:20-09:30, 10:30-01:30 18/05/2026 --> 11:30-12:00, 02:30-04:00, 06:15-06:45","13/05/2026 - 1 14/05/2026 - 2.25 15/05/2026 - 2 16/05/2026 - 3.25 18/05/2026 - 2.5","13/05/2026 Received second batch of 250 links. Mapped 9 reports of First batch and 2 reports of Second batch. Updated status to Prudhvi Raju Mantena garu and Srinivas Pykl garu till till 2026-05-013 16:44 PM 14/05/2026 - Received secnd batch - 98 report links. Mapped 2 reports of First batch . Updated status to Prudhvi Raju Mantena garu and Srinivas Pykl garu till 2026-05-14 16:41 PM 15/05/2026 - Mapped and received a total of first batch: 15 second batch: 108 and updated status to both Prudhvi Raju Mantena garu and Srinivas Pykl garu 16/05/2026 - updated the completed status of : Total Candidates 509 Reports Rxd 487 Portal Updated Status 441 Pending - Portal Updation 46 Pending - Candidate End 22 (18+4){Pending : Link sent ONCE 18 Pending : Link sent TWICE 4}","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=1303017151#gid=1303017151","TechOps","VA"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Status meeting - Metrics Framework","High","Recurring","2026-05-13","2026-05-13","2026-05-13",1.0,1.0,"04:10-05:10","","I have worked on 4 metrics and one suggestion. Out of 4, 2 metrics were selected and Srinivas nxtagent garu asked me to work on it - Answer structure score and Technical Explanation Depth (TED Score),Need to mention the tool links for PRONUNCIATION metric","https://docs.google.com/spreadsheets/d/1bByPGilOifADKog46qLRdWLTsyNZIlIZsxP6vF2dKEI/edit?gid=1425589086#gid=1425589086","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 13/05/2026","High","Recurring","2026-05-13","2026-05-13","2026-05-13",0.5,0.5,"05:45-06:15","","Routine sync.","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 14/05/2026","High","Recurring","2026-05-14","2026-05-14","2026-05-14",1.0,1.0,"10:00-11:00","","","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=2075904753#gid=2075904753","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Status meeting - Metrics Framework","High","On Hold","2026-05-14","2026-05-14","2026-05-14",0.5,0.5,"2pm-2:30pm","","Srinivas nxtagent garu cancelled the meeting due to network issues and asked to continue with the research. This task has been postponed to 18/05/2026","https://docs.google.com/spreadsheets/d/1ATjVEFdj9agZixcg7BioZk1T23lUPBRLUOjYvD3BUqg/edit?gid=1776969110#gid=1776969110","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 14/05/2026","High","Recurring","2026-05-14","2026-05-14","2026-05-14",0.5,0.5,"05:45-06:15","","Daily touchpoint.","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 15/05/2026","High","Recurring","2026-05-15","2026-05-15","2026-05-15",0.75,0.75,"10:00-10:45","","Routine sync.","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=2075904753#gid=2075904753","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 15/05/2026","High","Recurring","2026-05-15","2026-05-15","2026-05-15",0.25,0.25,"05:45-06:05","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 16/05/2026","High","Recurring","2026-05-16","2026-05-16","2026-05-16",0.5,0.5,"10:00-10:30","","","https://docs.google.com/spreadsheets/d/1RNh3Njm5Rq6UsBswTnGMCeDRLY0PRsweXUOxeJ9yFSQ/edit?gid=2075904753#gid=2075904753","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Review Meeting","High","Completed","2026-05-16","2026-05-16","2026-05-16",0.5,0.5,"2:30-2:40 - meeting 2:40-3:00-MoM","","I have been asked to answer for Deadlines Clearer Communication Priority Shifts Career Growth DSR. updated to kiran@nxtagent.ai garu and sent MoM to leadership team","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 18/05/2026","High","Recurring","2026-05-18","2026-05-18","2026-05-18",0.5,0.5,"10:00-10:30","","Standing cadence.","","—","NVA-Coord"],
  ["Srivani","Internal Operations","HR Ops","N/A","HR & Governance","Planned","Updating the Leave record sheet and verifying with the team leave sheet","High","Completed","2026-05-18","2026-05-18","2026-05-18",1.0,1.0,"10:30-11:30","","Leave and wfh records have been updated in my reference sheet and verified the team entires in their respective leave sheets","My HR Leave Tracker 2026","Others","NVA-Admin"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Status meeting - Metrics Framework","High","Completed","2026-05-18","2026-05-18","2026-05-18",0.5,0.5,"04:00-04:30","","Srinivas nxtagent garu have asked to schedule the final review meeting on 19/05/2026 at 3pm","https://docs.google.com/spreadsheets/d/1ATjVEFdj9agZixcg7BioZk1T23lUPBRLUOjYvD3BUqg/edit?gid=1776969110#gid=1776969110","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Status Call","Planned","Status call 18/05/2026","High","Recurring","2026-05-18","2026-05-18","2026-05-18",0.5,0.5,"05:45-05:15","","","","—","NVA-Coord"],
  ["Srivani","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 19/05/2026","High","Recurring","2026-05-19","2026-05-19","2026-05-19",1.0,1.0,"10:00-11:00","","","","—","NVA-Coord"],
  ["Srivani","Learning & R&D","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Final Status meeting - Metrics Framework","High","Not Started","2026-05-19","2026-05-19","2026-05-19",0.5,0.5,"9:30am-10am","","Scheduled to begin shortly.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-21","2026-04-21","2026-04-21",1.5,1.5,"12:30- 2:00pm","","Routine sync.","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","DSR Management","N/A","TechOps & Support","Planned","DSR consolidation","High","Completed","2026-04-21","2026-04-21","2026-04-21",3.5,4.0,"4pm-6pm","","Closed out, no blockers.","","TechOps","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-22","2026-04-21","2026-04-22",1.0,1.0,"11:30am-12:30pm","","","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","Holistic","N/A","TechOps & Support","Planned","Meeting with Kartheek regarding Content Upload","High","Completed","2026-04-22","2026-04-22","2026-04-22",1.0,1.0,"10am-11am","","","","TechOps","VA"],
  ["Nikhil","Learning & R&D","Holistic","Both / Holistic","Planning & Requirements","Planned","Finalising the BRD and FRD template","High","Completed","2026-04-22","2026-04-24","2026-04-24",9.0,12.0,"3:15pm-5:45pm","22/04/2026: 04:00:00 23/04/2026 : 04:00:00 24/04/2026 04:00:00","","","Planning","VA"],
  ["Nikhil","Nxtagent Product","Holistic","N/A","TechOps & Support","Planned","Content upload for AI Assessment Tool for Demo Purposes","High","Completed","2026-04-23","2026-04-23","2026-04-23",2.0,1.5,"11am-12:30pm","","Delivered as planned.","","TechOps","VA"],
  ["Nikhil","Nxtagent Product","Holistic","Both / Holistic","TechOps & Support","Planned","Ops Strategy Meeting","High","Completed","2026-04-24","2026-04-25","2026-04-24",2.5,2.0,"10am-12pm","","Closed out, no blockers.","","TechOps","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-25","2026-04-24","2026-04-25",0.75,1.0,"3pm-4pm","","Routine sync.","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","Academic Agent","Student","TechOps & Support","Planned","Academic Agent SRM - AP Update for all 6 subjects","High","Completed","2026-04-25","2026-04-25","2026-04-25",5.0,4.0,"11:30am-2:30pm","","Done — handed over for next step.","","TechOps","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-27","2026-04-26","2026-04-27",1.0,1.0,"9:15am-10:15am","","Daily touchpoint.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","DSR Management","N/A","TechOps & Support","Reactive / Unplanned","Employee Efforts calculation","High","Completed","2026-04-27","2026-04-26","2026-04-27",2.5,3.5,"2:15pm-4:15pm","","","","TechOps","VA"],
  ["Nikhil","Nxtagent Product","Holistic","Both / Holistic","TechOps & Support","Planned","Gone through the Technical Documents shared by Srinivas","High","Completed","2026-04-27","2026-04-28","2026-04-27",2.25,2.5,"2:30pm-3:30pm","","Done — handed over for next step.","","TechOps","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-28","2026-04-28","2026-04-28",0.75,1.0,"9:30am-10:30am","","Standing cadence.","","—","NVA-Coord"],
  ["Nikhil","Client Bespoke Projects","SRM TDIP","Admin / Management","QA & Testing","Planned","KT meeting for the Entire TDIP Portal( Admin, Faculty , Leadership , Dean , HOD Portals)","High","Completed","2026-04-28","2026-04-29","2026-04-28",1.75,2.0,"9:30am-11:30am","","","","QA","VA"],
  ["Nikhil","Client Bespoke Projects","SRM TDIP","Admin / Management","QA & Testing","Planned","Preparing Test Cases for Leadership Module","High","Completed","2026-04-28","2026-05-30","2026-05-01",17.25,23.0,"3:15pm-6:15pm","28/04/2026 : 03:00:00 29/04/2026 : 06:00:00 30/04/2026: 07:00:00 01/05/2026 : 07:00:00","Wrapped up; notes shared with team.","https://docs.google.com/spreadsheets/d/RIlPxUkJzZ","QA","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-29","2026-04-29","2026-04-29",1.0,1.0,"10:15am-11:15am","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-30","2026-05-01","2026-04-30",1.0,1.0,"12:15pm-1:15pm","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-01","2026-05-01","2026-05-01",1.25,1.0,"3pm-4pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-02","2026-05-02","2026-05-02",0.75,1.0,"3:15pm-4:15pm","","","","—","NVA-Coord"],
  ["Nikhil","Internal Tools","Holistic","N/A","Internal Meeting / Sync","Planned","DSR Dashboard KT Meeting with Praneeth Konda","High","Completed","2026-05-02","2026-05-01","2026-05-02",0.75,0.75,"9am-9:45am","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Status Call","Planned","WSR Review Meeting","High","Completed","2026-05-02","2026-05-01","2026-05-02",0.25,0.25,"12:15pm-12:30pm","","Wrapped up; notes shared with team.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-04","2026-05-05","2026-05-04",1.0,1.0,"10am-11am","","","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","Interview Agent","Both / Holistic","TechOps & Support","Planned","HR Questions for Mock Interview","High","Completed","2026-05-04","2026-05-07","2026-05-08",12.5,10.0,"4:15pm-5:45pm","04/05/2026 : 03:00:00 05/05/2026 : 03:00:00 08/05/2026 : 04:00:00","Done — handed over for next step.","","TechOps","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-05","2026-05-04","2026-05-05",1.0,1.0,"2pm-3pm","","","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","Holistic","Both / Holistic","TechOps & Support","Reactive / Unplanned","AP Govt - Mapping Test Takers with their Designations","High","Completed","2026-05-05","2026-05-05","2026-05-05",1.0,1.0,"4:15pm-5:15pm","","","","TechOps","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-06","2026-05-07","2026-05-06",1.0,1.0,"4:30pm-5:30pm","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-08","2026-05-09","2026-05-08",1.0,1.0,"12:15pm-1:15pm","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-08","2026-05-09","2026-05-08",1.0,1.0,"3pm-4pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","DSR Management","N/A","TechOps & Support","Planned","DSR Migration","High","Completed","2026-05-08","2026-05-08","2026-05-08",0.75,0.75,"11:15am-12pm","","Closed out, no blockers.","","TechOps","VA"],
  ["Nikhil","Nxtagent Product","Holistic","Student","Research and Analysis","Planned","R&D - Framework for report's Metric - Technical","High","In Progress","2026-05-09","2026-05-15","",29.75,35.0,"12/05/2026 : 11AM - 12 : 30PM ; 5 PM - 5: 45PM 13/05/2026: 11AM - 1:45 PM ; 2:30 PM - 4PM 14/05/2026 : 11AM - 2PM ; 3PM - 5:30PM 15/05/2026: 11AM - 2PM ; 3PM - 5:30PM 16/05/2026: 11:30 AM - 1PM ; 2PM - 3:30PM 18/05/2026 : 12PM - 2PM ; 3PM - 4PM, 4:30 -5:30PM","09/05/2026 : 5 hrs 11/05/2026: 5hr 12/05/2026: 2.5hr 13/05/2026 : 4.5hr 14/05/2026 : 5.5hr 15/05/2026 : 5.5hr 16/05/2026: 3hr 18/05/2026 : 4hr","Mid-way; continuing tomorrow.","","Planning","VA"],
  ["Nikhil","Nxtagent Product","Holistic","Student","Research and Analysis","Planned","Meeting regarding the progress framework","High","Completed","2026-05-09","2026-05-10","2026-05-09",0.5,0.5,"12:15pm-12:45pm","","Delivered as planned.","https://docs.google.com/document/d/A4KR1VxavU","Planning","VA"],
  ["Nikhil","Nxtagent Product","Holistic","Both / Holistic","Research and Analysis","Planned","Meeting regarding Metrics Framework Discussion","High","Completed","2026-05-09","2026-05-10","2026-05-09",1.25,1.0,"2:30pm-3:30pm","","Prudhvi , Praneeth , Srinivas , Srivani and Myself are in the meeting we discussed about our next tasks ,and we were told ot work on the metric that benefit the students and comeup with the new metrics possible. i have been assigned to work Technical Report's metrics.","","Planning","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-09","2026-05-09","2026-05-09",0.5,0.5,"12pm-12:30pm","","Routine sync.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.5,1.5,"3:30pm-5pm","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Status Call","High","Recurring","2026-05-11","2026-05-12","2026-05-11",1.25,1.0,"10:30am-11:30am","","","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","Holistic","Student","Research and Analysis","Planned","Meeting regarding the progress framework","High","Completed","2026-05-11","2026-05-10","2026-05-11",0.5,0.5,"9:30am-10am","","Got feedback from Srinivas , that most of the metrics are relevant to our existing one. Try find new metrics where needed aliging to our strengths.","https://docs.google.com/document/d/CdxnuVxUZp","Planning","VA"],
  ["Nikhil","Nxtagent Product","IRI","Student","TechOps & Support","Reactive / Unplanned","Vasavi IRI Content fromatting and upload","High","Completed","2026-05-12","2026-05-13","2026-05-12",2.5,3.5,"12:30PM - 2PM 3PM - 5PM","","Done — handed over for next step.","","TechOps","VA"],
  ["Nikhil","Client Bespoke Projects","SRM TDIP","N/A","TechOps & Support","Reactive / Unplanned","SRM TDIP Meeting Recording for client","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.75,1.0,"5:45PM - 6 :45PM","","Delivered as planned.","","TechOps","VA"],
  ["Nikhil","Nxtagent Product","Holistic","Student","Research and Analysis","Planned","Meeting regarding the progress framework","High","Completed","2026-05-13","2026-05-12","2026-05-13",1.25,1.0,"4PM - 5PM","","Got feedback from Srinivas , to deep dive few highlighted metrics.","","Planning","VA"],
  ["Nikhil","Nxtagent Product","Holistic","N/A","TechOps & Support","Reactive / Unplanned","Meeting with Kartheek regarding Content Upload KT","High","Completed","2026-05-13","2026-05-13","2026-05-13",0.5,0.5,"2PM - 2:30PM","","","","TechOps","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-13","2026-05-13","2026-05-13",1.0,1.0,"10AM- 11AM","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Status Call","High","Recurring","2026-05-13","2026-05-12","2026-05-13",0.5,0.5,"5:45PM: 6:15PM","","Standing cadence.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-14","2026-05-14","2026-05-14",0.75,0.75,"10AM - 10:45AM","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Status Call","High","Recurring","2026-05-14","2026-05-13","2026-05-14",0.5,0.5,"05:45PM - 06:15 PM","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-15","2026-05-15","2026-05-15",0.75,0.75,"10AM - 10:45AM","","Routine sync.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Status Call","High","Recurring","2026-05-15","2026-05-16","2026-05-15",0.25,0.25,"12:30pm-12:45pm","","Standing cadence.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-16","2026-05-16","2026-05-16",0.5,0.5,"10AM - 10:30AM","","","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Status Call","Planned","WSR Review Meeting","High","Completed","2026-05-16","2026-05-15","2026-05-16",0.5,0.5,"4:30pm-5pm","","Meeting and Mail regarding Weekly Feedback Report","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","IRI","Student","TechOps & Support","Reactive / Unplanned","RVRJC IRI Content formatting and Upload","High","Completed","2026-05-17","2026-05-19","2026-05-18",3.5,4.0,"17/05/2026: 11AM - 2PM 18/05/2026: 12AM - 1AM","","","","TechOps","VA"],
  ["Nikhil","Nxtagent Product","Holistic","Student","Research and Analysis","Planned","Meeting regarding the progress framework","High","Completed","2026-05-18","2026-05-18","2026-05-18",0.5,0.5,"4PM - 4:30PM","","had to Stop the meeting in middle as srinivas has another meeting to attend and told me schedule it for tomorrow","https://docs.google.com/document/d/AEAw3CjkGO","Planning","VA"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Status Call","High","Recurring","2026-05-18","2026-05-19","2026-05-18",0.5,0.5,"12:15pm-12:45pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Nikhil","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-19","2026-05-19","2026-05-19",1.0,0.75,"4pm-4:45pm","","","","—","NVA-Coord"],
  ["Nikhil","Nxtagent Product","Holistic","Student","Research and Analysis","Planned","Meeting regarding the progress framework","High","Not Started","2026-05-19","2026-05-21","",2.0,1.5,"2:30pm-4pm","","Queued for this sprint.","https://docs.google.com/document/d/uEvqrK2IGl","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily standup call21/4/2026","High","Recurring","2026-04-21","2026-04-23","",0.5,0.5,"12:30pm-1pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","SRM TDIP-ADMIN PORTAL-writing cases for Subject","High","Completed","2026-04-20","2026-04-23","2026-04-23",10.5,9.5,"3:15pm-5:45pm","20/04/2026-30 21/04/2026-2hrs 22/04/2026-4hrs 23/04/2026-3hrs","Tested in Android and windows ,Testing negative scenarios - Not talking,wront answers , ChatGpt , Key words, question Repeating, correct answer, Different language,low voice,chatgpt speech -Testing done in andriod phone","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","Student Common Features","Student","QA & Testing","Blocked / Waiting","Negative Testing - Nxtagent Students all the agents","High","On Hold","2026-04-21","2026-04-23","2026-04-23",3.5,4.5,"10:15am-2:15pm","21/04/2026-3hrs30 min 22/04/2026-1hr","Waiting on stakeholder input.","https://docs.google.com/spreadsheets/d/GAUuRqphlh","QA","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 22/04/2026","High","Recurring","2026-04-22","2026-04-22","2026-04-22",1.0,1.0,"10am-11am","","Daily touchpoint.","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 23/04/2026","High","Recurring","2026-04-23","2026-04-23","2026-04-23",0.75,1.0,"11am-12pm","","Started writing test cases for Batches in admin","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 24/04/2026","High","Recurring","2026-04-24","2026-04-24","2026-04-24",0.75,1.0,"9:30am-10:30am","","Routine sync.","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Blocked / Waiting","SRM TDIP-ADMIN PORTAL-writing cases for Batches","High","On Hold","2026-04-24","2026-04-27","",5.25,7.0,"11:30am-1pm","24/04/2026-3hrs 25/04/2026-3hrs","","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","SRM TDIP API KT meeting with srikar@nxtagent.ai","High","Completed","2026-04-24","2026-04-23","2026-04-24",1.0,1.5,"2:15pm-3:45pm","","KT meeting for faculty in notes and profile with out forget password","https://docs.google.com/document/d/v7p1heEJQj","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 25/04/2026","High","Recurring","2026-04-25","2026-04-25","2026-04-25",1.25,1.0,"9am-10am","","KTesting done in srinivas profile and notes no bugs found,doubts are there","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","SRM TDIP KT for notes and profile from Rahul palamarthi","High","Completed","2026-04-25","2026-04-26","2026-04-25",1.0,1.0,"2:30pm-3:30pm","","Done — handed over for next step.","https://docs.google.com/document/d/4sKAJd7gVM","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Srm tdip testing for NOTES and PROFILE in faculty portal","High","Completed","2026-04-25","2026-04-24","2026-04-25",1.25,1.5,"10am-11:30am","","Notes complted with 200 testcases","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 27/04/2026","High","Recurring","2026-04-27","2026-04-26","2026-04-27",1.25,1.5,"12:15pm-1:45pm","","Explained which module completed in faculty portal","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for FACULTY portal- NOTES and Profile","High","Completed","2026-04-27","2026-04-29","2026-04-28",10.0,10.0,"11am-12:30pm","27/04/2026-5hrs 28/04/2026-5hrs","Meeting regarding changes and doubts in syllabus planning","https://docs.google.com/document/d/r1eoqXKXmh","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Explaning FACULTY portal- NOTES and Profile to Prudhvi Raju Mantena","High","Completed","2026-04-27","2026-04-27","2026-04-27",0.25,0.25,"11am-11:15am","","Meeting regarding doubts and improvement in Notes","https://docs.google.com/document/d/XKZ5BDsyqH","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Meeting with Vatsav Pothuri regarding Syllabus planning changes","High","Completed","2026-04-27","2026-04-26","2026-04-27",0.75,0.75,"2pm-2:45pm","","","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Meeting with Rahul palamarthi regarding doubts in Notes","High","Completed","2026-04-27","2026-04-26","2026-04-27",0.5,0.5,"10:30am-11am","","KT meeting regarding all portals in SRM TDIP by Srinivas Pykl","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 28/04/2026","High","Recurring","2026-04-28","2026-04-28","2026-04-28",1.0,1.5,"2pm-3:30pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting with Srinivas Pykl for SRM TDIP -All Portals","High","Completed","2026-04-28","2026-04-28","2026-04-28",1.75,2.0,"2:15pm-4:15pm","","165 test cases completed , subsitute teacher card and each session expand test cases remaining Completed test cases by 29/04/2026- total 370 test cases","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 29/04/2026","High","Recurring","2026-04-29","2026-04-30","2026-04-29",1.0,1.5,"11:15am-12:45pm","","Routine sync.","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Syllabus planning","High","Completed","2026-04-29","2026-04-29","2026-04-29",10.0,8.0,"11:15am-3:15pm","","KT given by Rahul palamarthi subsitute faculty kt need to be fully done","https://docs.google.com/document/d/PyVcfphV1Z","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 30/04/2026","High","Recurring","2026-04-30","2026-05-01","2026-04-30",1.0,1.5,"12pm-1:30pm","","Started tesing syllabus planning and bugs are added in the defects sheet","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting for syllabus planning in faculty portal of SRM TDIP by Rahul palamarthi","High","Completed","2026-04-30","2026-04-30","2026-04-30",2.5,2.5,"2:15pm-4:45pm","","Settings page testcases completed 20 test cases came","https://docs.google.com/document/d/dqir2EbNXS","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing syllabus planning in faculty portal of SRM TDIP","High","Completed","2026-04-30","2026-04-29","2026-04-30",2.75,3.0,"2:15pm-3:15pm","","Started test cases in sessions -89 complted","https://docs.google.com/document/d/0h6Oj5sRzD","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Settings page","High","Completed","2026-04-30","2026-04-30","2026-04-30",0.75,0.75,"12:30pm-1:15pm","","Done — handed over for next step.","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Sessions","High","Completed","2026-04-30","2026-04-29","2026-04-30",2.0,2.5,"11:15am-1:15pm","30/4/2026-2hrs 1/05/2026-8hrs","","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 01/05/2026","High","Recurring","2026-05-01","2026-04-30","2026-05-01",2.0,1.5,"11:30am-1pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 2/05/2027","High","Recurring","2026-05-02","2026-05-03","2026-05-02",1.0,1.0,"4pm-5pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT by Rahul palamarthi for sessions","High","Completed","2026-05-02","2026-05-03","2026-05-02",1.25,1.5,"12:15pm-1:45pm","","","https://docs.google.com/document/d/x1ztD4x9XO","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing sessions in Faculty portal","High","Completed","2026-05-02","2026-05-05","2026-05-04",4.0,4.75,"9am-12pm","02/05/2026- 3hrs 30 min 03/05/2026-2hrs","","https://docs.google.com/document/d/g0g4ai18eW","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 5/05/2027","High","Recurring","2026-05-05","2026-05-06","2026-05-05",1.0,1,"3pm-4pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Insights","High","Completed","2026-05-05","2026-05-06","2026-05-05",7.0,5.5,"11:30am-3:30pm","","","https://docs.google.com/document/d/HMoQrof8VR","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting by Rahul palamarthi for Overview in faculty portal","High","Completed","2026-05-05","2026-05-06","2026-05-05",1.0,1.5,"10:30am-12pm","","","https://docs.google.com/document/d/XsxjGJXke1","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 6/05/2027","High","Recurring","2026-05-06","2026-05-06","2026-05-06",1.0,1.0,"12:30pm-1:30pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"Overview\" in faculty portal","High","Completed","2026-05-06","2026-05-06","2026-05-06",2.75,2.75,"3pm-5:30pm","","","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing test cases for INSIGHTS for new changes","High","Completed","2026-05-06","2026-05-05","2026-05-06",1.25,1.5,"12:15pm-1:45pm","","Wrapped up; notes shared with team.","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting by Rahul palamarthi for INSIGHTS in faculty portal","High","Completed","2026-05-06","2026-05-06","2026-05-06",1.0,1.0,"10:15am-11:15am","","Wrapped up; notes shared with team.","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"INsights\" in faculty portal","High","In Progress","2026-05-06","2026-05-09","2026-05-09",5.5,5.5,"3:15pm-4:15pm","06/05/2026-2hrs 30 min 08/07/2026-3 hrs","Given kT meeting for 2 cards Teaching time and syllabus prograss","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 7/05/2027","High","Recurring","2026-05-07","2026-05-08","2026-05-07",1.0,1.0,"11am-12pm","","testing completed in Overview no bugs found","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting by Rahul palamarthi for Overview in faculty portal","High","Completed","2026-05-07","2026-05-06","2026-05-07",5.0,4.0,"2:30pm-5pm","","","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"overview\" in faculty portal","High","Completed","2026-05-07","2026-05-08","2026-05-08",5.0,4.0,"2:15pm-3:45pm","07/05/2026-1hr 08/05/2026-3hrs","","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 8/05/2027","High","Recurring","2026-05-08","2026-05-08","2026-05-08",1.0,1.0,"3pm-4pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 9/05/2027","High","Recurring","2026-05-09","2026-05-10","2026-05-09",1.0,1.0,"9:30am-10:30am","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Fixed bugs retesting by follow up Rahul palamarthi","High","Not Started","2026-05-09","2026-05-09","2026-05-09",1.0,1,"3:15pm-4:15pm","","Pending kickoff.","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","Performance review by Kiran Kumar Sesha Praneeth nxtagent and writing EMAIL","High","Completed","2026-05-09","2026-05-09","2026-05-09",0.25,0.25,"4pm-4:15pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","Holistic","Both / Holistic","Planning & Requirements","Planned","Filling the Synexa DSR sheet filling","High","Completed","2026-05-09","2026-05-09","2026-05-09",0.75,0.75,"3:15pm-4pm","","Delivered as planned.","https://docs.google.com/document/d/71S87XwXaH","Planning","VA"],
  ["Ram Charan","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 11/05/2027","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.5,1.5,"3:30pm-5pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Batches in Admin","High","Completed","2026-05-11","2026-05-11","2026-05-11",7.5,6.0,"9:30am-11am","","completed testcases in Batches total158","https://docs.google.com/document/d/M6uLONCROh","Planning","VA"],
  ["Ram Charan","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 12/05/2026","High","Recurring","2026-05-12","2026-05-11","2026-05-12",0.75,1.0,"10:00-11:00","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Test case results for all modules in Faculty portal","High","Completed","2026-05-12","2026-05-11","2026-05-12",2.25,3.0,"11:00-2:00","","divided half of the modules and Completed test status and new sheet prepared and uploaded in the drive","https://docs.google.com/document/d/Hyx6RHKT2O","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (Quick Assign)","High","Completed","2026-05-12","2026-05-13","2026-05-12",3.5,2.75,"3:00-5:40","","80 test cases completed","","Planning","VA"],
  ["Ram Charan","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 14/05/2026","High","Recurring","2026-05-14","2026-05-13","2026-05-14",1.0,1.0,"3:15pm-4:15pm","","Standing cadence.","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing Institute module in Ops-ADMIN","High","Completed","2026-05-14","2026-05-14","2026-05-14",3.0,3.0,"11:00-2:00","","Testing done and 3 bugs are added in the sheet","https://docs.google.com/document/d/QH8wylh0CP","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing Department module in Ops-ADMIN","High","Completed","2026-05-14","2026-05-14","2026-05-15",3.75,3.5,"3:00-5:00 1:50-3:00","14/05/2026=2hrs 15/05/2026=1hr 30 min","Testing done and 4 bugs are added in the sheet","https://docs.google.com/document/d/u9WmZIKYoW","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing Faculty module in Ops-ADMIN","High","Completed","2026-05-14","2026-05-14","2026-05-15",3.0,2.5,"5:00-6:00 3:00-4:50","14/05/2026-1hr 15/05/2026-1hr 30 min","Testing done and 2 bugs are added in the sheet","https://docs.google.com/document/d/99HXg1iwWK","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing Subjects module in OPS -ADMIN","High","In Progress","2026-05-15","2026-05-16","2026-05-16",3.25,4.25,"4:50-5:75 11:00-2:00","15/05/2026-1he 15min 16/05/2026-3 hrs","Testing started","https://docs.google.com/document/d/hAhdBwKCnM","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Checking all the testcase for all the Faculty and Admin","High","Completed","2026-05-15","2026-05-15","2026-05-15",2.25,2.0,"11:00-1:00","","Checked all the new changes in the testcases","https://docs.google.com/document/d/7dDyQE4efL","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Reactive / Unplanned","Meeting with manasa regarding New credential in OPD-ADMIN","High","Completed","2026-05-15","2026-05-15","2026-05-15",0.5,0.5,"1:00-1:15","","Meeting regarding new credentials as srikar given scala link","https://docs.google.com/document/d/NHu9GCLgR0","Planning","VA"],
  ["Ram Charan","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 16/05/2026","High","Recurring","2026-05-16","2026-05-16","2026-05-16",0.5,0.5,"12:15pm-12:45pm","","","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Review Meeting","High","Completed","2026-05-16","2026-05-17","2026-05-16",0.5,0.5,"3pm-3:30pm","","Writing the mail regarding previous wsr where need to attach the proof and added 2 more points -1,writing the mail with proof,2 nd point -Needs to fill DSR properly","","—","NVA-Coord"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing Batches module in OPS -ADMIN","High","In Progress","2026-05-16","2026-05-16","2026-05-16",3.0,3.0,"3:00-6:00","","1bug that by adding the batches in the add batches ,new batches were not displayed","","Planning","VA"],
  ["Ram Charan","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing MY NOTES module in OPS -ADMIN","High","Not Started","2026-05-19","2026-05-20","2026-05-19",1.75,2,"9am-10am","","Queued for this sprint.","","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily standup call","High","Recurring","2026-04-21","2026-04-21","2026-04-21",1.5,1.75,"12:30- 2:00pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","QA & Testing","Planned","Testcases for Overview in the Faculty portal","High","Completed","2026-04-21","2026-04-23","2026-04-24",15.5,14.0,"12:15pm-4:15pm","21/04/2026-5:30:00 22/04/2026-5:00:00 24/04/2026-4:00:00","","https://docs.google.com/spreadsheets/d/4drtgFjD0v","QA","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily standup call","High","Recurring","2026-04-22","2026-04-22","2026-04-22",1.0,1.0,"9:15am-10:15am","","","","—","NVA-Coord"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily standup call","High","Recurring","2026-04-24","2026-04-23","2026-04-24",1.25,1.0,"2:30pm-3:30pm","","Standing cadence.","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","QA & Testing","Planned","TDIP backend KT","High","Completed","2026-04-24","2026-04-24","2026-04-24",1.0,1.0,"11:15am-12:15pm","","Closed out, no blockers.","","QA","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily standup call","High","Recurring","2026-04-25","2026-04-24","2026-04-25",1.0,1.0,"10:30am-11:30am","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","QA & Testing","Planned","SRM TDIP testing for NOTES and PROFILE Settings","High","Completed","2026-04-25","2026-04-25","2026-04-25",4.5,6.0,"12:15pm-2:45pm","25/04/2026-6:00:00","Reviewed and signed off.","https://docs.google.com/spreadsheets/d/u6K2jUdfBA","QA","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily standup call","High","Recurring","2026-04-27","2026-04-28","2026-04-27",1.5,1.5,"12:15pm-1:45pm","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Meething with Vatsav Pothuri regardig Syllabus planning","High","Completed","2026-04-27","2026-04-27","2026-04-27",0.5,0.75,"12pm-12:45pm","","","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Student","QA & Testing","Planned","Meeting with Rahul palamarthi doubts discussion \"MY Notes\"","High","Completed","2026-04-27","2026-04-27","2026-04-27",0.75,0.75,"9am-9:45am","","","https://docs.google.com/spreadsheets/d/m6VVrhEAiH","QA","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Student","QA & Testing","Planned","Writing testcases for FACULTY portal- MY NOTES","High","Completed","2026-04-27","2026-04-28","2026-04-28",8.5,10.0,"9:15am-1:15pm","27/04/2026-5:30:00 28/04/2026-5:00:00","Delivered as planned.","https://docs.google.com/spreadsheets/d/etAzNrz7k6","QA","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 28/04/2026","High","Recurring","2026-04-28","2026-04-28","2026-04-28",1.5,1.5,"9:15am-10:15am","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting with Srinivas for SRM TDIP -All Portals","High","Completed","2026-04-28","2026-04-27","2026-04-28",2.5,2.5,"12:15pm-2:45pm","","165 test cases completed , subsitute teacher card and each session expand test cases remaining Completed test cases by 29/04/2026- total 370 test cases","https://docs.google.com/document/d/ukFhF4vTYY","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 29/04/2026","High","Recurring","2026-04-29","2026-04-28","2026-04-29",1.25,1.5,"10:15am-11:45am","","Standing cadence.","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Syllabus planning","High","Completed","2026-04-29","2026-04-28","2026-04-29",8.75,7.0,"10:30am-1pm","","KT given by Rahul P subsitute faculty kt need to be fully done","https://docs.google.com/document/d/IJQ2N9u8tB","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 30/04/2026","High","Recurring","2026-04-30","2026-05-01","2026-04-30",1.5,1.5,"3:15pm-4:45pm","","Started tesing syllabus planning and bugs are added in the defects sheet","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting for syllabus planning in faculty portal of SRM TDIP by Rahul P","High","Completed","2026-04-30","2026-04-29","2026-04-30",2.0,2.0,"11:30am-12:30pm","","Settings page testcases completed 20 test cases came","https://docs.google.com/document/d/CdZe11MFCI","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing syllabus planning in faculty portal of SRM TDIP","High","Completed","2026-04-30","2026-04-29","2026-04-30",4.5,3.5,"12:30pm-4pm","","Started test cases in sessions -89 complted","https://docs.google.com/document/d/LF7BYZ8fOc","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Settings page","High","Completed","2026-04-30","2026-05-01","2026-04-30",0.75,0.75,"12:30pm-1:15pm","","","https://docs.google.com/document/d/4yWQdNuuIx","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Sessions","High","Completed","2026-04-30","2026-04-30","2026-04-30",9.0,10.0,"11am-2pm","30/4/2026-2hrs 1/05/2026-8hrs","","","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 01/05/2026","High","Recurring","2026-05-01","2026-05-02","2026-05-01",1.25,1.5,"10:30am-12pm","","","","—","NVA-Coord"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 2/05/2026","High","Recurring","2026-05-02","2026-05-03","2026-05-02",1.0,1.0,"3:15pm-4:15pm","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT by Rahul P for sessions","High","Completed","2026-05-02","2026-05-01","2026-05-02",2.0,1.5,"3:30pm-5pm","","Delivered as planned.","https://docs.google.com/document/d/ln6Eoie0gV","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing sessions in Faculty portal","High","Completed","2026-05-02","2026-05-03","2026-05-04",7.0,5.5,"3:15pm-6:15pm","02/05/2026- 3hrs 30 min 03/05/2026-2hrs","Wrapped up; notes shared with team.","https://docs.google.com/document/d/lQM3ScwS8L","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 5/05/2026","High","Recurring","2026-05-05","2026-05-06","2026-05-05",1.25,1.0,"10:30am-11:30am","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing testcases for Faculty portal - Insights","High","Completed","2026-05-05","2026-05-05","2026-05-05",7.0,5.5,"11:30am-2:30pm","","","https://docs.google.com/document/d/rxG7YXipN2","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting by Rahul P for Overview in faculty portal","High","Completed","2026-05-05","2026-05-04","2026-05-05",1.5,1.5,"3:30pm-4:30pm","","Closed out, no blockers.","https://docs.google.com/document/d/4jB6nBvbdF","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 6/05/2026","High","Recurring","2026-05-06","2026-05-07","2026-05-06",0.75,1.0,"9:15am-10:15am","","Routine sync.","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"Overview\" in faculty portal","High","Completed","2026-05-06","2026-05-06","2026-05-06",3.0,2.5,"4pm-5:30pm","","Wrapped up; notes shared with team.","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Writing test cases for INSIGHTS for new changes","High","Completed","2026-05-06","2026-05-07","2026-05-06",1.25,1.5,"12:30pm-1:30pm","","","https://docs.google.com/document/d/nj6LAWohoN","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting by Rahul P for INSIGHTS in faculty portal","High","Completed","2026-05-06","2026-05-07","2026-05-06",1.0,1.0,"9am-10am","","Delivered as planned.","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"Insights\" in faculty portal","High","In Progress","2026-05-06","2026-05-09","2026-05-09",5.75,5.75,"3pm-5pm","06/05/2026-2hrs 45 min 09/07/2026-3 hrs","Given kT meeting for 2 cards Teaching time and syllabus prograss","https://docs.google.com/document/d/MozPf8eGF9","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 7/05/2026","High","Recurring","2026-05-07","2026-05-06","2026-05-07",1.0,1.0,"12:15pm-1:15pm","","testing completed in Overview no bugs found","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","KT meeting by Rahul P for Overview in faculty portal","High","Completed","2026-05-07","2026-05-08","2026-05-07",1.75,1.5,"11:15am-12:45pm","","Delivered as planned.","https://docs.google.com/document/d/TMVTucHYkW","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"overview\" in faculty portal","High","Completed","2026-05-07","2026-05-09","2026-05-08",7.0,7.0,"3pm-4:30pm","07/05/2026-3hr 08/05/2026-4hrs","Wrapped up; notes shared with team.","https://docs.google.com/document/d/mX2ttyYDcO","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 8/05/2026","High","Recurring","2026-05-08","2026-05-08","2026-05-08",1.0,1.0,"4pm-5pm","","Routine sync.","","—","NVA-Coord"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 9/05/2026","High","Recurring","2026-05-09","2026-05-09","2026-05-09",1.25,1.0,"12:15pm-1:15pm","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Insights bugs need to be tested and closed","High","Not Started","2026-05-09","2026-05-11","",1.75,2,"3:15pm-5:15pm","","","","Planning","VA"],
  ["Manasa","Internal Operations","DSR Management","N/A","TechOps & Support","Planned","DSR Migration","High","Completed","2026-05-09","2026-05-08","2026-05-09",1.25,1.0,"3:15pm-4:15pm","","Closed out, no blockers.","","TechOps","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 11/05/2026","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.5,1.5,"11am-12pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (Faculty)","High","Completed","2026-05-11","2026-05-12","2026-05-11",2.25,2.5,"2:30pm-5pm","","Written 65 testcases in the Admin portal for the Faculty","https://docs.google.com/document/d/BBT4MANXdP","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (Batches)","High","Completed","2026-05-11","2026-05-11","2026-05-11",3.0,3.0,"2:30pm-5:30pm","","written 160 testcases in the Admin portal for Batches","https://docs.google.com/document/d/b0QBhoOw6c","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 12/05/2026","High","Recurring","2026-05-12","2026-05-13","2026-05-12",0.75,1.0,"10:00-11:00","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (Quick Assign)","High","Completed","2026-05-12","2026-05-13","2026-05-12",4.0,4.5,"3:00-7:30","","Written 80 Testcases in the Admin portal in (Quick Assign)","","Planning","VA"],
  ["Manasa","Internal Operations","","Admin / Management","Planning & Requirements","Planned","Test case results for all modules in Faculty portal","High","Completed","2026-05-12","2026-05-12","2026-05-12",3.0,3.0,"11:00-2:00","","Taken the meeting Devided the modules and then seperated in the sheet and added into the drive","","Planning","VA"],
  ["Manasa","Nxtagent Product","","N/A","Status Call","Planned","Status call","High","Recurring","2026-05-12","2026-05-12","2026-05-12",0.25,0.25,"3:15pm-3:30pm","","","","—","NVA-Coord"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 13/05/2026","High","Recurring","2026-05-13","2026-05-13","2026-05-13",0.75,1.0,"10:00-11:00","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (Notes)","High","Completed","2026-05-13","2026-05-12","2026-05-13",1.0,1.0,"11:00-12:00","","Reviewed and signed off.","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (Settings)","High","Completed","2026-05-13","2026-05-13","2026-05-13",0.75,0.75,"12:00-12:40","","Written 40 testcases in the Admin portal for the Audit log","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"Syllabus planning \" in Faculty portal","High","Completed","2026-05-13","2026-05-13","2026-05-13",1.5,1.5,"12:45-2:30","","Delivered as planned.","https://docs.google.com/document/d/3BfQ0tveH3","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (Audit log)","High","Completed","2026-05-13","2026-05-13","2026-05-13",5.0,4.0,"2:40-5:40 8:30-9:30","","Written 120 testcases in the Admin portal for the Audit log","","Planning","VA"],
  ["Manasa","Nxtagent Product","","N/A","Status Call","Planned","Status call","High","Recurring","2026-05-13","2026-05-13","2026-05-13",0.75,0.75,"05:45 AM - 06:30 AM","","","","—","NVA-Coord"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 14/05/2026","High","Recurring","2026-05-14","2026-05-14","2026-05-14",0.75,0.75,"10:00-10:40","","Standing cadence.","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (How -To-Guide )","High","Completed","2026-05-14","2026-05-14","2026-05-14",1.25,1.0,"3:30-4:30","","Written 60 testcases in the Admin portal for the Audit log","https://docs.google.com/document/d/EwJC8i2eyS","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"My Notes \" in Faculty portal","High","Completed","2026-05-14","2026-05-15","2026-05-14",1.0,1.0,"11:00-12:00","","","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing for \"Syllabus planning \" in Faculty portal","High","Completed","2026-05-14","2026-05-14","2026-05-14",0.75,1.0,"12:00-1:00","","","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Written Testcases for Admin portal (System Management )","High","Completed","2026-05-14","2026-05-15","2026-05-14",2.0,2.0,"1:10-3:10","","Written 80 testcases in the Admin portal for the Audit log","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing \"Institute module \" in Admin portal","High","Completed","2026-05-14","2026-05-14","2026-05-14",2.0,3.0,"14/05/2026- 4:30-5:30 15/05/2026- 2:00-4:00","14/05/2026-1hr 15/05/2026-2hrs","Done — handed over for next step.","","Planning","VA"],
  ["Manasa","Nxtagent Product","","N/A","Status Call","Planned","Status call","High","Recurring","2026-05-14","2026-05-14","2026-05-14",0.5,0.5,"05:45-06:15","","Routine sync.","","—","NVA-Coord"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 15/05/2026","High","Recurring","2026-05-15","2026-05-14","2026-05-15",1.0,0.75,"10:00 -10:45","","Daily touchpoint.","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Checked all the Testcases for Admin and Faculty Portal","High","Completed","2026-05-15","2026-05-15","2026-05-15",1.75,2.0,"11:00-1:00","","Written 60 testcases in the Admin portal for the Audit log","https://docs.google.com/document/d/Rv630pNIhs","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Taken credentials from @srikar and set the pasword for Admin Portal","High","Completed","2026-05-15","2026-05-14","2026-05-15",0.25,0.25,"10:45-11:00","","Closed out, no blockers.","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing \"Department \" in Admin portal","High","Completed","2026-05-15","2026-05-16","2026-05-16",5.0,5.0,"4:00-5:30 11:00-2:30","","Added the bugs in the Bugs sheet","https://docs.google.com/document/d/M3u5c1f6Vq","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 16/05/2026","High","Recurring","2026-05-16","2026-05-17","2026-05-16",0.5,0.5,"10:00-10:30","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Review Meeting","High","Completed","2026-05-16","2026-05-17","2026-05-16",0.5,0.5,"2:50-3:20","","I was asked to sewnd a mail for : Deadlines Clearer Communication Priority Shifts Career Growth DSR","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing \"Faculty \" in Admin portal","High","Completed","2026-05-16","2026-05-18","2026-05-18",5.5,5.0,"16/05/2026 -3:30-5:30 18/05/2026 -11:00-2:00","16/05/2026-2 18/05/2026-3","Reviewed and signed off.","https://docs.google.com/document/d/XQsedBEmLt","Planning","VA"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 18/05/2026","High","Recurring","2026-05-18","2026-05-18","2026-05-18",0.5,0.5,"10:00-10:30","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Meeting with Rahul palamarthi regarding the changes in the Institutes and Batches","High","Completed","2026-05-18","2026-05-18","2026-05-18",0.5,0.5,"10:30-11:00","","","https://docs.google.com/document/d/wItCqpgrxM","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Tested the changes in the Institute and Batches in Admin Portal","High","Completed","2026-05-18","2026-05-18","2026-05-18",1.75,2.0,"2:30-4:30","","","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing \"Institutes\" in ADMIN PORTAL","High","Completed","2026-05-18","2026-05-18","2026-05-18",1.0,1.0,"4:30-5:30","","Closed out, no blockers.","https://docs.google.com/document/d/FEtb6F7nvd","Planning","VA"],
  ["Manasa","Nxtagent Product","","N/A","Status Call","Planned","Status call","High","Recurring","2026-05-18","2026-05-19","2026-05-18",0.5,0.5,"5:45-5:15","","Routine sync.","","—","NVA-Coord"],
  ["Manasa","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 19/05/2026","High","Recurring","2026-05-19","2026-05-19","2026-05-19",0.5,0.5,"11:30am-12pm","","","","—","NVA-Coord"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing \"My Notes\" in Admin Portal","High","Not Started","2026-05-19","2026-05-19","2026-05-19",1.5,2,"12pm-2pm","","Scheduled to begin shortly.","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing \"Settings\" in Admin Portal","High","Not Started","2026-05-19","2026-05-19","2026-05-19",1.0,1,"2:15pm-3:15pm","","Pending kickoff.","","Planning","VA"],
  ["Manasa","Nxtagent Product","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Testing \"Audit Log\" in Admin Portal","High","Not Started","2026-05-19","2026-05-18","2026-05-19",0.75,1,"12:15pm-1:15pm","","Scheduled to begin shortly.","","Planning","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 21/04/2026","High","Completed","2026-04-21","2026-04-21","2026-04-21",1.5,1.5,"12:30- 2:00pm","","Done — handed over for next step.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Skill Agent","Student","Planning & Requirements","Planned","Analysing the user flow of the HR and Candidate login and assessment flow","Medium","Completed","2026-04-21","2026-04-21","2026-04-21",2.0,2.0,"12:30pm-1:30pm","","Closed out, no blockers.","","Planning","VA"],
  ["Rahul B","Nxtagent Product","Skill Agent","Student","Planning & Requirements","Planned","Need to research on the Font and Design structure of the nxtagent version.","High","Completed","2026-04-21","2026-04-23","2026-04-23",12.0,12.0,"4:15pm-7:15pm","21/04/2026- 6 22/04/2026- 2 23/04/02026- 3","Done — handed over for next step.","","Planning","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 22/04/2026","High","Completed","2026-04-22","2026-04-22","2026-04-22",1.0,1.0,"10:15am-11:15am","","Wrapped up; notes shared with team.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Planning & Requirements","Planned","Worked on creating the color palette with the chatgpt","High","Completed","2026-04-22","2026-04-22","2026-04-22",2.0,2.0,"2:30pm-4:30pm","","Done — handed over for next step.","","Planning","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Working on the design palette in the lovable with color palette created with the chatgpt","High","Completed","2026-04-22","2026-04-22","2026-04-22",3.0,3.0,"2:15pm-5:15pm","","Wrapped up; notes shared with team.","","Design","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 23/04/2026","High","Completed","2026-04-23","2026-04-23","2026-04-23",1.0,1.0,"11:15am-12:15pm","","Wrapped up; notes shared with team.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Planning & Requirements","Planned","Analysed the user flow of the MBA flow assessment to understand the overall idea of it.","High","Completed","2026-04-23","2026-04-23","2026-04-23",2.0,2.0,"2:15pm-4:15pm","","","","Planning","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Working on the variants of the individual components in the student product.","High","Completed","2026-04-23","2026-04-25","2026-04-25",13.5,13.5,"2:15pm-4:15pm","23/04/2026- 4 24/04/2026- 5 25/04/02026- 3.5","","","Design","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 24/04/2026","High","Completed","2026-04-24","2026-04-24","2026-04-24",1.0,1.0,"4:30pm-5:30pm","","Delivered as planned.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 25/04/2026","High","Completed","2026-04-25","2026-04-25","2026-04-25",1.0,1.0,"2:15pm-3:15pm","","Done — handed over for next step.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Worked on the sign up user journey along with the designs.","High","Completed","2026-04-25","2026-04-27","2026-04-27",10.5,10.5,"4:15pm-5:45pm","25/04/2026- 5.5 27/04/2026- 5","","https://www.figma.com/file/JRlBzzmFLD","Design","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 27/04/2026","High","Completed","2026-04-27","2026-04-27","2026-04-27",1.0,1.0,"4:30pm-5:30pm","","Closed out, no blockers.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 28/04/2026","High","Completed","2026-04-28","2026-04-28","2026-04-28",1.0,1.0,"2pm-3pm","","Wrapped up; notes shared with team.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Work on the Main dashboard deisgns","High","Completed","2026-04-28","2026-05-01","2026-05-01",17.0,17.0,"2:15pm-4:15pm","28/04/2026- 7 27/04/2026- 6:30 30/04/2026-3 1/05/2026-3.5","","https://www.figma.com/file/HHP1QXqE7r","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Call regarding the main dashboard feedback with prudhvi","High","Completed","2026-04-28","2026-04-28","2026-04-28",1.0,1.0,"11am-12pm","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 30/04/2026","High","Completed","2026-04-30","2026-04-30","2026-04-30",1.0,1.0,"3pm-4pm","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Feedback with prudhvi regarding the changes and requirements","High","Completed","2026-04-30","2026-04-30","2026-04-30",1.0,1.0,"11:15am-12:15pm","","Reviewed and signed off.","https://www.figma.com/file/JH3yvVjc7e","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","A/B testing with the dashboard from the team members.","High","Completed","2026-04-30","2026-05-01","2026-05-01",2.0,2.0,"12:30pm-2:30pm","","","https://www.figma.com/file/ZqIqgTod4n","Design","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 1/05/2026","High","Completed","2026-05-01","2026-05-01","2026-05-01",1.0,1.0,"10am-11am","","Wrapped up; notes shared with team.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Prepared the questionnaire for the A/B testing","High","Completed","2026-05-01","2026-05-01","2026-05-01",2.0,2.0,"9:30am-11am","","Done — handed over for next step.","","Design","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call 2/05/2026","High","Completed","2026-05-02","2026-05-02","2026-05-02",1.0,1.0,"10:15am-11:15am","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Meeting with the prudhvi regarding the requirements","High","Completed","2026-05-02","2026-05-02","2026-05-02",1.0,1.0,"12:15pm-1:15pm","","Reviewed and signed off.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Research on the visual hierarchy and the insights of the student product","High","Completed","2026-05-02","2026-05-04","2026-05-04",7.5,7.5,"11:15am-3:15pm","02/05/2026- 3:5 04/05/2026- 4","Delivered as planned.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Internal Meeting","High","Completed","2026-05-02","2026-05-02","2026-05-02",0.5,0.5,"3:30pm-4pm","","Delivered as planned.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (04/05/2026)","High","Completed","2026-05-04","2026-05-04","2026-05-04",1.0,1.0,"10:15am-11:15am","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Status Call","Planned","Call with prudhvi regarding the updates","High","Completed","2026-05-04","2026-05-04","2026-05-04",0.5,0.5,"9:15am-9:45am","","Reviewed and signed off.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Status Call","Planned","Meet with praneeth regarding the updates","High","Completed","2026-05-04","2026-05-04","2026-05-04",0.5,0.5,"9am-9:30am","","Delivered as planned.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Status Call","Planned","Call with srinivas regarding the updates","High","Completed","2026-05-04","2026-05-04","2026-05-04",0.5,0.5,"11:15am-11:45am","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Status Call","Planned","Call with sesha kiran regarding the updates","High","Completed","2026-05-04","2026-05-04","2026-05-04",0.5,0.5,"2:30pm-3pm","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (05/05/2026)","High","Completed","2026-05-05","2026-05-05","2026-05-05",1.0,1.0,"10:30am-11:30am","","Delivered as planned.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Working on individual components and layouts","High","Completed","2026-05-05","2026-05-07","2026-05-07",12.5,12.5,"11am-3pm","05/05/2026- 5.5 06/05/2026- 3 07/05/2026- 4","Worked on the UI cards and progress bars, donut charts for the design layout. Add multiple variants of progress bars and completion cards as on 6/05/2026","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (06/05/2026)","High","Completed","2026-05-06","2026-05-06","2026-05-06",1.0,1.0,"12:30pm-1:30pm","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Status Call","Planned","Call with prudhvi regarding the updates","High","Completed","2026-05-06","2026-05-06","2026-05-06",0.5,0.5,"9:30am-10am","","Got multiple ideas and references from prudhvi that I will work on today.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Status Call","Planned","Meet with praneeth regarding the updates","High","Completed","2026-05-04","2026-05-06","2026-05-06",0.25,0.25,"4:15pm-4:30pm","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (07/05/2026)","High","Completed","2026-05-07","2026-05-07","2026-05-07",1.0,1.0,"10am-11am","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Working on the three design components and variants","High","Completed","2026-05-07","2026-05-09","2026-05-09",8.0,8.0,"12:15pm-3:15pm","7/05/2026- 2 9/05/2026- 6","Wrapped up; notes shared with team.","","Design","VA"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (09/05/2026)","High","Completed","2026-05-09","2026-05-09","2026-05-09",1.0,1.0,"10am-11am","","Closed out, no blockers.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Internal Meeting","High","Completed","2026-05-09","2026-05-09","2026-05-09",0.5,0.5,"9:15am-9:45am","","Reviewed and signed off.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (11/05/2026)","High","Completed","2026-05-11","2026-05-11","2026-05-11",1.0,1.0,"11:15am-12:15pm","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Worked on the subject cards section in the dashboard","High","In Progress","2026-05-11","2026-05-13","",9.0,9.0,"9:15am-1:15pm","11/05/2026- 5 12/05/2026- 4","Mid-way; continuing tomorrow.","https://www.figma.com/file/htzF3Rth4s","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Status Call","Planned","Call with prudhvi regarding the updates","High","Completed","2026-05-11","2026-05-11","2026-05-11",0.5,0.5,"2pm-2:30pm","","Had call with prudhvi regarding the subject cards design, he mentioned to come up with some few other cards designs which I will work on today on the first half","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","Student","Internal Meeting / Sync","Planned","Meeting with prudhvi, srinivas and vatsav regarding the product roadmap","High","Completed","2026-05-11","2026-05-11","2026-05-11",1.0,1.0,"10:15am-11:15am","","Done — handed over for next step.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (12/05/2026)","High","Completed","2026-05-12","2026-05-12","2026-05-12",1.0,1.0,"10:00-11:00","","Done — handed over for next step.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Worked on the two variants of the subjects wise cards design","High","Completed","2026-05-12","2026-05-12","2026-05-12",3.0,4.0,"11:00-2:00","","As discussed with prudhvi regarding the subject card design, he asked me to research on the different types of layout that can be provided in the design.","","Design","VA"],
  ["Rahul B","Learning & R&D","Student Common Features","Student","Design & Wireframing","Planned","Research on the subject cards section variants in the dashboard","High","Completed","2026-05-12","2026-05-12","2026-05-12",2.0,2.0,"3:00-5:00","","","","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","Low-Fi design sketches","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.75,0.75,"5:00-7:00","","","","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Status call","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.5,0.5,"5:45-6:15","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Holistic","Student","Internal Meeting / Sync","Planned","Calls regarding the product roadmap goals with prudhvi","High","Completed","2026-05-13","2026-05-13","2026-05-13",0.5,0.5,"9:30-10:00","","Delivered as planned.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (13/05/2026)","High","Completed","2026-05-13","2026-05-13","2026-05-13",1.0,1.0,"10:00-11:00","","Done — handed over for next step.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Planning & Requirements","Planned","Drafting the list of icons necessary for the student product","High","Completed","2026-05-13","2026-05-13","2026-05-13",3.0,3.0,"11:00-2:00","","Drafted the necessary icon for the nxtagent product","","Planning","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Design & Wireframing","Planned","To work on the icon of the student product as asked by vatsav on 11/05/2026","Medium","In Progress","2026-05-13","2026-05-18","2026-05-20",11.0,11.0,"3:00-","13/05/2026 - 3:00-7:00 4hrs 14/05/2026 - 11:00-3:00 4hrs 18/05/2026 - 7:00-10:00pm 3hrs","Started creating the icons with the reference given by vatsav and the one aligning to our product. Came up with an output and asked for feedback to vatsav, he told the designs are good and keep them on the card, Meanwhile I started working on the other variants of the icons as well along with different variants. I have to create it individually to attain the best clarity for each icon which is time consuming, Would complete this by tomorrow for all the icon along with different variants. Update as on (18/05/2026)","https://www.figma.com/file/IdHFJjuGhm","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Status call","High","Recurring","2026-05-13","2026-05-13","2026-05-13",0.5,0.5,"5:45-6:15","","Routine sync.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (14/05/2026)","High","Recurring","2026-05-14","2026-05-14","2026-05-14",1.0,1.0,"10:00-11:00","","","","—","NVA-Coord"],
  ["Rahul B","Learning & R&D","Student Common Features","Student","Design & Wireframing","Planned","Starting working on understanding the user flow of the current product and exploring if there are any features that can be added in the product","Medium","Completed","2026-05-14","2026-05-14","2026-05-14",1.5,1.5,"4:00-5:30","14/05/2026 - 4:00-5:30 4hrs","Had call with vatsav and shared all the insights that I made note of.. He mentioned he will look into all this and the design hasn't been completed fully.","https://www.figma.com/file/dizIIPtbpa","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Call with Vatsav regarding the icons and design requirements","High","Completed","2026-05-14","2026-05-14","2026-05-14",0.5,0.5,"9:00-9:30","","Had a call with vatsav and discussed regarding the icons that has been created. He shared few reference and the type of icons that is needed and asked me create icons on that format, Work on the radar charts and learn JSON prompting to get exact output that is needed.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Status call","High","Recurring","2026-05-14","2026-05-14","2026-05-14",0.5,0.5,"5:45-6:15","","Routine sync.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (15/05/2026)","High","Recurring","2026-05-15","2026-05-15","2026-05-15",0.75,0.75,"10:00-10:45","","Daily touchpoint.","","—","NVA-Coord"],
  ["Rahul B","Learning & R&D","Student Common Features","Student","Design & Wireframing","Planned","Learning to create JSon prompt for the icon creation","Medium","Completed","2026-05-15","2026-05-15","2026-05-15",4.0,4.0,"11:00-2:00 3:00-4:00","","","","Design","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Planning & Requirements","Planned","Creating prompt for the icon generation","High","Completed","2026-05-15","2026-05-18","",5.0,5.0,"4:00-5:30","15/05/2026: 4:00-5:30 1.5hrs 16/05/2026: 12:30-2:30pm 18/05/2026: 12:45-2:15pm","Drafted the prompt for the icon and starting create the required icon for the nxtagent product.","https://docs.google.com/document/d/39DrliNT7x","Planning","VA"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Status call","High","Recurring","2026-05-15","2026-05-15","2026-05-15",0.5,0.5,"5:45-6:15","","","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Internal Meeting","High","Completed","2026-05-16","2026-05-16","2026-05-16",0.5,0.5,"2:50-3:20","","Meeting is regarding the following: Clearer Communication Priority Shifts Career Growth DSR","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Student Common Features","Student","Internal Meeting / Sync","Planned","Call with Vatsav regarding the icons validation","High","Completed","2026-05-18","2026-05-18","2026-05-15",0.5,0.5,"5:45-6:15","","Wrapped up; notes shared with team.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup (19/05/2026)","High","Recurring","2026-05-15","2026-05-15","2026-05-15",0.75,0.75,"10:00-10:45","","Standing cadence.","","—","NVA-Coord"],
  ["Rahul B","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Internal Meeting","High","Recurring","2026-05-16","2026-05-16","2026-05-16",0.5,0.5,"2:50-3:20","","Meeting is regarding the following: Clearer Communication Priority Shifts Career Growth DSR","","—","NVA-Coord"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Admin Portal - Assignment Integration","High","Completed","2026-05-05","2026-05-11","2026-05-11",2.25,2.0,"9am-11am","","Closed out, no blockers.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Assignment Integration","High","Completed","2026-04-21","2026-04-23","2026-04-24",4.25,5.0,"4pm-6pm","","Done — handed over for next step.","https://github.com/synexa/xoCjl2VbOM","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Admin Portal - Audit Logs","High","Completed","2026-04-26","2026-05-06","2026-05-06",2.25,3.0,"10am-11am","","Wrapped up; notes shared with team.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Audit Logs","High","Completed","2026-05-12","2026-05-14","2026-05-15",8.75,8.0,"10:30am-11:30am","","Closed out, no blockers.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Admin Portal - Audit Logs","High","Completed","2026-04-26","2026-05-03","2026-05-04",3.75,3.0,"10:30am-12:30pm","","Done — handed over for next step.","https://docs.google.com/document/d/LPtsiOnsd6","Planning","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Batch","High","Completed","2026-04-17","2026-04-21","2026-04-21",4.5,4.0,"3:30pm-6pm","","Delivered as planned.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Bug Fix","High","Completed","2026-04-26","2026-05-15","2026-05-14",16.5,15.0,"4:30pm-6:30pm","","","https://github.com/synexa/slHon1iCdz","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Dashboard","High","Completed","2026-05-04","2026-05-06","2026-05-06",4.0,4.0,"12pm-2pm","","Delivered as planned.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Department","High","Completed","2026-04-17","2026-04-24","2026-04-24",15.0,12.0,"9:30am-1:30pm","","","https://github.com/synexa/xLceXKPnm4","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Email Integrations","High","Completed","2026-04-27","2026-05-03","2026-05-04",5.5,6.0,"10am-2pm","","Wrapped up; notes shared with team.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Admin Portal - Faculty Integration","High","Completed","2026-04-26","2026-05-05","2026-05-05",3.25,3.0,"12pm-3pm","","Reviewed and signed off.","https://github.com/synexa/HwqFEg8D04","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Faculty Integration","High","Completed","2026-04-17","2026-04-21","2026-04-21",5.5,6.0,"12pm-3pm","","","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Institute","High","Completed","2026-04-17","2026-04-24","2026-04-24",5.25,7.0,"2:30pm-5:30pm","","","https://github.com/synexa/moJpI6uVES","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Notes","High","Completed","2026-04-21","2026-04-24","2026-04-23",3.25,3.0,"12pm-3pm","","","https://github.com/synexa/SE4HNdc06P","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Admin Portal - Subject Integration","High","Completed","2026-05-11","2026-05-12","2026-05-13",8.75,7.0,"12pm-4pm","","Closed out, no blockers.","https://github.com/synexa/FxMPMDEaIa","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Admin Portal - Syllabus Management Integration","High","Completed","2026-05-11","2026-05-15","2026-05-15",9.0,9.0,"2:15pm-3:15pm","","Wrapped up; notes shared with team.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Email Integration - Pipeline","High","Completed","2026-04-18","2026-04-23","2026-04-24",1.75,2.0,"9:30am-11am","","Done — handed over for next step.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Email Integration - Pipeline","High","Completed","2026-04-26","2026-05-14","2026-05-14",3.75,3.0,"11:15am-12:15pm","","Wrapped up; notes shared with team.","https://github.com/synexa/pRsZe9Obzx","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Faculty - HOD - Dean Portal Integration into single portal","High","Completed","2026-05-15","2026-05-17","2026-05-18",4.0,4.0,"3pm-7pm","","Wrapped up; notes shared with team.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Faculty Portal - Bug Fix","High","Completed","2026-04-17","2026-05-15","2026-05-15",19.75,18.0,"2pm-5pm","","","https://github.com/synexa/3QJq5QrHOl","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Faculty Portal - Downloads","High","Completed","2026-04-27","2026-05-04","2026-05-04",7.5,6.0,"9am-12pm","","Wrapped up; notes shared with team.","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Faculty Portal - Insights","High","Completed","2026-04-24","2026-04-30","2026-04-30",3.5,4.0,"2pm-5pm","","","https://github.com/synexa/3uUi9SF8dB","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Design & Wireframing","Planned","Faculty Portal - Insights","High","Completed","2026-04-24","2026-04-29","2026-04-30",2.5,2.0,"11:30am-1:30pm","","","https://www.figma.com/file/Vbq9Ew6AQO","Design","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Faculty Portal - Insights","High","Completed","2026-04-24","2026-04-30","2026-04-30",12.0,16.0,"4pm-8pm","","Reviewed and signed off.","https://github.com/synexa/SNTtgatwqi","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Planning & Requirements","Planned","Faculty Portal - Insights","High","Completed","2026-04-17","2026-04-25","2026-04-24",1.75,2.0,"12:30pm-2:30pm","","Delivered as planned.","https://docs.google.com/document/d/vfLuxsyf34","Planning","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","HOD Portal - Overview","High","Completed","2026-05-15","2026-05-18","",6.0,7.0,"2pm-6pm","","Closed out, no blockers.","https://github.com/synexa/qjkrsWw6SE","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Performance - Insights Generation - Pipeline","High","Completed","2026-04-18","2026-04-24","2026-04-24",4.0,4.0,"12pm-1:30pm","","Wrapped up; notes shared with team.","https://github.com/synexa/MXuuY18it6","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Performance - Insights Generation - Pipeline","High","Completed","2026-05-13","2026-05-15","2026-05-14",3.5,4.0,"11am-1:30pm","","","https://github.com/synexa/REJpxYyhIK","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","Session Report Generation - Pipeline","High","Completed","2026-04-18","2026-04-27","2026-04-27",6.0,6.0,"3:30pm-4:30pm","","","https://github.com/synexa/RBsQYXzENp","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","Session Report Generation - Pipeline","High","Completed","2026-04-13","2026-05-14","2026-05-14",13.25,12.0,"3:15pm-5:45pm","","Done — handed over for next step.","https://github.com/synexa/yF5QHXw3HN","Development","VA"],
  ["Srikar","Nxtagent Product","Super Admin","Admin / Management","TechOps & Support","Reactive / Unplanned","Account creation for RVRJC College","Medium","Completed","2026-05-18","2026-05-17","2026-05-18",0.25,0.25,"4pm-4:15pm","","","","TechOps","VA"],
  ["Srikar","Nxtagent Product","Super Admin","Admin / Management","TechOps & Support","Reactive / Unplanned","Account creation for Vasavi College","Medium","Completed","2026-05-13","2026-05-12","2026-05-13",0.25,0.25,"2:30pm-2:45pm","","","","TechOps","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","HOD Portal - Faculty Sessions","High","Completed","2026-04-16","2026-05-18","2026-05-18",3.75,3.0,"4:15pm-5:15pm","","Reviewed and signed off.","https://github.com/synexa/UIQnxCQQj9","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","HOD Portal - Reports","High","Completed","2026-04-16","2026-05-18","2026-05-19",4.0,4.0,"11:15am-12:15pm","","Closed out, no blockers.","https://github.com/synexa/vWGvgSCecS","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","HOD Portal - Insights","High","Completed","2026-04-16","2026-05-20","2026-05-20",4.5,6.0,"3pm-7pm","","","","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Development","Planned","HOD Portal - Leaderboard","High","Completed","2026-04-16","2026-05-19","2026-05-19",6.5,6.0,"2pm-5pm","","Done — handed over for next step.","https://github.com/synexa/CXNlOyT2BA","Development","VA"],
  ["Srikar","Client Bespoke Projects","SRM TDIP","Admin / Management","Architecture & Tech Design","Planned","HOD Portal","High","Completed","2026-04-16","2026-05-18","2026-05-18",3.0,4.0,"10:15am-2:15pm","","","https://github.com/synexa/g2luCq1GNL","Development","VA"],
  ["Rahul P","Client Bespoke Projects","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-29","2026-04-29","2026-04-29",1.0,1,"9am-10am","","Daily touchpoint.","","—","NVA-Coord"],
  ["Rahul P","Client Bespoke Projects","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-23","2026-04-23","2026-04-23",1.0,1,"10am-11am","","Daily touchpoint.","","—","NVA-Coord"],
  ["Rahul P","Client Bespoke Projects","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-15","2026-05-15","2026-05-15",1.0,0.5,"10am-10:30am","","Daily touchpoint.","","—","NVA-Coord"],
  ["Rahul P","Client Bespoke Projects","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-07","2026-05-07","2026-05-07",1.0,0.5,"3:30pm-4pm","","","","—","NVA-Coord"],
  ["Rahul P","Client Bespoke Projects","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-24","2026-04-24","2026-04-24",1.0,1,"3:30pm-4:30pm","","Standing cadence.","","—","NVA-Coord"],
  ["Rahul P","Client Bespoke Projects","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-05","2026-05-05","2026-05-05",1.0,1,"12:30pm-1:30pm","","","","—","NVA-Coord"],
  ["Rahul P","Client Bespoke Projects","SRM TDIP","Admin / Management","Planning & Requirements","Planned","SRM TDIP — requirement gathering with client","High","Completed","2026-04-24","2026-04-28","2026-04-28",5.5,5,"2:15pm-6:15pm","","","https://docs.google.com/document/d/ClKebif2FQ","Planning","VA"],
  ["Rahul P","Client Bespoke Projects","SRM TDIP","Admin / Management","QA & Testing","Planned","DEAN Portal — test case execution","Medium","In Progress","2026-05-06","2026-05-08","",10.25,12,"12:15pm-4:15pm","","","https://docs.google.com/spreadsheets/d/2HYy2O0r3f","QA","VA"],
  ["Rahul P","Client Bespoke Projects","SRM TDIP","Admin / Management","TechOps & Support","Planned","SRM TDIP — data mapping & reports","High","Completed","2026-05-09","2026-05-12","2026-05-12",6.0,6,"11:15am-3:15pm","","","","TechOps","VA"],
  ["Rahul P","Client Bespoke Projects","SRM TDIP","Admin / Management","Status Call","Planned","Client status sync — SRM TDIP","High","Recurring","2026-05-09","2026-05-13","",0.5,0.5,"12:30pm-1pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-21","2026-04-22","2026-04-21",1.5,1.5,"12:30- 2:00pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Nxtagent Product","Hiring Module","Both / Holistic","Delivery & Release","Planned","Deployed 2 versions of code for AP GOV","High","Completed","2026-04-21","2026-04-22","2026-04-21",1.75,2.0,"2pm-4pm","","","","Delivery","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-22","2026-04-21","2026-04-22",1.0,1.0,"3pm-4pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-23","2026-04-23","2026-04-23",0.75,1.0,"11:30am-12:30pm","","","","—","NVA-Coord"],
  ["Bhanu","Nxtagent Product","Interview Agent","Student","QA & Testing","Planned","Testing assessment after Content Upload in Interview Agent Mock Interview","High","In Progress","2026-04-23","2026-04-23","",5.0,5.0,"2:15pm-4:45pm","23/04/2026 1.0 24/04/2026 1.0 25/04/2026 1.0 27/04/2026 2.0","Took 10/26 Assessments in Interview Agent Mock Interviews to validate report generation after contetn upload done by kartheek.","https://docs.google.com/spreadsheets/d/NQO9IEitBd","QA","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-24","2026-04-23","2026-04-24",1.0,1.0,"12pm-1pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-25","2026-04-26","2026-04-25",1.0,1.0,"12:30pm-1:30pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-27","2026-04-27","2026-04-27",1.25,1.25,"9:30am-10:30am","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-28","2026-04-28","2026-04-28",0.75,1.0,"9:15am-10:15am","","Standing cadence.","","—","NVA-Coord"],
  ["Bhanu","Nxtagent Product","SRM TDIP","Both / Holistic","QA & Testing","Planned","KT meeting for the Entire TDIP Portal( Admin, Faculty , Leadership , Dean , HOD Portals)","High","Completed","2026-04-28","2026-04-29","2026-04-28",2.5,2.0,"2:30pm-4:30pm","","Srinivas Pykl has given the KT for the entire TDIP and covering all of the modules and assinged us each portal to prepare the test cases.","","QA","VA"],
  ["Bhanu","Nxtagent Product","SRM TDIP","Both / Holistic","QA & Testing","Planned","Preparing Test Cases for HOD Portal in SRM TDIP","High","Completed","2026-04-28","2026-04-27","2026-04-28",6.75,9.0,"11:30am-1:30pm","28/04/2026 1.0 29/04/2026 8.0 30/04/2026 8.0 01/05/2026 5.0","Explored the Test cases Template from Ram charan , he explained the How to write and cases to cover while writing the test cases. and after wrote 245 test cases and completed 5/5 modules","","QA","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-29","2026-04-28","2026-04-29",1.25,1.0,"4:30pm-5:30pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-30","2026-04-30","2026-04-30",0.75,1.0,"11am-12pm","","Routine sync.","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-01","2026-04-30","2026-05-01",1.0,1.0,"4pm-5pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-02","2026-05-02","2026-05-02",1.0,1.0,"4:30pm-5:30pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","DSR Management","N/A","Internal Meeting / Sync","Planned","DSR Dashboard KT Meeting","High","Completed","2026-05-02","2026-05-02","2026-05-02",0.75,0.75,"4pm-4:45pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Status Call","Planned","WSR Review Meeting","High","Completed","2026-05-02","2026-05-02","2026-05-02",0.25,0.25,"2:15pm-2:30pm","","Reviewed and signed off.","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-04","2026-05-04","2026-05-04",1.0,1.0,"11:30am-12:30pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-05","2026-05-04","2026-05-05",1.5,1.5,"10:15am-11:15am","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-06","2026-05-06","2026-05-06",1.25,1.0,"3pm-4pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-07","2026-05-07","2026-05-07",1.25,1.0,"4:30pm-5:30pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Nxtagent Product","","Both / Holistic","Delivery & Release","Planned","Deployed new version of APGOV Reports","High","Completed","2026-05-07","2026-05-08","2026-05-07",1.0,1.0,"12:15pm-1:15pm","","Deployed a new version of AP Gov reports given by Srinivas Pykl","","Delivery","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-08","2026-05-07","2026-05-08",1.0,1.0,"12:30pm-1:30pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-09","2026-05-10","2026-05-09",1.0,1.0,"11:30am-12:30pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","DSR Management","N/A","TechOps & Support","Planned","DSR Migration","High","Completed","2026-05-09","2026-05-08","2026-05-09",1.0,0.75,"3:15pm-4pm","","","","TechOps","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Status Call","High","Recurring","2026-05-09","2026-05-08","2026-05-09",0.5,0.5,"4:30pm-5pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-11","2026-05-11","2026-05-11",2.0,1.5,"12:15pm-1:45pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Status Call","Planned","Status Call","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.0,1.0,"2:15pm-3:15pm","","","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-12","2026-05-12","",0.5,0.5,"3:15pm-3:45pm","","Standing cadence.","","—","NVA-Coord"],
  ["Bhanu","Client Bespoke Projects","SRM TDIP","N/A","TechOps & Support","Reactive / Unplanned","SRM TDIP Meeting Recording for client","High","Completed","2026-05-12","2026-05-13","2026-05-12",1.0,1.0,"5:45PM - 6 :45PM","","Attented the SRM TDIP Client meeting using meeting bot to create an MOM of the meeting","","TechOps","VA"],
  ["Bhanu","Client Bespoke Projects","SRM TDIP","N/A","TechOps & Support","Reactive / Unplanned","Worked on Meeting bot changes accordingly for SRM Client Meeting","High","Completed","2026-05-12","2026-05-13","2026-05-12",2.25,3.0,"2:45PM - 5:45PM","","Made changes to existing Meeting bot to fine tune it specifically for the SRM TDIP Meeting as asked by Prudhvi and Praneeth annaiya","","TechOps","VA"],
  ["Bhanu","Client Bespoke Projects","SRM TDIP","N/A","TechOps & Support","Reactive / Unplanned","Working on MOM of the SRM TDIP Client meeting","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.75,1.0,"6:45PM - 7:45PM","","Created an MOM for the meeting sent it to Prudhvi , Srinivas , Praneeth , Vatsav","","TechOps","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-13","2026-05-14","",1.0,1.0,"10:00 AM - 11:00AM","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Status Call","Planned","Status Call","High","Recurring","2026-05-13","2026-05-13","2026-05-13",0.5,0.75,"05:45 AM - 06:30 AM","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-14","2026-05-19","",1.0,1.0,"10:00 AM - 11:00AM","","","","—","NVA-Coord"],
  ["Bhanu","Nxtagent Product","IRI","Student","QA & Testing","Planned","Testing assessment after Content Upload","High","Completed","2026-05-14","2026-05-14","2026-05-14",0.75,0.75,"11:00 AM - 11:45 AM","","Closed out, no blockers.","https://docs.google.com/spreadsheets/d/ffneKGBavh","QA","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-15","2026-05-16","2026-05-15",1.0,0.75,"10:00 AM - 10:45AM","","","","—","NVA-Coord"],
  ["Bhanu","Nxtagent Product","IRI","N/A","TechOps & Support","Reactive / Unplanned","Create a mail template for vasavi","High","Completed","2026-05-15","2026-05-15","2026-05-15",1.0,1.0,"11AM - 12PM","","Wrapped up; notes shared with team.","","TechOps","VA"],
  ["Bhanu","Nxtagent Product","IRI","N/A","TechOps & Support","Reactive / Unplanned","Feedback from Vasavi Students","High","Completed","2026-05-15","2026-05-15","2026-05-15",3.5,4.5,"12PM - 2PM ; 3PM - 5:30PM","","","","TechOps","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-18","2026-05-17","2026-05-18",0.5,0.5,"10:00 AM - 10:30 AM","","Daily touchpoint.","","—","NVA-Coord"],
  ["Bhanu","Nxtagent Product","IRI","Student","QA & Testing","Planned","Testing assessment after Content Upload","High","Completed","2026-05-18","2026-05-19","2026-05-18",1.25,1.5,"10:30 PM - 12:00 AM","","Completed the IRI testing after content upload and account creation","","QA","VA"],
  ["Bhanu","Nxtagent Product","Sales Planning","N/A","TechOps & Support","Reactive / Unplanned","Working on MOM of the Demo meeting","High","Completed","2026-05-18","2026-05-18","2026-05-18",1.25,1.0,"11:00 AM - 12:PM","","Created an MOM for the meeting sent it to Prudhvi","","TechOps","VA"],
  ["Bhanu","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-19","2026-05-22","",0.5,0.5,"2pm-2:30pm","","","","—","NVA-Coord"],
  ["Pranat","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-23","2026-04-23","2026-04-23",1.0,1,"3pm-4pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Pranat","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-30","2026-04-30","2026-04-30",1.0,1,"2:30pm-3:30pm","","Standing cadence.","","—","NVA-Coord"],
  ["Pranat","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-15","2026-05-15","2026-05-15",1.0,1,"2pm-3pm","","Standing cadence.","","—","NVA-Coord"],
  ["Pranat","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-24","2026-04-24","2026-04-24",1.0,0.5,"3:30pm-4pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Pranat","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-25","2026-04-25","2026-04-25",1.0,1,"3pm-4pm","","","","—","NVA-Coord"],
  ["Pranat","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-18","2026-05-18","2026-05-18",1.0,0.5,"3:15pm-3:45pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Pranat","Sales and Business Development","Sales Planning","N/A","Sales - Planning & Coordination","Planned","Lead pipeline planning & coordination","Medium","Completed","2026-05-09","2026-05-13","2026-05-13",4.25,5,"11am-3pm","","","","Sales","VA"],
  ["Pranat","Sales and Business Development","Sales Planning","N/A","Sales - Calls & Demos","Planned","Prospect discovery calls","High","Completed","2026-05-07","2026-05-08","2026-05-08",2.5,3,"3pm-6pm","","","","Sales","VA"],
  ["Pranat","Sales and Business Development","Sales Planning","N/A","Sales - Planning & Coordination","Planned","Outreach list preparation","High","In Progress","2026-05-05","2026-05-06","",4.5,4,"9am-1pm","","","","Sales","VA"],
  ["Pranat","Sales and Business Development","Sales Planning","N/A","Internal Meeting / Sync","Planned","Sales sync with BD team","Medium","Completed","2026-04-25","2026-04-26","2026-04-26",1.0,1,"11:30am-12:30pm","","On track for ETA.","","—","NVA-Coord"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-21","2026-04-21","2026-04-21",1.0,1.0,"12:30- 2:00pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-21","2026-04-22","2026-04-21",2.5,3.0,"12/05/2026 12:30 pm- 14/05/2026 2:00 pm","","","https://docs.google.com/spreadsheets/d/n3ihTvAXpN","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-22","2026-04-22","2026-04-22",0.75,1.0,"4:30pm-5:30pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-22","2026-04-22","2026-04-22",2.75,3.0,"2:30pm-5:30pm","","Wrapped up; notes shared with team.","https://docs.google.com/spreadsheets/d/d37EgEKG89","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-23","2026-04-23","2026-04-23",1.0,1.0,"12:30pm-1:30pm","","Standing cadence.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-23","2026-04-22","2026-04-23",3.75,3.0,"9:30am-10:30am","","Closed out, no blockers.","https://docs.google.com/spreadsheets/d/dWFMFzRfHM","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-24","2026-04-23","2026-04-24",1.0,1.0,"11am-12pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-24","2026-04-24","2026-04-24",2.5,3.0,"12:30pm-3:30pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-25","2026-04-24","2026-04-25",1.0,1.0,"11:30am-12:30pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-25","2026-04-25","2026-04-25",2.25,3.0,"9:15am-10:15am","","Done — handed over for next step.","https://docs.google.com/spreadsheets/d/POkaiaEvGY","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-27","2026-04-27","2026-04-27",1.0,1.0,"11am-12pm","","","https://docs.google.com/spreadsheets/d/2VbYqdSJeC","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-27","2026-04-26","2026-04-27",2.75,3.0,"12:30pm-2pm","","Reviewed and signed off.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-28","2026-04-27","2026-04-28",1.0,1.0,"10:30am-11:30am","","Routine sync.","https://docs.google.com/spreadsheets/d/Dxj51I4TAt","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-28","2026-04-28","2026-04-28",3.0,3.0,"11am-2pm","","Done — handed over for next step.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-29","2026-04-29","2026-04-29",0.75,1.0,"10:30am-11:30am","","","https://docs.google.com/spreadsheets/d/Cr0uIamIsM","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-29","2026-04-29","2026-04-29",3.0,3.0,"2:15pm-3:45pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-04-30","2026-04-30","2026-04-30",1.25,1.0,"10am-11am","","Daily touchpoint.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-04-30","2026-04-29","2026-04-30",3.25,3.0,"11am-2pm","","Reviewed and signed off.","https://docs.google.com/spreadsheets/d/GoEd9Sf53G","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-01","2026-05-01","2026-05-01",1.0,1.0,"12:30pm-1:30pm","","Standing cadence.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-01","2026-04-30","2026-05-01",3.0,3.0,"2:30pm-3:30pm","","Closed out, no blockers.","https://docs.google.com/spreadsheets/d/qtXRTtqemW","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-02","2026-05-01","2026-05-02",1.0,1.0,"10am-11am","","Daily touchpoint.","https://docs.google.com/spreadsheets/d/H7mtqhjQZR","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-02","2026-05-02","2026-05-02",2.25,3.0,"4:15pm-5:45pm","","Closed out, no blockers.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-04","2026-05-03","2026-05-04",1.0,1.0,"3:15pm-4:15pm","","","https://docs.google.com/spreadsheets/d/70IIfgXhdW","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-04","2026-05-04","2026-05-04",2.5,3.0,"10:15am-12:15pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-05","2026-05-05","2026-05-05",0.75,1.0,"4pm-5pm","","","https://docs.google.com/spreadsheets/d/OYf0Yh6d5A","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-05","2026-05-06","2026-05-05",3.25,3.0,"12pm-2:30pm","","","https://docs.google.com/spreadsheets/d/nlr2cMpszI","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-06","2026-05-05","2026-05-06",0.75,1.0,"11:15am-12:15pm","","Standing cadence.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-06","2026-05-05","2026-05-06",3.75,3.0,"12:30pm-2:30pm","","Wrapped up; notes shared with team.","https://docs.google.com/spreadsheets/d/JtqbLbYrYD","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-07","2026-05-07","2026-05-07",2.5,2,"10am-11:30am","","","https://docs.google.com/spreadsheets/d/Y4d9n0Xv00","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-07","2026-05-07","2026-05-07",1.25,1.5,"4:30pm-6pm","","Done — handed over for next step.","https://docs.google.com/spreadsheets/d/R6IIl92EtE","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-08","2026-05-08","2026-05-08",0.75,1,"2pm-3pm","","Routine sync.","https://docs.google.com/spreadsheets/d/MXvlX1djRi","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-08","2026-05-08","2026-05-08",1.25,1,"9:15am-10:15am","","","https://docs.google.com/spreadsheets/d/gsij6X7Ok8","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-09","2026-05-09","2026-05-09",4.0,4,"10:30am-1:30pm","","","https://docs.google.com/spreadsheets/d/TslaRJ0VJl","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-09","2026-05-09","2026-05-09",2.5,2,"3:30pm-4:30pm","","","https://docs.google.com/spreadsheets/d/Uo8k2fRN2B","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.75,2,"3pm-5pm","","Routine sync.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-11","2026-05-12","2026-05-11",1.0,1,"3:15pm-4:15pm","","","https://docs.google.com/spreadsheets/d/xHgD1OQke0","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-12","2026-05-12","2026-05-12",1.5,2,"11am-12pm","","","https://docs.google.com/spreadsheets/d/e68u93RAOL","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-12","2026-05-11","2026-05-12",2.0,2.5,"9:15am-10:45am","","","https://docs.google.com/spreadsheets/d/I5HOsfyIEd","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-13","2026-05-12","2026-05-13",1.0,1,"11:30am-12:30pm","","","https://docs.google.com/spreadsheets/d/bksf0tyEOf","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-13","2026-05-13","2026-05-13",3.0,3,"11:15am-1:15pm","","Delivered as planned.","https://docs.google.com/spreadsheets/d/CoqdUPfvH8","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-14","2026-05-13","2026-05-14",2.5,3,"4:15pm-7:15pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-14","2026-05-14","2026-05-14",1.5,1.5,"9:15am-10:45am","","Done — handed over for next step.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-15","2026-05-15","2026-05-15",3.25,3,"9:15am-10:45am","","","https://docs.google.com/spreadsheets/d/nlceQmYjKt","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-15","2026-05-14","2026-05-15",5.0,4,"9:15am-12:15pm","","Reviewed and signed off.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-16","2026-05-15","2026-05-16",3.0,3,"4:30pm-7:30pm","","","https://docs.google.com/spreadsheets/d/jJK7ggWW12","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-16","2026-05-17","2026-05-16",2.25,2.5,"3:15pm-5:45pm","","","https://docs.google.com/spreadsheets/d/riLRc3uoU5","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-18","2026-05-18","2026-05-18",1.5,2,"4:15pm-6:15pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-18","2026-05-18","2026-05-18",3.0,4,"10:15am-2:15pm","","Reviewed and signed off.","https://docs.google.com/spreadsheets/d/zOlnZTV1YF","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-19","2026-05-19","2026-05-19",1.0,1.5,"3:30pm-5pm","","Routine sync.","https://docs.google.com/spreadsheets/d/2mdcdwmwCy","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-19","2026-05-18","2026-05-19",1.0,1,"10:15am-11:15am","","Closed out, no blockers.","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Conduct Standup call and follow updates","High","Recurring","2026-05-20","2026-05-20","2026-05-20",2.5,2.5,"11am-1pm","","","","QA","VA"],
  ["Kiran","Nxtagent Product","Admin Common Features","Both / Holistic","QA & Testing","Planned","Do regression automation testing","High","Completed","2026-05-20","2026-05-21","2026-05-20",1.5,2,"9am-11am","","","https://docs.google.com/spreadsheets/d/nnmOF17QDi","QA","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 21/04/2026","High","Recurring","2026-04-21","2026-04-20","2026-04-21",1.5,1.75,"12:30- 2:00pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Meeting with Ops team","High","Completed","2026-04-21","2026-04-21","2026-04-21",0.25,0.25,"12:15pm-12:30pm","","Closed out, no blockers.","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Holistic","N/A","Planning & Requirements","Planned","Operations strategy to make more students to finish assessments","High","Completed","2026-04-21","2026-04-21","2026-04-21",3.0,3.0,"3:30pm-6:30pm","","NxtAgent Operations Strategy Document Had prepared the document and will be discussed with ops team","https://docs.google.com/document/d/gFP0xOLsgd","Planning","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 22/04/2026","High","Recurring","2026-04-22","2026-04-22","2026-04-22",1.0,1.0,"4:15pm-5:15pm","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Interview Agent","Student","TechOps & Support","Planned","Content upload Technical of interview agent and testin uploaded content","High","Completed","2026-04-22","2024-04-29","2024-04-29",26.5,24.0,"10am-1pm","22/04/2026 - 02:00:00 23/04/2026 - 05:00:00 24/04/2026 - 06:00:00 25/04/2026 - 06:00:00 27/04/2026 - 06:00:00 28/04/2026 - 05:00:00 29/04/2026 - 05:00:00","Uploaded 27 out of 27 assessments only technical so far. The Te round also needs to be uploaded for all 27 roles ones i get it fron Nikhil Penumetcha, Which the content must be validated from Prudhvi. The uploaded content is been tested","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Interview Agent","Student","TechOps & Support","Planned","Content upload Technical of interview agent and testin uploaded content","High","Completed","2026-04-22","2024-04-29","2024-04-29",13.75,11.0,"9:30am-12pm","28/04/2026 - 05:00:00 29/04/2026 - 05:00:00","Uploaded 27 out of 27 assessments only technical so far. The Te round also needs to be uploaded for all 27 roles ones i get it fron Nikhil Penumetcha, Which the content must be validated from Prudhvi. The uploaded content is been tested","","TechOps","VA"],
  ["Kartheek","Internal Tools","Client Engagement- Ops","Student","Planning & Requirements","Planned","Mailing agent document for additional feature","Medium","On Hold","2026-04-22","2026-04-23","",4.5,4.0,"3pm-7pm","22/04/2026 - 02:00:00 04/05/2026 - 02:00:00","Not an urgent priority will be completed the document after the content uploading","https://docs.google.com/document/d/Es4zTK9YvS","Planning","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 23/04/2026","High","Recurring","2026-04-23","2026-04-24","2026-04-23",1.0,1.0,"3:15pm-4:15pm","","Standing cadence.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 24/04/2026","High","Recurring","2026-04-24","2026-04-24","2026-04-24",1.25,1.0,"11am-12pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Kartheek","Internal Tools","Holistic","N/A","Planning & Requirements","Planned","Meeting with Ops team about opertions straegy","High","Completed","2026-04-24","2026-04-24","2026-04-24",2.25,2.0,"3:15pm-5:15pm","","Reviewed and signed off.","https://docs.google.com/document/d/2A2xKChdNJ","Planning","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 25/04/2026","High","Recurring","2026-04-25","2026-04-24","2026-04-25",1.0,1.0,"12pm-1pm","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Academic Agent","Admin / Management","TechOps & Support","Planned","Academic Agent SRM - AP Update for all 6 subjects","High","Completed","2026-04-25","2026-04-25","2026-04-25",0.75,0.75,"12pm-12:45pm","","Closed out, no blockers.","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 27/04/2026","High","Recurring","2026-04-27","2026-04-28","2026-04-27",1.0,1.0,"2:15pm-3:15pm","","Standing cadence.","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Holistic","N/A","Planning & Requirements","Planned","Meeting with Prudhvi regading the new assessment to gitam students","High","Completed","2026-04-27","2026-04-26","2026-04-27",1.25,1.0,"12:15pm-1:15pm","","Discussed about the assessment and need to confirm whether the assessment should be placed under My Assessments or IRI.","","Planning","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 28/04/2026","High","Recurring","2026-04-28","2026-04-27","2026-04-28",1.0,1.0,"9:15am-10:15am","","Standing cadence.","","—","NVA-Coord"],
  ["Kartheek","Internal Tools","Holistic","N/A","Internal Meeting / Sync","Planned","KT Meeting provided by Srinivas nxtagent garu","High","Completed","2026-04-28","2026-04-28","2026-04-28",2.0,2.0,"12pm-1:30pm","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 29/04/2026","High","Recurring","2026-04-29","2026-04-30","2026-04-29",1.0,1.0,"12:15pm-1:15pm","","Routine sync.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 30/04/2026","High","Recurring","2026-04-30","2026-04-30","2026-04-30",1.0,1.0,"3:15pm-4:15pm","","","","—","NVA-Coord"],
  ["Kartheek","Internal Tools","Holistic","N/A","Planning & Requirements","Planned","Content Upload API – User Manual Document","Medium","Completed","2026-04-30","2026-05-04","2026-05-04",3.75,3.0,"9:30am-10:30am","30/04/2026 - 02:00:00 04/05/2026 - 01:00:00","Got a Review from Nikhil and made changes and uploaded into drive","","Planning","VA"],
  ["Kartheek","Nxtagent Product","Holistic","Student","Planning & Requirements","Planned","Survey for feedback of the students","High","On Hold","2026-04-30","2026-04-30","2026-04-30",1.75,2.0,"3:15pm-5:15pm","","Prepared few questions for the survey for the students. These questions has to be validated by Praneeth Konda. ones done we will create a google form and share it with students","https://docs.google.com/document/d/xKkZssTKu3","Planning","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 01/05/2026","High","Recurring","2026-05-01","2026-05-01","2026-05-01",0.75,1.0,"12:15pm-1:15pm","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Student Common Features","Student","TechOps & Support","Planned","Heygen agent generation","High","Completed","2026-05-01","2026-05-01","2026-05-01",2.25,3.0,"10:30am-12pm","","Created Hey Gen Avatars and Mailed srikar all the created avatars and informed Prudhvi","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 02/05/2026","High","Recurring","2026-05-02","2026-05-01","2026-05-02",0.75,1.0,"2:30pm-3:30pm","","Routine sync.","","—","NVA-Coord"],
  ["Kartheek","Internal Tools","Holistic","N/A","Internal Meeting / Sync","Planned","New DSR KT Meeting","High","Completed","2026-05-02","2026-05-02","2026-05-02",0.75,0.75,"4:30pm-5:15pm","","Delivered as planned.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Meeting with Ops team","High","Completed","2026-05-02","2026-05-01","2026-05-02",0.5,0.5,"3pm-3:30pm","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 04/05/2026","High","Recurring","2026-05-02","2026-05-05","2026-05-04",1.0,1.0,"12pm-1pm","","Standing cadence.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 06/05/2026","High","Recurring","2026-05-02","2026-05-05","2026-05-06",0.75,1.0,"11:15am-12:15pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Interview Agent","Student","TechOps & Support","Planned","HR Content Uploading","High","Completed","2026-05-06","2026-05-09","2026-05-09",12.0,12.0,"12pm-3pm","\"06/05/2026 - 01:00:00 06/05/2026 - 05:00:00 6/05/2026 - 06:00:00\"","Uploaded 31/31 Roles and tested","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 07/05/2026","High","Recurring","2026-05-02","2026-05-01","2026-05-02",1.0,1.0,"11am-12pm","","Standing cadence.","","—","NVA-Coord"],
  ["Kartheek","Internal Tools","Holistic","N/A","Design & Wireframing","Planned","ID Card Desing for Synexa","High","Completed","2026-05-07","2026-05-08","2026-05-08",10.0,8.0,"4:30pm-6pm","\"07/05/2026 - 05:00:00 08/05/2026 - 03:00:00\"","Mailed Desing to prudhvi and praneeth and wating for their review","https://www.figma.com/file/zjH4QDoafg","Design","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 08/05/2026","High","Recurring","2026-05-08","2026-05-09","2026-05-08",1.0,1.0,"10am-11am","","Routine sync.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 09/05/2026","High","Recurring","2026-05-09","2026-05-09","2026-05-09",1.0,1.0,"12:15pm-1:15pm","","Routine sync.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 11/05/2026","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.25,1.0,"4pm-5pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Holistic","N/A","Planning & Requirements","Planned","broadcast email templates for gitam","High","In Progress","2026-05-11","2026-05-12","",3.0,2.0,"12:30pm-1:30pm","","Completed the Templates and shared with praneeth for validation onse it's done we will be emailing GITAM students","https://docs.google.com/document/d/Vc0PkwBM2f","Planning","VA"],
  ["Kartheek","Nxtagent Product","Holistic","Both / Holistic","TechOps & Support","Reactive / Unplanned","Gitam Update","High","Completed","2026-05-11","2026-05-11","2026-05-11",2.0,1.5,"11am-12pm","","I have emailed the GITAM update to Prudhvi","","TechOps","VA"],
  ["Kartheek","Internal Operations","DSR Management","N/A","Project Management","Planned","DSR Migration","High","Completed","2026-05-11","2026-05-11","2026-05-11",1.0,1.0,"12:15pm-1:15pm","","","","Delivery","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 12/05/2026","High","Completed","2026-05-12","2026-05-13","2026-05-12",1.0,1.0,"10:00 - 11:00 AM","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Holistic","Both / Holistic","TechOps & Support","Planned","Vasavi Student account Creation","High","Completed","2026-05-12","2026-05-12","2026-05-12",1.5,1.25,"03:00 - 4:20 PM","","Created All students to Vasavi partner","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Holistic","Both / Holistic","TechOps & Support","Planned","Research for AI Avatar cretion tools","High","Completed","2026-05-12","2026-05-12","2026-05-12",1.25,1.0,"11:20 - 12:30 PM","","Looked for new tools for creating AI avatars but coudent find any usefull ones","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Holistic","Both / Holistic","TechOps & Support","Planned","segregation of content of data structures round 1 assessment","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.75,1.0,"12:30 - 01:30 PM","","From the Practice segregated the content for the My assessment","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Ops Standup","High","Recurring","2026-05-12","2026-05-12","2026-05-12",0.25,0.25,"11:00 - 11:20 AM","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","IRI","Student","TechOps & Support","Planned","Vasavi HR content Uploading","High","Completed","2026-05-12","2026-05-12","2026-05-12",0.5,0.75,"05:00 - 05:40 PM","","Uploaded the HR content","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 13/05/2026","High","Recurring","2026-05-13","2026-05-13","2026-05-13",1.25,1.0,"10:00 - 11:00 AM","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Ops Standup","High","Recurring","2026-05-13","2026-05-14","2026-05-13",0.25,0.25,"11:00 - 11:20 AM","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","IRI","Student","QA & Testing","Planned","Vasavi Technical & HR Assessments Testing","High","Completed","2026-05-13","2026-05-13","2026-05-13",1.0,1.0,"11:30 - 12:30 PM","","Test and informed to praneeth, Every in the content is good and report Generated. But found a bug in the report and informed to rahul it is fixed in QA and in prod it will be fixed in V2","","QA","VA"],
  ["Kartheek","Internal Tools","","N/A","TechOps & Support","Planned","Meeting with Nikhil Sai Varma nxtagent regarding the DS Round 1 content","High","Completed","2026-05-13","2026-05-13","2026-05-13",0.5,0.5,"02:00 - 02:30 PM","","","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Skill Agent","Student","TechOps & Support","Planned","DS Round 1 Content Consolidation","High","Completed","2026-05-13","2026-05-13","2026-05-13",3.0,3.0,"03:30 - 06:30 PM","","Consolidated and uploaded the content","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Skill Agent","Student","TechOps & Support","Planned","DS Round 1 Content Uploading & testing","High","Completed","2026-05-13","2026-05-13","2026-05-14",1.0,1.0,"06:30 - 07:30 PM","","Uploaded The content","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Status Call","Planned","Daily Status Call","High","Recurring","2026-05-13","2026-05-13","2026-05-13",0.25,0.25,"05:45 - 6:00 PM","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 14/05/2026","High","Recurring","2026-05-14","2026-05-14","2026-05-14",1.25,1.0,"10:00 - 11:00 AM","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Ops Standup","High","Recurring","2026-05-14","2026-05-15","2026-05-14",0.5,0.5,"11:00 - 11:30 AM","","Routine sync.","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Holistic","N/A","TechOps & Support","Planned","Heygen AI agent Videos generation","High","On Hold","2026-05-14","2026-05-14","2026-05-14",1.0,1.0,"12:00 - 01:00 PM","","Waiting on stakeholder input.","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Holistic","N/A","TechOps & Support","Reactive / Unplanned","Looking for Any alternatives for Heygen","High","In Progress","2026-05-14","2026-05-14","2026-05-14",2.25,3.0,"02:30 - 6:00 PM","","Will be emailing to the team regarding the progress","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Status Call","Planned","Daily Status Call","High","Completed","2026-05-14","2026-05-14","2026-05-14",0.25,0.25,"05:45 - 06:00 PM","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 15/05/2026","High","Recurring","2026-05-15","2026-05-15","2026-05-15",1.0,1.0,"10:00 - 11:00 AM","","Routine sync.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Ops Standup","High","Recurring","2026-05-15","2026-05-15","2026-05-15",0.25,0.25,"11:00 - 11:20 AM","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","Holistic","N/A","TechOps & Support","Planned","Operations Pipeline for a POC, New Client, and Old client","High","In Progress","2026-05-15","2026-05-15","2026-05-15",5.0,4.0,"11:30 - 12:30 PM 02:00 - 5:30 PM","","Created for POC and New client","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Resume Agent","Student","TechOps & Support","Reactive / Unplanned","Job Creation in Resume agent for Vasavi","High","Completed","2026-05-15","2026-05-15","2026-05-15",1.0,1.0,"12:30 - 01:00 PM","","Created 3 job Profile for Vasavi resume agent","","TechOps","VA"],
  ["Kartheek","Internal Operations","","N/A","Status Call","Planned","Daily Status Call","High","Recurring","2026-05-15","2026-05-14","2026-05-15",0.25,0.25,"05:45 - 6:00 PM","","Standing cadence.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 16/05/2026","High","Recurring","2026-05-16","2026-05-17","2026-05-16",1.0,1.0,"10:00 - 11:00 AM","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Ops Standup","High","Recurring","2026-05-16","2026-05-16","2026-05-16",0.25,0.25,"11:00 - 11:20 AM","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","IRI","N/A","TechOps & Support","Planned","RVRJC College Student Creations","High","Completed","2026-05-16","2026-05-16","2026-05-16",1.25,1.5,"1:00 - 2:00 PM 2:30 - 3:00 Pm","","Reviewed and signed off.","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Planned","WSR Review Meeting","High","Completed","2026-05-16","2026-05-16","2026-05-16",0.25,0.25,"2:00 - 2:15 PM","","I was asked to send a mail for : Deadlines Clearer Communication Priority Shifts Career Growth DSR","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","IRI","N/A","Internal Meeting / Sync","Planned","Followup's regading RVRJC college","High","Completed","2026-05-16","2026-05-17","2026-05-16",1.0,1.0,"12pm-1pm","","Done — handed over for next step.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Daily Standup","Planned","Daily Standup Call 18/05/2026","High","Completed","2026-05-18","2026-05-17","2026-05-18",0.75,0.75,"10:00 - 10:30","","","","—","NVA-Coord"],
  ["Kartheek","Nxtagent Product","IRI","Student","TechOps & Support","Planned","RVRJC Content Testing","High","Completed","2026-05-18","2026-05-18","2026-05-18",1.0,1.5,"10:30 PM - 12:00 AM","","Tested Both Technical and HR interview","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Resume Agent","Student","TechOps & Support","Planned","Resume Agent Job Profiles Uploade for RVRJC College","High","Completed","2026-05-18","2026-05-18","2026-05-18",3.0,2.75,"10:30 AM - 12:30 PM 05:00 PM - 05:45 PM","","Uploaded The JD's for TCS and Infosys","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Skill Agent","Student","TechOps & Support","Planned","GITAM My Assessment Update Report","High","Completed","2026-05-18","2026-05-18","2026-05-18",1.0,1.0,"04:00 - 05:00","","Update Given to Praneeth","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","IRI","Student","TechOps & Support","Reactive / Unplanned","Content Uploading For RVRJC college","High","Completed","2026-05-18","2026-05-18","2026-05-18",2.0,1.75,"12:30 - 02:00 03:00 - 03:15","","Uploaded Both Technical and HR assessments","","TechOps","VA"],
  ["Kartheek","Nxtagent Product","Holistic","Both / Holistic","Internal Meeting / Sync","Reactive / Unplanned","Meeting Regarding OPS Checklist","High","Completed","2026-05-18","2026-05-18","2026-05-18",0.5,0.5,"03:30 - 04:00","","Wrapped up; notes shared with team.","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Status Call","Planned","Daily Status Call","High","Recurring","2026-05-18","2026-05-17","2026-05-18",0.75,0.75,"05:45 - 06:25","","","","—","NVA-Coord"],
  ["Kartheek","Internal Operations","","N/A","Other","Planned","Upload Resume in the RVRJC college","High","Completed","","","",0.5,1,"2:30pm-3:30pm","","","","Others","NVA-Admin"],
  ["Praneeth","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-11","2026-05-11","2026-05-11",1.0,1,"12:30pm-1:30pm","","Standing cadence.","","—","NVA-Coord"],
  ["Praneeth","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-15","2026-05-15","2026-05-15",1.0,0.5,"10:30am-11am","","","","—","NVA-Coord"],
  ["Praneeth","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-23","2026-04-23","2026-04-23",1.0,0.5,"2:30pm-3pm","","Standing cadence.","","—","NVA-Coord"],
  ["Praneeth","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-18","2026-05-18","2026-05-18",1.0,1,"11:15am-12:15pm","","Daily touchpoint.","","—","NVA-Coord"],
  ["Praneeth","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-04-22","2026-04-22","2026-04-22",1.0,0.5,"12:30pm-1pm","","","","—","NVA-Coord"],
  ["Praneeth","Nxtagent Product","","N/A","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-20","2026-05-20","2026-05-20",1.0,1,"12:30pm-1:30pm","","Standing cadence.","","—","NVA-Coord"],
  ["Praneeth","Nxtagent Product","Skill Agent","Student","Project Management","Planned","Sprint oversight & WSR reviews","Medium","In Progress","2026-05-11","2026-05-13","",15.5,14,"9am-1pm","","","","Delivery","VA"],
  ["Praneeth","Nxtagent Product","Skill Agent","Student","Planning & Requirements","Planned","Skill Agent — requirements review","High","Completed","2026-05-02","2026-05-05","2026-05-05",6.5,6,"2:30pm-6:30pm","","","https://docs.google.com/document/d/WnvnjPZGBs","Planning","VA"],
  ["Praneeth","Nxtagent Product","Skill Agent","Student","Internal Meeting / Sync","Planned","PM sync across squads","Medium","Completed","2026-04-29","2026-04-30","2026-04-30",2.25,2,"3pm-5pm","","","","—","NVA-Coord"],
  ["Praneeth","Nxtagent Product","Skill Agent","Student","Daily Standup","Planned","Daily Standup Call","High","Recurring","2026-05-01","2026-05-03","",0.75,1,"2:15pm-3:15pm","","","","—","NVA-Coord"],
  ["Praneeth","Internal Operations","Governance","N/A","Project Management","Planned","Internal Operations — Governance work","High","In Progress","2026-05-06","2026-05-10","",8.75,8,"2:15pm-6:15pm","","","","Delivery","VA"],
];

/* ---------- LEAVE MANAGEMENT — seed data ---------- */
const REAL_HOLIDAYS = [
  {date:"2026-01-01",name:"New Year"},
  {date:"2026-01-15",name:"Sankranthi"},
  {date:"2026-01-16",name:"Kanuma"},
  {date:"2026-01-26",name:"Republic Day"},
  {date:"2026-03-19",name:"Ugadhi"},
  {date:"2026-04-03",name:"Good Friday"},
  {date:"2026-06-02",name:"Telangana Formation Day"},
];

const REAL_LEAVES = [
  {employee:"Bhanu",type:"Casual Leave",code:"CL",startDate:"2026-02-11",endDate:"2026-02-11",days:1},
  {employee:"Bhanu",type:"Casual Leave",code:"CL",startDate:"2026-03-11",endDate:"2026-03-11",days:1},
  {employee:"Bhanu",type:"Casual Leave",code:"CL",startDate:"2026-03-27",endDate:"2026-03-27",days:1},
  {employee:"Bhanu",type:"Sick Leave",code:"SL",startDate:"2026-02-12",endDate:"2026-02-12",days:1},
  {employee:"Bhanu",type:"Sick Leave",code:"SL",startDate:"2026-03-12",endDate:"2026-03-12",days:1},
  {employee:"Bhanu",type:"Sick Leave",code:"SL",startDate:"2026-05-16",endDate:"2026-05-16",days:1},
  {employee:"Manasa",type:"Casual Leave",code:"CL",startDate:"2026-01-14",endDate:"2026-01-14",days:1},
  {employee:"Manasa",type:"Casual Leave",code:"CL",startDate:"2026-02-02",endDate:"2026-02-02",days:1},
  {employee:"Manasa",type:"Casual Leave",code:"CL",startDate:"2026-03-30",endDate:"2026-03-30",days:1},
  {employee:"Manasa",type:"Casual Leave",code:"CL",startDate:"2026-04-10",endDate:"2026-04-10",days:1},
  {employee:"Manasa",type:"Comp Off",code:"C-Off",startDate:"2026-04-23",endDate:"2026-04-23",days:1},
];

const LEAVE_TYPES = [
  { name:"Casual Leave",    code:"CL",    annual:12, color:"#6aa8e0", icon:"☕" },
  { name:"Sick Leave",      code:"SL",    annual:10, color:"#d4684e", icon:"🌡️" },
  { name:"Privilege Leave", code:"PL",    annual:15, color:"#9b7bd4", icon:"🌴" },
  { name:"Comp Off",        code:"C-Off", annual:0,  color:"#5fb37a", icon:"⇄", earned:true },
  { name:"Unpaid Leave",    code:"UP",    annual:0,  color:"#8a8577", icon:"○" },
];
const LEAVE_TYPE_BY_NAME = Object.fromEntries(LEAVE_TYPES.map((t)=>[t.name,t]));


/* ---------- TAXONOMY ---------- */
const PROJECTS = ["Nxtagent Product","Client Bespoke Projects","HR Product","Sales Portal","Internal Tools","Internal Operations","Learning & R&D","Events & Sponsorships","Sales and Business Development"];
const SUBPROJECTS = {
  "Nxtagent Product": ["Interview Agent","Academic Agent","Skill Agent","Resume Agent","Viva Agent","Conversational Agent/ Support","Student Common Features","Admin Common Features","IRI","Holistic"],
  "Client Bespoke Projects": ["SRM TDIP","APSSDC"],
  "HR Product": ["Core HR Module","Hiring Module"],
  "Sales Portal": ["Sales Portal"],
  "Internal Tools": ["Super Admin"],
  "Internal Operations": ["Governance","DSR Management","IT Admin","HR Ops","Finance Ops"],
  "Events & Sponsorships": ["APTPO 2026","APSSDC"],
  "Learning & R&D": ["Holistic","Hiring Module"],
  "Sales and Business Development": ["Lead Outreach","Sales Planning","Client Engagement"],
};
const APP_SIDES = ["Student","Admin / Management","Both / Holistic","N/A"];
const WORK_CATEGORIES = ["Planned","Reactive / Unplanned","Blocked / Waiting"];
const PRIORITIES = ["High","Medium","Low"];
const STATUSES = ["Completed","In Progress","Not Started","On Hold","Recurring"];
const TASK_TYPE_MAP = {
  "Planning & Requirements":{domain:"Planning",vana:"VA"},"Design & Wireframing":{domain:"Design",vana:"VA"},
  "Architecture & Tech Design":{domain:"Development",vana:"VA"},"Development":{domain:"Development",vana:"VA"},
  "QA & Testing":{domain:"QA",vana:"VA"},"Delivery & Release":{domain:"Delivery",vana:"VA"},
  "Project Management":{domain:"Delivery",vana:"VA"},"TechOps & Support":{domain:"TechOps",vana:"VA"},
  "Operations Execution":{domain:"TechOps",vana:"VA"},"Content":{domain:"Others",vana:"VA"},
  "Research and Analysis":{domain:"Planning",vana:"VA"},
  "Sales - Planning & Coord":{domain:"Sales",vana:"VA"},"Sales - Planning & Coordination":{domain:"Sales",vana:"VA"},
  "Sales - Calls & Demos":{domain:"Sales",vana:"VA"},
  "Client Meeting":{domain:"Inherits",vana:"VA"},"Daily Standup":{domain:"—",vana:"NVA-Coord"},
  "Status Call":{domain:"—",vana:"NVA-Coord"},
  "Internal Meeting / Sync":{domain:"—",vana:"NVA-Coord"},"HR & Governance":{domain:"Others",vana:"NVA-Admin"},
  "IT Admin & Access":{domain:"Others",vana:"NVA-Admin"},"Finance":{domain:"Others",vana:"NVA-Admin"},
  "Administrative / Misc":{domain:"Others",vana:"NVA-Admin"},"Other":{domain:"Others",vana:"NVA-Admin"},
};
const TASK_TYPES = Object.keys(TASK_TYPE_MAP);
const HOURS_HELP = [["15m",0.25],["30m",0.5],["45m",0.75],["1h",1],["1h30",1.5],["2h",2],["2h30",2.5],["3h",3],["4h",4],["6h",6],["8h",8]];

const deriveClassification = (taskType, project) => {
  const b = TASK_TYPE_MAP[taskType];
  if (!b) return { domain: "—", vana: "—" };
  if (b.domain === "Inherits") return { domain: project ? "Delivery" : "Inherits", vana: b.vana };
  return { ...b };
};
const vanaGroup = (v) => (v === "VA" ? "VA" : "NVA");

/* ---------- SEED (real data injected below as REAL_USERS / REAL_COLS / REAL_ROWS) ---------- */
let _uid = 0;
const uid = (p="id") => `${p}_${++_uid}`;

function makeUsers() {
  return REAL_USERS.map((u)=>({ id: uid("u"), name:u.name, role:u.role, entity:u.entity,
    billingCycle:u.billingCycle, active:u.active, projects:u.projects||[] }));
}

function makeEntries(users) {
  const by = Object.fromEntries(users.map((u)=>[u.name,u.id]));
  const idx = Object.fromEntries(REAL_COLS.map((c,i)=>[c,i]));
  return REAL_ROWS.map((r)=>{
    const g = (k)=> r[idx[k]];
    const taskType = g("taskType") || "Other";
    const project = g("project") || "";
    let domain = g("domain"), vana = g("vana");
    if (!domain || !vana) { const c = deriveClassification(taskType, project); domain=c.domain; vana=c.vana; }
    return { id:uid("t"), ownerId:by[g("owner")], project, subProject:g("subProject")||"", appSide:g("appSide")||"N/A",
      taskType, workCategory:g("workCategory")||"Planned", description:g("description")||"", priority:g("priority")||"High",
      status:g("status")||"Completed", startDate:g("startDate")||"", estEndDate:g("estEndDate")||"", actEndDate:g("actEndDate")||"",
      estHours:g("estHours")??null, actHours:g("actHours")??null, timeWorked:g("timeWorked")||"", breakdown:g("breakdown")||"",
      comments:g("comments")||"", deliverable:g("deliverable")||"", domain, vana, flagged:false, approved:false };
  }).filter((e)=> e.ownerId);
}

/* ---------- ACCESS LAYER ---------- */
function makeAccess(state, cu) {
  const usersById = Object.fromEntries(state.users.map((u)=>[u.id,u]));
  const isAdmin = cu.role==="admin", isPM = cu.role==="pm";
  const pmP = new Set(cu.projects||[]);
  const inScope = (e) => isAdmin ? true : isPM ? (e.ownerId===cu.id || pmP.has(e.project)) : e.ownerId===cu.id;
  // For leaves: PM can approve leaves of people on their projects (computed from DSR entries)
  const pmEmployeeIds = new Set();
  if (isPM) {
    pmEmployeeIds.add(cu.id);
    state.entries.forEach((e)=>{ if(pmP.has(e.project)) pmEmployeeIds.add(e.ownerId); });
  }
  return {
    currentUser:cu, isAdmin, isPM, usersById, inScope, pmEmployeeIds,
    visibleEntries: () => state.entries.filter(inScope),
    ownEntries: () => state.entries.filter((e)=>e.ownerId===cu.id),
    visibleEmployees: () => {
      if (isAdmin) return state.users.filter((u)=>u.active);
      if (isPM) { return state.users.filter((u)=>pmEmployeeIds.has(u.id)&&u.active); }
      return state.users.filter((u)=>u.id===cu.id);
    },
    canEditFactual: (e)=> isAdmin || e.ownerId===cu.id,
    canEditStatusPriority: (e)=> isAdmin || e.ownerId===cu.id || (isPM && inScope(e)),
    canComment: (e)=> isAdmin || e.ownerId===cu.id || (isPM && inScope(e)),
    canDelete: (e)=> isAdmin || e.ownerId===cu.id,
    // ----- LEAVE permissions -----
    visibleLeaves: () => {
      const all = state.leaves || [];
      if (isAdmin) return all;
      if (isPM) return all.filter((l)=> pmEmployeeIds.has(l.employeeId));
      return all.filter((l)=>l.employeeId===cu.id);
    },
    myLeaves: () => (state.leaves||[]).filter((l)=>l.employeeId===cu.id),
    pendingForMe: () => {
      const all = state.leaves || [];
      if (isAdmin) return all.filter((l)=>l.status==="Pending");
      if (isPM) return all.filter((l)=>l.status==="Pending" && pmEmployeeIds.has(l.employeeId) && l.employeeId!==cu.id);
      return [];
    },
    canApproveLeave: (l)=> {
      if (!l || l.status!=="Pending") return false;
      if (l.employeeId===cu.id) return false; // can't approve own
      if (isAdmin) return true;
      if (isPM) return pmEmployeeIds.has(l.employeeId);
      return false;
    },
    canCancelLeave: (l)=> {
      if (!l) return false;
      if (l.employeeId===cu.id && l.status==="Pending") return true;
      if (l.employeeId===cu.id && l.status==="Approved" && l.startDate > todayISO()) return true;
      if (isAdmin) return true;
      return false;
    },
  };
}

/* ---------- STORE ---------- */
function makeLeaves(users) {
  const by = Object.fromEntries(users.map((u)=>[u.name,u.id]));
  const out = [];
  // Historical (approved) leaves from the real tracker
  REAL_LEAVES.forEach((r)=>{
    if (!by[r.employee]) return;
    out.push({
      id: uid("lv"), employeeId: by[r.employee], type: r.type, code: r.code,
      startDate: r.startDate, endDate: r.endDate, days: r.days,
      reason: "Approved historical leave (from tracker)", status: "Approved",
      appliedOn: r.startDate, approverId: by["Kiran"], approverNote: "",
      decidedOn: r.startDate, halfDay: false,
    });
  });
  // A few seeded pending requests for demo
  const pending = [
    { who:"Srivani", type:"Casual Leave", code:"CL", s:"2026-05-25", e:"2026-05-25", reason:"Family function" },
    { who:"Ram Charan", type:"Sick Leave", code:"SL", s:"2026-05-22", e:"2026-05-23", reason:"Doctor follow-up" },
    { who:"Kartheek", type:"Privilege Leave", code:"PL", s:"2026-06-08", e:"2026-06-12", reason:"Long planned vacation" },
    { who:"Rahul B", type:"Casual Leave", code:"CL", s:"2026-05-29", e:"2026-05-29", reason:"Personal work" },
  ];
  pending.forEach((p)=>{
    if (!by[p.who]) return;
    const days = workingDays(p.s, p.e);
    out.push({
      id: uid("lv"), employeeId: by[p.who], type: p.type, code: p.code,
      startDate: p.s, endDate: p.e, days, reason: p.reason, status: "Pending",
      appliedOn: "2026-05-18", approverId: null, approverNote: "",
      decidedOn: null, halfDay: false,
    });
  });
  // Some upcoming approved (after today)
  const approved = [
    { who:"Nikhil", type:"Privilege Leave", code:"PL", s:"2026-06-15", e:"2026-06-19", reason:"Travel" },
    { who:"Bhanu", type:"Casual Leave", code:"CL", s:"2026-05-27", e:"2026-05-27", reason:"Personal" },
  ];
  approved.forEach((p)=>{
    if (!by[p.who]) return;
    const days = workingDays(p.s, p.e);
    out.push({
      id: uid("lv"), employeeId: by[p.who], type: p.type, code: p.code,
      startDate: p.s, endDate: p.e, days, reason: p.reason, status: "Approved",
      appliedOn: "2026-05-10", approverId: by["Kiran"], approverNote: "Approved.",
      decidedOn: "2026-05-12", halfDay: false,
    });
  });
  return out;
}

const initialState = () => { _uid=0; const users=makeUsers(); const entries=makeEntries(users); return { users, entries, leaves: makeLeaves(users), holidays: [...REAL_HOLIDAYS] }; };
function reducer(state, a) {
  switch(a.type){
    case "ADD_ENTRY": return {...state, entries:[{...a.entry,id:uid("t")},...state.entries]};
    case "UPDATE_ENTRY": return {...state, entries:state.entries.map((e)=>e.id===a.id?{...e,...a.patch}:e)};
    case "DELETE_ENTRY": return {...state, entries:state.entries.filter((e)=>e.id!==a.id)};
    case "ADD_USER": return {...state, users:[...state.users,{...a.user,id:uid("u")}]};
    case "UPDATE_USER": return {...state, users:state.users.map((u)=>u.id===a.id?{...u,...a.patch}:u)};
    case "ADD_LEAVE": return {...state, leaves:[{...a.leave,id:uid("lv")},...state.leaves]};
    case "UPDATE_LEAVE": return {...state, leaves:state.leaves.map((l)=>l.id===a.id?{...l,...a.patch}:l)};
    case "DELETE_LEAVE": return {...state, leaves:state.leaves.filter((l)=>l.id!==a.id)};
    case "ADD_HOLIDAY": return {...state, holidays:[...state.holidays,a.holiday]};
    case "DELETE_HOLIDAY": return {...state, holidays:state.holidays.filter((h)=>h.date!==a.date)};
    case "RESET": return initialState();
    default: return state;
  }
}

/* ---------- LEAVE HELPERS ---------- */
const HOLIDAY_SET_INITIAL = new Set(REAL_HOLIDAYS.map((h)=>h.date));
function isWeekend(iso) { const d = new Date(iso+"T00:00:00").getDay(); return d===0 || d===6; }
function isHolidayDate(iso, holidaySet) { return (holidaySet||HOLIDAY_SET_INITIAL).has(iso); }
function eachDate(start, end) {
  const out=[], a=new Date(start+"T00:00:00"), b=new Date(end+"T00:00:00");
  for (let d=new Date(a); d<=b; d.setDate(d.getDate()+1)) out.push(d.toISOString().slice(0,10));
  return out;
}
function workingDays(start, end, holidaySet) {
  if (!start || !end || end<start) return 0;
  return eachDate(start,end).filter((d)=>!isWeekend(d) && !isHolidayDate(d, holidaySet)).length;
}
function leaveSpansDate(leave, iso) { return leave.startDate <= iso && iso <= leave.endDate; }
function computeBalance(user, leaves) {
  const taken = {};
  LEAVE_TYPES.forEach((t)=>{ taken[t.name]={ taken:0, pending:0, annual:t.annual }; });
  leaves.filter((l)=>l.employeeId===user.id).forEach((l)=>{
    if (l.status==="Approved") taken[l.type].taken += l.days;
    else if (l.status==="Pending") taken[l.type].pending += l.days;
  });
  return taken;
}

/* ---------- HELPERS ---------- */
const fmtDate = (iso)=> !iso ? "—" : new Date(iso+"T00:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"short"});
const todayISO = ()=> "2026-05-20"; // pinned "today" within the real DSR date range (Apr 13 – May 30)
const sum = (a)=>a.reduce((x,y)=>x+(y||0),0);
const round1 = (n)=>Math.round(n*10)/10;
const isOverdue = (e)=> e.status!=="Completed" && e.status!=="Recurring" && e.estEndDate && e.estEndDate < todayISO();
const initials = (n)=> n.split(" ").map((x)=>x[0]).slice(0,2).join("").toUpperCase();
const STATUS_COLOR={"Completed":"var(--ok)","In Progress":"var(--info)","On Hold":"var(--warn)","Not Started":"var(--bad)","Recurring":"var(--muted)"};
const PRIORITY_COLOR={High:"var(--bad)",Medium:"var(--warn)",Low:"var(--muted)"};
const DOMAIN_COLOR={Planning:"#c8a13c",Design:"#d6795a",Development:"#4ea1a8",QA:"#9b7bd4",Delivery:"#6aa8e0",TechOps:"#5fb37a",Sales:"#d4a04e",Others:"#9a917d","—":"#6b675d",Inherits:"#6b675d"};
const VANA_COLOR={ VA:"#5fb37a", "NVA-Coord":"#d4a04e", "NVA-Admin":"#c97b5a", "—":"#6b675d" };
/* ============================================================================
   PART 2 — DESIGN SYSTEM + PRIMITIVES + CHARTS
   ============================================================================ */

const StyleBlock = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Space+Grotesk:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
    .dsr {
      --bg:#14130f; --bg2:#1b1a15; --panel:#201e18; --panel2:#262319; --line:#332f25;
      --ink:#ece6d8; --ink2:#b8b09c; --muted:#7c7565; --faint:#544e42;
      --amber:#e0a83c; --amber2:#f0c674; --teal:#4ea1a8;
      --ok:#5fb37a; --info:#6aa8e0; --warn:#e0a83c; --bad:#d4684e;
      --display:'Fraunces',Georgia,serif; --sans:'Space Grotesk',sans-serif; --mono:'Space Mono',monospace;
      font-family:var(--sans); color:var(--ink); background:var(--bg);
      -webkit-font-smoothing:antialiased; line-height:1.45;
    }
    .dsr * { box-sizing:border-box; }
    .dsr ::selection { background:var(--amber); color:#1a1812; }
    .dsr-scroll::-webkit-scrollbar{width:9px;height:9px}
    .dsr-scroll::-webkit-scrollbar-thumb{background:var(--line);border-radius:6px}
    .dsr-scroll::-webkit-scrollbar-track{background:transparent}
    .serif{font-family:var(--display)}
    .mono{font-family:var(--mono)}
    .upper{text-transform:uppercase;letter-spacing:.14em}
    @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
    @keyframes growW{from{width:0}}
    @keyframes dashIn{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:var(--off)}}
    @keyframes barRise{from{transform:scaleY(0)}to{transform:scaleY(1)}}
    .stagger>*{animation:fadeUp .5s cubic-bezier(.2,.7,.3,1) backwards}
    .stagger>*:nth-child(1){animation-delay:.02s}.stagger>*:nth-child(2){animation-delay:.06s}
    .stagger>*:nth-child(3){animation-delay:.10s}.stagger>*:nth-child(4){animation-delay:.14s}
    .stagger>*:nth-child(5){animation-delay:.18s}.stagger>*:nth-child(6){animation-delay:.22s}
    .dsr input,.dsr select,.dsr textarea{font-family:var(--sans);font-size:13px;color:var(--ink);
      background:var(--bg2);border:1px solid var(--line);border-radius:9px;padding:9px 11px;width:100%;outline:none;transition:border-color .15s,box-shadow .15s}
    .dsr input:focus,.dsr select:focus,.dsr textarea:focus{border-color:var(--amber);box-shadow:0 0 0 3px rgba(224,168,60,.13)}
    .dsr select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%237c7565' stroke-width='2.5'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 11px center;padding-right:30px}
    .dsr label{font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);font-weight:600;display:block;margin-bottom:5px}
    .navbtn{display:flex;align-items:center;gap:11px;width:100%;padding:10px 13px;border-radius:10px;border:1px solid transparent;
      background:transparent;color:var(--ink2);font-family:var(--sans);font-size:13.5px;font-weight:500;cursor:pointer;transition:all .15s;text-align:left}
    .navbtn:hover{background:var(--panel);color:var(--ink)}
    .navbtn.on{background:linear-gradient(100deg,var(--panel2),var(--panel));color:var(--ink);border-color:var(--line)}
    .navbtn.on .navdot{opacity:1}
    .navdot{width:5px;height:5px;border-radius:50%;background:var(--amber);opacity:0;margin-left:auto;box-shadow:0 0 8px var(--amber)}
    .btn{display:inline-flex;align-items:center;gap:7px;border-radius:9px;border:1px solid var(--line);background:var(--panel);
      color:var(--ink);font-family:var(--sans);font-size:12.5px;font-weight:600;padding:8px 13px;cursor:pointer;transition:all .15s}
    .btn:hover{border-color:var(--muted);background:var(--panel2)}
    .btn.primary{background:linear-gradient(100deg,var(--amber),#cf9a32);color:#1a1812;border-color:transparent}
    .btn.primary:hover{filter:brightness(1.08)}
    .btn.ghost{background:transparent}
    .btn.sm{padding:6px 10px;font-size:11.5px}
    .chip{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:999px;font-size:10.5px;font-weight:600;
      letter-spacing:.03em;border:1px solid var(--line);background:var(--bg2);white-space:nowrap}
    .card{background:var(--panel);border:1px solid var(--line);border-radius:16px;position:relative;overflow:hidden}
    .card-grain:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.4;
      background-image:radial-gradient(rgba(255,255,255,.018) 1px,transparent 1px);background-size:3px 3px}
    .kvi{font-family:var(--display);font-weight:600;letter-spacing:-.02em}
    .ttl-line{display:flex;align-items:center;gap:10px}
    .ttl-line:before{content:"";width:18px;height:2px;background:var(--amber);border-radius:2px;display:inline-block}
    .tbl-row:hover{background:var(--panel2)}
    .grid-bg{background:
      linear-gradient(var(--line) 1px,transparent 1px),
      linear-gradient(90deg,var(--line) 1px,transparent 1px);
      background-size:44px 44px;background-position:-1px -1px;opacity:.25}
    .glow-amber{box-shadow:0 0 0 1px var(--line),0 8px 30px -12px rgba(224,168,60,.25)}
    .dsr-sidebar{ width:248px; }
    .dsr-hamburger{ display:none; }
    .dsr-overlay{ display:none; }
    @media (max-width:860px){
      .hide-sm{display:none!important}
      .dsr-sidebar{ position:fixed!important; top:0; left:0; bottom:0; height:100vh!important;
        z-index:80; transform:translateX(-105%); transition:transform .28s cubic-bezier(.3,.7,.3,1);
        box-shadow:0 0 60px -10px rgba(0,0,0,.7); }
      .dsr-sidebar.open{ transform:translateX(0)!important; }
      .dsr-hamburger{ display:inline-flex!important; }
      .dsr-overlay.show{ display:block; position:fixed; inset:0; z-index:70; background:rgba(8,7,5,.55); backdrop-filter:blur(2px); }
      .dsr-main-pad{ padding:18px 15px 60px!important; }
      .dsr-topbar{ padding:11px 15px!important; }
    }
    @media (max-width:520px){
      .dsr-pagehead h1{ font-size:23px!important; }
      .dsr-billing{ display:none; }
    }
  `}</style>
);

/* ---------- PRIMITIVES ---------- */
const Chip = ({ children, color, style }) => (
  <span className="chip" style={{ color: color || "var(--ink2)", borderColor: color ? `${color}55` : "var(--line)", background: color ? `${color}1a` : "var(--bg2)", ...style }}>{children}</span>
);
const Dot = ({ c }) => <span style={{ width:7,height:7,borderRadius:"50%",background:c,display:"inline-block",flexShrink:0 }} />;
const StatusChip = ({ s }) => <Chip color={STATUS_COLOR[s]}><Dot c={STATUS_COLOR[s]} />{s}</Chip>;
const PriorityChip = ({ p }) => <Chip color={PRIORITY_COLOR[p]}>{p}</Chip>;
const VanaChip = ({ v }) => <Chip color={VANA_COLOR[v]||"var(--muted)"}>{v}</Chip>;
const DomainChip = ({ d }) => <Chip color={DOMAIN_COLOR[d]||"var(--muted)"}><Dot c={DOMAIN_COLOR[d]||"var(--muted)"} />{d}</Chip>;
const Avatar = ({ name, size=30, color="var(--amber)" }) => (
  <div style={{ width:size,height:size,borderRadius:"50%",flexShrink:0,display:"grid",placeItems:"center",
    fontSize:size*0.36,fontWeight:700,fontFamily:"var(--sans)",color:"#1a1812",
    background:`linear-gradient(135deg,${color},${color}aa)` }}>{initials(name)}</div>
);

/* ---------- CHARTS (custom SVG, no lib dependency for full control) ---------- */

// Donut with center label + legend
function Donut({ data, size=150, thickness=20, centerTop, centerSub }) {
  const total = sum(data.map((d)=>d.value)) || 1;
  const r = (size-thickness)/2, C = 2*Math.PI*r, cx=size/2, cy=size/2;
  let acc = 0;
  return (
    <div style={{ display:"flex",alignItems:"center",gap:18,flexWrap:"wrap" }}>
      <svg width={size} height={size} style={{ transform:"rotate(-90deg)",flexShrink:0 }}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--bg2)" strokeWidth={thickness}/>
        {data.map((d,i)=>{
          const frac=d.value/total, len=C*frac, off=C*acc; acc+=frac;
          return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.color} strokeWidth={thickness}
            strokeDasharray={`${len} ${C-len}`} strokeDashoffset={-off} strokeLinecap="butt"
            style={{ "--len":C,"--off":-off, animation:"dashIn .9s cubic-bezier(.3,.7,.3,1) backwards", animationDelay:`${i*0.08}s` }}/>;
        })}
      </svg>
      <div style={{ marginLeft:-size*0.83,textAlign:"center",zIndex:1,pointerEvents:"none",minWidth:size*0.6 }}>
        <div className="kvi" style={{ fontSize:26,lineHeight:1 }}>{centerTop}</div>
        {centerSub && <div className="upper" style={{ fontSize:9,color:"var(--muted)",marginTop:3 }}>{centerSub}</div>}
      </div>
      <div style={{ marginLeft:size*0.2, display:"flex",flexDirection:"column",gap:7,flex:1,minWidth:120 }}>
        {data.map((d,i)=>(
          <div key={i} style={{ display:"flex",alignItems:"center",gap:8,fontSize:12 }}>
            <Dot c={d.color}/><span style={{ color:"var(--ink2)",flex:1 }}>{d.label}</span>
            <span className="mono" style={{ color:"var(--ink)",fontSize:11.5 }}>{round1(d.value)}h</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Horizontal bars (ranked)
function HBars({ data, max, unit="h", barColor }) {
  const m = max || Math.max(...data.map((d)=>d.value), 1);
  return (
    <div style={{ display:"flex",flexDirection:"column",gap:11 }}>
      {data.map((d,i)=>(
        <div key={i}>
          <div style={{ display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4 }}>
            <span style={{ color:"var(--ink2)",display:"flex",alignItems:"center",gap:7 }}>
              {d.color && <Dot c={d.color}/>}{d.label}</span>
            <span className="mono" style={{ color:"var(--ink)",fontSize:11 }}>{round1(d.value)}{unit}</span>
          </div>
          <div style={{ height:8,background:"var(--bg2)",borderRadius:6,overflow:"hidden" }}>
            <div style={{ height:"100%",width:`${(d.value/m)*100}%`,borderRadius:6,
              background:d.color||barColor||"linear-gradient(90deg,var(--amber),var(--amber2))",
              animation:"growW .8s cubic-bezier(.3,.7,.3,1) backwards", animationDelay:`${i*0.05}s` }}/>
          </div>
        </div>
      ))}
    </div>
  );
}

// VA / NVA split bar — the signature metric
function BalanceBar({ va, nvaCoord, nvaAdmin }) {
  const total = va+nvaCoord+nvaAdmin || 1;
  const seg = [
    { v:va, c:VANA_COLOR.VA, l:"Value-Added" },
    { v:nvaCoord, c:VANA_COLOR["NVA-Coord"], l:"NVA · Coordination" },
    { v:nvaAdmin, c:VANA_COLOR["NVA-Admin"], l:"NVA · Admin" },
  ];
  const vaPct = Math.round((va/total)*100);
  return (
    <div>
      <div style={{ display:"flex",alignItems:"baseline",justifyContent:"space-between",marginBottom:9 }}>
        <div><span className="kvi" style={{ fontSize:30,color:VANA_COLOR.VA }}>{vaPct}%</span>
          <span className="upper" style={{ fontSize:9.5,color:"var(--muted)",marginLeft:8 }}>value-added</span></div>
        <span className="mono" style={{ fontSize:11,color:"var(--muted)" }}>{round1(total)}h total</span>
      </div>
      <div style={{ display:"flex",height:16,borderRadius:9,overflow:"hidden",background:"var(--bg2)",gap:2 }}>
        {seg.map((s,i)=> s.v>0 && (
          <div key={i} title={`${s.l}: ${round1(s.v)}h`} style={{ width:`${(s.v/total)*100}%`,background:s.c,
            animation:"growW .9s cubic-bezier(.3,.7,.3,1) backwards", animationDelay:`${i*0.1}s`,
            borderRadius: i===0?"9px 0 0 9px":undefined }}/>
        ))}
      </div>
      <div style={{ display:"flex",gap:14,marginTop:10,flexWrap:"wrap" }}>
        {seg.map((s,i)=>(
          <div key={i} style={{ display:"flex",alignItems:"center",gap:6,fontSize:11,color:"var(--ink2)" }}>
            <Dot c={s.c}/>{s.l} <span className="mono" style={{ color:"var(--muted)",fontSize:10 }}>{round1(s.v)}h</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Sparkline (per-day hours)
function Sparkline({ points, w=120, h=34, color="var(--amber)" }) {
  if (!points.length) return <div style={{ height:h }}/>;
  const max = Math.max(...points, 1);
  const step = w/Math.max(points.length-1,1);
  const pts = points.map((p,i)=>`${i*step},${h-(p/max)*(h-4)-2}`).join(" ");
  const area = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg width={w} height={h} style={{ display:"block" }}>
      <defs><linearGradient id="spk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity=".28"/><stop offset="100%" stopColor={color} stopOpacity="0"/>
      </linearGradient></defs>
      <polygon points={area} fill="url(#spk)"/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/>
      {points.map((p,i)=> i===points.length-1 && <circle key={i} cx={i*step} cy={h-(p/max)*(h-4)-2} r="2.5" fill={color}/>)}
    </svg>
  );
}

// Radial gauge (est vs actual hours)
function GaugeChart({ value, max, label, sub }) {
  const pct = Math.min(value/(max||1),1.3);
  const r=46, C=Math.PI*r, cx=60, cy=58;
  const len = C*Math.min(pct,1);
  const over = pct>1;
  const col = over ? "var(--bad)" : pct>0.9 ? "var(--warn)" : "var(--ok)";
  return (
    <div style={{ textAlign:"center" }}>
      <svg width="120" height="72" viewBox="0 0 120 72">
        <path d={`M${cx-r} ${cy} A${r} ${r} 0 0 1 ${cx+r} ${cy}`} fill="none" stroke="var(--bg2)" strokeWidth="9" strokeLinecap="round"/>
        <path d={`M${cx-r} ${cy} A${r} ${r} 0 0 1 ${cx+r} ${cy}`} fill="none" stroke={col} strokeWidth="9" strokeLinecap="round"
          strokeDasharray={`${len} ${C}`} style={{ "--len":C,"--off":0, animation:"dashIn 1s ease backwards" }}/>
      </svg>
      <div style={{ marginTop:-18 }}>
        <div className="kvi" style={{ fontSize:22 }}>{Math.round(pct*100)}%</div>
        <div className="upper" style={{ fontSize:8.5,color:"var(--muted)",marginTop:2 }}>{label}</div>
      </div>
      {sub && <div style={{ fontSize:10.5,color:"var(--muted)",marginTop:4 }} className="mono">{sub}</div>}
    </div>
  );
}

// Radar / Spider chart — multi-axis performance comparison
function RadarChart({ axes, subjects, size=320, levels=5, showLegend=true }) {
  const cx = size/2, cy = size/2 + 4;
  const radius = size * 0.34;
  const n = axes.length;
  const axisPt = (i, frac) => {
    const a = (Math.PI*2*i)/n - Math.PI/2;
    return [cx + Math.cos(a)*radius*frac, cy + Math.sin(a)*radius*frac];
  };
  const grids = [];
  for (let l=1; l<=levels; l++) {
    const f = l/levels;
    grids.push(axes.map((_,i)=>axisPt(i,f).join(",")).join(" "));
  }
  return (
    <div>
      <svg width="100%" viewBox={`0 0 ${size} ${size+10}`} style={{ display:"block",maxWidth:size+40 }}>
        {grids.map((p,i)=><polygon key={i} points={p} fill="none" stroke="var(--line)" strokeWidth={i===levels-1?1.2:0.7} strokeDasharray={i===levels-1?"":"2,3"}/>)}
        {axes.map((_,i)=>{ const [x,y]=axisPt(i,1); return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--line)" strokeWidth="0.7"/>; })}
        {[20,40,60,80].map((v,i)=>{ const [x,y]=axisPt(0,(i+1)/5); return <text key={v} x={x+4} y={y} fontSize="8" fill="var(--faint)" className="mono">{v}</text>; })}
        {subjects.map((s,si)=>{
          const pts = s.values.map((v,i)=>axisPt(i, Math.max(0,Math.min(v/100,1))).join(",")).join(" ");
          return (<g key={si} style={{ animation:`fadeUp .6s ease backwards`,animationDelay:`${si*0.1}s` }}>
            <polygon points={pts} fill={s.color} fillOpacity="0.18" stroke={s.color} strokeWidth="2" strokeLinejoin="round"/>
            {s.values.map((v,i)=>{ const [x,y]=axisPt(i,Math.max(0,Math.min(v/100,1))); return <circle key={i} cx={x} cy={y} r="3" fill={s.color} stroke="var(--bg)" strokeWidth="1.2"/>; })}
          </g>);
        })}
        {axes.map((ax,i)=>{
          const [x,y]=axisPt(i,1.16);
          return <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fontSize="10.5" fill="var(--ink2)" fontWeight="600">{ax}</text>;
        })}
      </svg>
      {showLegend && (
        <div style={{ display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center",marginTop:6 }}>
          {subjects.map((s,i)=>(
            <div key={i} style={{ display:"flex",alignItems:"center",gap:6,fontSize:11 }}>
              <span style={{ width:11,height:11,borderRadius:3,background:s.color,opacity:0.85 }}/>
              <span style={{ color:"var(--ink2)" }}>{s.label}</span>
              {s.note && <span className="mono" style={{ color:"var(--muted)",fontSize:10 }}>{s.note}</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Heatmap — table-style intensity grid (rows × cols)
function Heatmap({ rows, cols, getVal, getColor, formatVal, labelCol="" }) {
  return (
    <div className="dsr-scroll" style={{ overflowX:"auto",margin:"-4px" }}>
      <table style={{ borderCollapse:"separate",borderSpacing:3,fontSize:11 }}>
        <thead>
          <tr>
            <th style={{ padding:"4px 8px",fontWeight:600,color:"var(--muted)",textAlign:"left",fontSize:9.5,letterSpacing:".1em",textTransform:"uppercase" }}>{labelCol}</th>
            {cols.map((c)=>(
              <th key={c} style={{ padding:"4px 0",fontWeight:600,color:"var(--muted)",fontSize:9.5,minWidth:38,textAlign:"center" }}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r)=>(
            <tr key={r}>
              <td style={{ padding:"4px 10px 4px 4px",color:"var(--ink2)",whiteSpace:"nowrap",fontWeight:500 }}>{r}</td>
              {cols.map((c)=>{
                const v = getVal(r,c);
                const bg = getColor(v);
                return (<td key={c} title={`${r} · ${c}: ${formatVal?formatVal(v):v}`}
                  style={{ background:bg,height:26,minWidth:38,borderRadius:5,textAlign:"center",
                    color:v>0?"var(--ink)":"transparent",fontSize:10.5,fontWeight:600,
                    transition:"transform .15s",cursor:"default" }}>
                  {v>0 && (formatVal?formatVal(v):v)}
                </td>);
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Stacked area chart — for trend over time
function AreaChart({ series, w=400, h=120, colors=["var(--amber)","var(--teal)","var(--bad)"], labels }) {
  if (!series.length || !series[0].length) return <div style={{ height:h,color:"var(--muted)",fontSize:12,display:"grid",placeItems:"center" }}>No data</div>;
  const N = series[0].length;
  const totalsByCol = Array.from({length:N},(_,i)=>series.reduce((s,seq)=>s+(seq[i]||0),0));
  const max = Math.max(...totalsByCol, 1);
  const step = w/Math.max(N-1,1);
  // build cumulative stacked
  const cum = series.map(()=>new Array(N).fill(0));
  for (let i=0;i<N;i++) {
    let acc=0;
    for (let s=0;s<series.length;s++) { acc+=series[s][i]||0; cum[s][i]=acc; }
  }
  const toY = (v)=> h - (v/max)*(h-8) - 4;
  return (
    <div>
      <svg width="100%" viewBox={`0 0 ${w} ${h+4}`} style={{ display:"block" }}>
        {[0.25,0.5,0.75].map((g,i)=>(
          <line key={i} x1="0" y1={toY(max*g)} x2={w} y2={toY(max*g)} stroke="var(--line)" strokeWidth="0.5" strokeDasharray="2,3"/>
        ))}
        {series.map((seq, si)=>{
          const upper = cum[si];
          const lower = si===0 ? new Array(N).fill(0) : cum[si-1];
          const path = upper.map((v,i)=>`${i*step},${toY(v)}`).join(" ");
          const backPath = lower.map((v,i)=>`${i*step},${toY(v)}`).reverse().join(" ");
          return <polygon key={si} points={`${path} ${backPath}`} fill={colors[si]} fillOpacity="0.85"
            style={{ animation:`fadeUp .7s ease backwards`,animationDelay:`${si*0.1}s` }}/>;
        })}
      </svg>
      {labels && (
        <div style={{ display:"flex",gap:14,justifyContent:"center",marginTop:6,flexWrap:"wrap" }}>
          {labels.map((l,i)=>(
            <div key={i} style={{ display:"flex",alignItems:"center",gap:5,fontSize:10.5,color:"var(--ink2)" }}>
              <span style={{ width:10,height:10,borderRadius:2,background:colors[i] }}/>{l}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Histogram — distribution of values into buckets
function Histogram({ values, buckets=8, color="var(--amber)", w=300, h=110, unit="" }) {
  if (!values.length) return <div style={{ height:h,color:"var(--muted)",fontSize:12,display:"grid",placeItems:"center" }}>No data</div>;
  const min = Math.min(...values), max = Math.max(...values);
  const span = max - min || 1;
  const size = span / buckets;
  const counts = new Array(buckets).fill(0);
  values.forEach((v)=>{ const b = Math.min(buckets-1, Math.floor((v-min)/size)); counts[b]++; });
  const mxc = Math.max(...counts);
  const bw = w / buckets;
  return (
    <div>
      <svg width="100%" viewBox={`0 0 ${w} ${h+18}`} style={{ display:"block" }}>
        {counts.map((c,i)=>{
          const bh = (c/mxc)*(h-6);
          return (
            <g key={i}>
              <rect x={i*bw+1.5} y={h-bh} width={bw-3} height={bh} fill={color} fillOpacity="0.85" rx="2"
                style={{ transformOrigin:`${i*bw + bw/2}px ${h}px`,animation:`barRise .7s cubic-bezier(.3,.7,.3,1) backwards`,animationDelay:`${i*0.04}s` }}/>
              <text x={i*bw + bw/2} y={h-bh-4} textAnchor="middle" fontSize="9" fill="var(--ink2)" className="mono">{c>0?c:""}</text>
              <text x={i*bw + bw/2} y={h+12} textAnchor="middle" fontSize="9" fill="var(--muted)" className="mono">{round1(min+i*size)}{unit}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// Tiny inline progress bar — for tables
const MiniBar = ({ value, max=100, color="var(--amber)", w=72, h=6 }) => (
  <div style={{ width:w,height:h,background:"var(--bg2)",borderRadius:h/2,overflow:"hidden",display:"inline-block",verticalAlign:"middle" }}>
    <div style={{ width:`${Math.max(0,Math.min(value/max,1))*100}%`,height:"100%",background:color,borderRadius:h/2,
      animation:"growW .8s cubic-bezier(.3,.7,.3,1) backwards" }}/>
  </div>
);

// Clickable Stat card with optional onClick for drill-down
const Stat = ({ icon:Icon, label, value, sub, accent="var(--amber)", onClick, trend }) => (
  <div className="card card-grain" onClick={onClick} style={{ padding:"15px 16px",flex:1,minWidth:140,
    cursor:onClick?"pointer":"default",transition:"transform .15s, border-color .15s",position:"relative" }}
    onMouseEnter={(e)=>{ if(onClick){e.currentTarget.style.borderColor="var(--muted)"; e.currentTarget.style.transform="translateY(-2px)";} }}
    onMouseLeave={(e)=>{ if(onClick){e.currentTarget.style.borderColor="var(--line)"; e.currentTarget.style.transform="none";} }}>
    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
      <span className="upper" style={{ fontSize:9.5,color:"var(--muted)" }}>{label}</span>
      {Icon && <Icon size={15} style={{ color:accent,opacity:.85 }}/>}
    </div>
    <div className="kvi" style={{ fontSize:27,marginTop:8,lineHeight:1 }}>{value}</div>
    <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginTop:5 }}>
      {sub && <div style={{ fontSize:11,color:"var(--ink2)" }}>{sub}</div>}
      {trend!=null && <Chip color={trend>=0?"var(--ok)":"var(--bad)"} style={{ fontSize:9.5 }}>{trend>=0?"▲":"▼"} {Math.abs(trend)}%</Chip>}
    </div>
    {onClick && <ArrowRight size={12} style={{ position:"absolute",bottom:11,right:12,color:"var(--muted)",opacity:.6 }}/>}
  </div>
);

// Color scales for heatmaps
const heatScale = (v, max) => {
  if (!v || max<=0) return "var(--bg2)";
  const t = Math.min(v/max, 1);
  // amber gradient: low=var(--bg2) → high=var(--amber)
  const r = Math.round(32 + (224-32)*t);
  const g = Math.round(30 + (168-30)*t);
  const b = Math.round(24 + (60-24)*t);
  return `rgb(${r},${g},${b})`;
};
const tealHeatScale = (v, max) => {
  if (!v || max<=0) return "var(--bg2)";
  const t = Math.min(v/max, 1);
  const r = Math.round(27 + (78-27)*t);
  const g = Math.round(26 + (161-26)*t);
  const b = Math.round(21 + (168-21)*t);
  return `rgb(${r},${g},${b})`;
};

/* ============================================================================
   PART 3 — ENTRY FORM, AI CAPTURE, TASK LIST, DAILY VIEW
   ============================================================================ */

/* ---------- NL "AI" CAPTURE (heuristic, local — pre-fills for review) ---------- */
function aiParse(text) {
  const t = text.toLowerCase();
  const out = {};
  // hours
  const hm = t.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hour|hours)/);
  if (hm) out.actHours = parseFloat(hm[1]);
  else { const mm = t.match(/(\d+)\s*(m|min|mins|minutes)/); if (mm) out.actHours = Math.round((parseInt(mm[1])/60)*4)/4; }
  // status
  if (/\b(done|completed|finished|shipped)\b/.test(t)) out.status="Completed";
  else if (/\b(in progress|working|ongoing|wip)\b/.test(t)) out.status="In Progress";
  else if (/\b(blocked|waiting|on hold|stuck)\b/.test(t)) out.status="On Hold";
  else if (/\b(standup|status call|recurring)\b/.test(t)) out.status="Recurring";
  // priority
  if (/\b(urgent|high|critical|asap)\b/.test(t)) out.priority="High";
  else if (/\b(low priority|minor)\b/.test(t)) out.priority="Low";
  else if (/\bmedium\b/.test(t)) out.priority="Medium";
  // task type keywords -> type
  const map = [
    [/\b(test case|testing|qa|regression|uat)\b/,"QA & Testing"],
    [/\b(standup|stand up)\b/,"Daily Standup"],
    [/\b(status call)\b/,"Internal Meeting / Sync"],
    [/\b(meeting|sync|review|mom|kt)\b/,"Internal Meeting / Sync"],
    [/\b(wireframe|design|ui|ux|prototype|mockup)\b/,"Design & Wireframing"],
    [/\b(architect|tech design|data model|api design|system design)\b/,"Architecture & Tech Design"],
    [/\b(brd|frd|requirement|sprint planning|roadmap)\b/,"Planning & Requirements"],
    [/\b(code|coding|develop|implement|build|frontend|backend|pipeline|module)\b/,"Development"],
    [/\b(content|upload|writing|knowledge base)\b/,"Content"],
    [/\b(mapping|report|monitor|support|access|outreach|logistics)\b/,"TechOps & Support"],
    [/\b(demo|pitch|discovery call|proposal)\b/,"Sales - Calls & Demos"],
    [/\b(leave|policy|hr|payroll|governance)\b/,"HR & Governance"],
    [/\b(release|deploy|handover|version)\b/,"Delivery & Release"],
  ];
  for (const [re,tt] of map) if (re.test(t)) { out.taskType=tt; break; }
  // project keywords
  const pmap = [
    [/\b(interview agent|resume agent|academic agent|skill agent|viva agent|nxtagent)\b/,"Nxtagent Product"],
    [/\b(dean|srm|tdip|apssdc|client)\b/,"Client Bespoke Projects"],
    [/\b(hiring|core hr)\b/,"HR Product"],
    [/\b(sales portal)\b/,"Sales Portal"],
    [/\b(leave|policy|dsr|governance|finance ops|it admin)\b/,"Internal Operations"],
    [/\b(metrics|research|brd|frd|template)\b/,"Learning & R&D"],
    [/\b(aptpo|event|sponsor)\b/,"Events & Sponsorships"],
  ];
  for (const [re,p] of pmap) if (re.test(t)) { out.project=p; break; }
  // description = original text, cleaned
  out.description = text.trim();
  return out;
}

function EntryDrawer({ open, onClose, onSave, initial, access }) {
  const blank = { project:"", subProject:"", appSide:"N/A", taskType:"", workCategory:"Planned",
    description:"", priority:"High", status:"In Progress", startDate:todayISO(), estEndDate:"", actEndDate:"",
    estHours:"", actHours:"", timeWorked:"", breakdown:"", comments:"", deliverable:"" };
  const [f, setF] = useState(blank);
  const [aiText, setAiText] = useState("");
  const [aiOn, setAiOn] = useState(false);
  const factual = !initial || access.canEditFactual(initial);

  useEffect(()=>{ if (open) { setF(initial ? {...blank,...initial} : blank); setAiText(""); setAiOn(false); } },[open,initial]);
  if (!open) return null;
  const cls = deriveClassification(f.taskType, f.project);
  const set = (k,v)=> setF((p)=>({...p,[k]:v, ...(k==="project"?{subProject:""}:{})}));
  const subs = SUBPROJECTS[f.project] || [];
  const valid = f.project && f.taskType && f.description.trim() && f.status && f.startDate;

  const applyAi = ()=>{ const r=aiParse(aiText); setF((p)=>({...p,...r, estHours:p.estHours, actHours:r.actHours??p.actHours})); setAiOn(false); };

  const save = ()=>{
    const c = deriveClassification(f.taskType,f.project);
    onSave({ ...f, estHours: f.estHours===""?null:parseFloat(f.estHours), actHours: f.actHours===""?null:parseFloat(f.actHours),
      domain:c.domain, vana:c.vana });
    onClose();
  };

  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:60,background:"rgba(8,7,5,.62)",backdropFilter:"blur(3px)",
      display:"flex",justifyContent:"flex-end" }}>
      <div onClick={(e)=>e.stopPropagation()} className="dsr-scroll" style={{ width:"min(560px,100%)",height:"100%",
        background:"var(--bg2)",borderLeft:"1px solid var(--line)",overflowY:"auto",animation:"fadeUp .3s ease" }}>
        <div style={{ padding:"20px 24px",borderBottom:"1px solid var(--line)",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:"var(--bg2)",zIndex:2 }}>
          <div>
            <div className="upper" style={{ fontSize:9.5,color:"var(--amber)" }}>{initial?"Edit task":"Log task"}</div>
            <div className="serif" style={{ fontSize:21,fontWeight:600,marginTop:2 }}>{initial?"Update entry":"New DSR entry"}</div>
          </div>
          <button className="btn ghost sm" onClick={onClose}><X size={16}/></button>
        </div>

        <div style={{ padding:"20px 24px",display:"flex",flexDirection:"column",gap:16 }}>
          {!initial && (
            <div className="card" style={{ padding:14, borderColor: aiOn?"var(--amber)":"var(--line)", background: aiOn?"rgba(224,168,60,.06)":"var(--panel)" }}>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",cursor:"pointer" }} onClick={()=>setAiOn((v)=>!v)}>
                <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                  <Wand2 size={15} style={{ color:"var(--amber)" }}/>
                  <span style={{ fontWeight:600,fontSize:13 }}>Quick capture</span>
                  <Chip color="var(--teal)">AI</Chip>
                </div>
                <ChevronRight size={15} style={{ color:"var(--muted)",transform:aiOn?"rotate(90deg)":"none",transition:"transform .2s" }}/>
              </div>
              {aiOn && <div style={{ marginTop:11 }}>
                <textarea rows={2} placeholder='e.g. "spent 2.5h writing DEAN portal test cases, in progress, high priority"'
                  value={aiText} onChange={(e)=>setAiText(e.target.value)} />
                <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8 }}>
                  <span style={{ fontSize:10.5,color:"var(--muted)" }}><Info size={11} style={{ verticalAlign:"-2px" }}/> Fills the form below for you to review.</span>
                  <button className="btn primary sm" disabled={!aiText.trim()} onClick={applyAi} style={{ opacity:aiText.trim()?1:.5 }}>
                    <Sparkles size={13}/> Suggest fields</button>
                </div>
              </div>}
            </div>
          )}

          {!factual && <div className="card" style={{ padding:11,fontSize:11.5,color:"var(--warn)",background:"rgba(224,168,60,.07)",borderColor:"#5a4a26",display:"flex",gap:8,alignItems:"center" }}>
            <Info size={14}/> As a PM you can update Status, Priority & comments here — factual fields are owned by the employee.</div>}

          <Row><Field label="Project"><select value={f.project} disabled={!factual} onChange={(e)=>set("project",e.target.value)}>
            <option value="">Select…</option>{PROJECTS.map((p)=><option key={p}>{p}</option>)}</select></Field>
            <Field label="Sub-project"><input list="subs" value={f.subProject} disabled={!factual} onChange={(e)=>set("subProject",e.target.value)} placeholder={subs.length?"Select or type":"Type…"}/>
              <datalist id="subs">{subs.map((s)=><option key={s} value={s}/>)}</datalist></Field></Row>

          <Row><Field label="Task type"><select value={f.taskType} disabled={!factual} onChange={(e)=>set("taskType",e.target.value)}>
            <option value="">Select…</option>{TASK_TYPES.map((t)=><option key={t}>{t}</option>)}</select></Field>
            <Field label="App side"><select value={f.appSide} disabled={!factual} onChange={(e)=>set("appSide",e.target.value)}>
              {APP_SIDES.map((a)=><option key={a}>{a}</option>)}</select></Field></Row>

          {f.taskType && <div style={{ display:"flex",gap:8,alignItems:"center",margin:"-4px 0 0" }}>
            <span className="upper" style={{ fontSize:9,color:"var(--muted)" }}>Auto-classified</span>
            <DomainChip d={cls.domain}/><VanaChip v={cls.vana}/>
          </div>}

          <Field label="Task description"><textarea rows={2} value={f.description} onChange={(e)=>set("description",e.target.value)} placeholder="What was done…"/></Field>

          <Row><Field label="Work category"><select value={f.workCategory} disabled={!factual} onChange={(e)=>set("workCategory",e.target.value)}>
            {WORK_CATEGORIES.map((w)=><option key={w}>{w}</option>)}</select></Field>
            <Field label="Priority"><select value={f.priority} onChange={(e)=>set("priority",e.target.value)}>
              {PRIORITIES.map((p)=><option key={p}>{p}</option>)}</select></Field>
            <Field label="Status"><select value={f.status} onChange={(e)=>set("status",e.target.value)}>
              {STATUSES.map((s)=><option key={s}>{s}</option>)}</select></Field></Row>

          <Row><Field label="Start date"><input type="date" value={f.startDate} disabled={!factual} onChange={(e)=>set("startDate",e.target.value)}/></Field>
            <Field label="Est. end"><input type="date" value={f.estEndDate} disabled={!factual} onChange={(e)=>set("estEndDate",e.target.value)}/></Field>
            <Field label="Actual end"><input type="date" value={f.actEndDate} disabled={!factual} onChange={(e)=>set("actEndDate",e.target.value)}/></Field></Row>

          <Row><Field label="Est. hours"><input type="number" step="0.25" min="0" value={f.estHours} disabled={!factual} onChange={(e)=>set("estHours",e.target.value)}/></Field>
            <Field label="Actual hours"><input type="number" step="0.25" min="0" value={f.actHours} disabled={!factual} onChange={(e)=>set("actHours",e.target.value)}/></Field></Row>
          {factual && <div style={{ display:"flex",gap:5,flexWrap:"wrap",marginTop:-8 }}>
            {HOURS_HELP.map(([l,v])=><button key={l} className="btn ghost sm" style={{ padding:"3px 8px",fontSize:10.5 }}
              onClick={()=>set("actHours",String(v))}>{l}</button>)}</div>}

          <Field label="Time worked (start–end)"><input value={f.timeWorked} disabled={!factual} onChange={(e)=>set("timeWorked",e.target.value)} placeholder="e.g. 12:30–2:00pm"/></Field>
          <Field label="Task time breakdown (per day)"><input value={f.breakdown} disabled={!factual} onChange={(e)=>set("breakdown",e.target.value)} placeholder="e.g. 20/04-3  22/04-3"/></Field>
          <Field label="Comments"><textarea rows={2} value={f.comments} onChange={(e)=>set("comments",e.target.value)}/></Field>
          <Field label="Deliverable (link)"><input value={f.deliverable} disabled={!factual} onChange={(e)=>set("deliverable",e.target.value)} placeholder="https://…"/></Field>
        </div>

        <div style={{ padding:"16px 24px",borderTop:"1px solid var(--line)",display:"flex",gap:10,justifyContent:"flex-end",position:"sticky",bottom:0,background:"var(--bg2)" }}>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={!valid} onClick={save} style={{ opacity:valid?1:.5 }}>
            <Check size={15}/> {initial?"Save changes":"Log entry"}</button>
        </div>
      </div>
    </div>
  );
}
const Field = ({ label, children }) => <div style={{ flex:1,minWidth:0 }}><label>{label}</label>{children}</div>;
const Row = ({ children }) => <div style={{ display:"flex",gap:12,flexWrap:"wrap" }}>{children}</div>;

/* ---------- TASK ROW + LIST ---------- */
function TaskCard({ e, owner, access, onEdit, onPatch, onDelete, showOwner }) {
  const [open, setOpen] = useState(false);
  const overdue = isOverdue(e);
  return (
    <div className="card" style={{ borderColor: e.flagged?"#6a4a2a": overdue?"#5a3530":"var(--line)" }}>
      <div className="tbl-row" style={{ padding:"13px 15px",cursor:"pointer",transition:"background .15s" }} onClick={()=>setOpen((v)=>!v)}>
        <div style={{ display:"flex",alignItems:"flex-start",gap:12 }}>
          <div style={{ flex:1,minWidth:0 }}>
            <div style={{ display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:6 }}>
              {showOwner && owner && <Chip><Avatar name={owner.name} size={15}/>{owner.name}</Chip>}
              <Chip color="var(--ink2)" style={{ fontWeight:700 }}>{e.project}</Chip>
              {e.subProject && <Chip>{e.subProject}</Chip>}
              {e.flagged && <Chip color="var(--warn)"><Flag size={10}/>Flagged</Chip>}
              {overdue && <Chip color="var(--bad)"><AlertTriangle size={10}/>Overdue</Chip>}
            </div>
            <div style={{ fontSize:13.5,color:"var(--ink)",fontWeight:500,lineHeight:1.4 }}>{e.description||<span style={{color:"var(--muted)"}}>—</span>}</div>
            <div style={{ display:"flex",alignItems:"center",gap:7,flexWrap:"wrap",marginTop:8 }}>
              <DomainChip d={e.domain}/><VanaChip v={e.vana}/><StatusChip s={e.status}/><PriorityChip p={e.priority}/>
            </div>
          </div>
          <div style={{ textAlign:"right",flexShrink:0 }}>
            <div className="kvi" style={{ fontSize:18 }}>{e.actHours!=null?`${round1(e.actHours)}h`:"—"}</div>
            <div className="mono" style={{ fontSize:10,color:"var(--muted)",marginTop:2 }}>{fmtDate(e.startDate)}{e.actEndDate?`→${fmtDate(e.actEndDate)}`:""}</div>
            <ChevronRight size={15} style={{ color:"var(--muted)",transform:open?"rotate(90deg)":"none",transition:".2s",marginTop:4 }}/>
          </div>
        </div>
      </div>
      {open && (
        <div style={{ padding:"0 15px 14px",borderTop:"1px solid var(--line)",animation:"fadeUp .25s ease" }}>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:12,padding:"13px 0",fontSize:12 }}>
            <Meta k="Task type" v={e.taskType}/><Meta k="App side" v={e.appSide}/><Meta k="Work category" v={e.workCategory}/>
            <Meta k="Est. hours" v={e.estHours!=null?`${round1(e.estHours)}h`:"—"}/><Meta k="Est. end" v={fmtDate(e.estEndDate)}/>
            <Meta k="Time worked" v={e.timeWorked||"—"}/>
          </div>
          {e.breakdown && <Meta k="Breakdown" v={<span className="mono" style={{ fontSize:11 }}>{e.breakdown}</span>}/>}
          {e.comments && <div style={{ marginTop:8 }}><Meta k="Comments" v={e.comments}/></div>}
          {e.deliverable && <div style={{ marginTop:8 }}><label>Deliverable</label>
            {(e.deliverable.startsWith("http://") || e.deliverable.startsWith("https://"))
              ? <a href={e.deliverable} target="_blank" rel="noreferrer" style={{ color:"var(--teal)",fontSize:12,display:"inline-flex",alignItems:"center",gap:5 }}>Open link <ExternalLink size={12}/></a>
              : <span style={{ fontSize:12 }}>{e.deliverable}</span>}</div>}
          <div style={{ display:"flex",gap:8,marginTop:14,flexWrap:"wrap" }}>
            {access.canEditStatusPriority(e) && <button className="btn sm" onClick={()=>onEdit(e)}><Settings2 size={13}/>Edit</button>}
            {access.isPM && access.inScope(e) && e.ownerId!==access.currentUser.id && <>
              <button className="btn sm" onClick={()=>onPatch(e.id,{flagged:!e.flagged})}><Flag size={13}/>{e.flagged?"Unflag":"Flag"}</button>
              <button className="btn sm" onClick={()=>onPatch(e.id,{approved:!e.approved})} style={{ color:e.approved?"var(--ok)":undefined }}><Check size={13}/>{e.approved?"Approved":"Approve"}</button>
            </>}
            {access.isAdmin && e.ownerId!==access.currentUser.id && <button className="btn sm" onClick={()=>onPatch(e.id,{flagged:!e.flagged})}><Flag size={13}/>{e.flagged?"Unflag":"Flag"}</button>}
            {access.canDelete(e) && <button className="btn sm" style={{ color:"var(--bad)",marginLeft:"auto" }} onClick={()=>onDelete(e.id)}><Trash2 size={13}/>Delete</button>}
          </div>
        </div>
      )}
    </div>
  );
}
const Meta = ({ k, v }) => <div><label>{k}</label><div style={{ color:"var(--ink)" }}>{v||"—"}</div></div>;
/* ============================================================================
   PART 4 — PAGE VIEWS + APP SHELL
   ============================================================================ */

const PageHead = ({ kicker, title, children }) => (
  <div className="dsr-pagehead" style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:14,marginBottom:20 }}>
    <div>
      <div className="ttl-line"><span className="upper" style={{ fontSize:10,color:"var(--amber)" }}>{kicker}</span></div>
      <h1 className="serif" style={{ fontSize:30,fontWeight:600,margin:"7px 0 0",letterSpacing:"-.02em" }}>{title}</h1>
    </div>
    <div style={{ display:"flex",gap:9,flexWrap:"wrap" }}>{children}</div>
  </div>
);

function FilterBar({ q, setQ, filters, setFilters, fields }) {
  return (
    <div style={{ display:"flex",gap:9,flexWrap:"wrap",marginBottom:16,alignItems:"center" }}>
      <div style={{ position:"relative",flex:1,minWidth:180 }}>
        <Search size={14} style={{ position:"absolute",left:11,top:11,color:"var(--muted)" }}/>
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search descriptions, projects…" style={{ paddingLeft:32 }}/>
      </div>
      {fields.map((fl)=>(
        <select key={fl.key} value={filters[fl.key]||""} onChange={(e)=>setFilters((p)=>({...p,[fl.key]:e.target.value}))} style={{ width:"auto",minWidth:120 }}>
          <option value="">{fl.label}</option>{fl.opts.map((o)=><option key={o}>{o}</option>)}
        </select>
      ))}
    </div>
  );
}

function TaskListView({ access, dispatch, onEdit, onAdd, scopeAll }) {
  const [q, setQ] = useState(""); const [filters, setFilters] = useState({});
  const base = scopeAll ? access.visibleEntries() : access.ownEntries();
  const rows = useMemo(()=> base.filter((e)=>{
    if (q && !(`${e.description} ${e.project} ${e.subProject}`.toLowerCase().includes(q.toLowerCase()))) return false;
    for (const [k,v] of Object.entries(filters)) { if (!v) continue;
      if (k==="vana" && vanaGroup(e.vana)!==v) return false;
      if (k!=="vana" && e[k]!==v) return false; }
    return true;
  }),[base,q,filters]);
  const totalH = sum(rows.map((e)=>e.actHours));

  const exportCSV = ()=>{
    const cols=["project","subProject","appSide","taskType","domain","vana","workCategory","description","priority","status","startDate","estEndDate","actEndDate","estHours","actHours","timeWorked","breakdown","comments","deliverable"];
    const Q=String.fromCharCode(34);
    const esc=(val)=> Q + String(val==null?"":val).split(Q).join(Q+Q) + Q;
    const head=cols.join(",");
    const body=rows.map((e)=>cols.map((c)=>esc(e[c])).join(",")).join("\n");
    const blob=new Blob([head+"\n"+body],{type:"text/csv"}); const u=URL.createObjectURL(blob);
    const a=document.createElement("a"); a.href=u; a.download="dsr_export.csv"; a.click(); URL.revokeObjectURL(u);
  };

  return (
    <div className="stagger">
      <PageHead kicker={scopeAll?"Team task ledger":"My task ledger"} title={scopeAll?"All tasks in scope":"My DSR entries"}>
        <button className="btn" onClick={exportCSV}><Download size={14}/>Export CSV</button>
        <button className="btn primary" onClick={onAdd}><Plus size={15}/>Log task</button>
      </PageHead>
      <FilterBar q={q} setQ={setQ} filters={filters} setFilters={setFilters} fields={[
        { key:"project", label:"Project", opts:PROJECTS },
        { key:"status", label:"Status", opts:STATUSES },
        { key:"vana", label:"VA / NVA", opts:["VA","NVA"] },
        { key:"priority", label:"Priority", opts:PRIORITIES },
      ]}/>
      <div style={{ display:"flex",gap:12,marginBottom:14,fontSize:12,color:"var(--muted)" }}>
        <span><b style={{ color:"var(--ink)" }}>{rows.length}</b> entries</span>
        <span><b style={{ color:"var(--ink)" }}>{round1(totalH)}h</b> logged</span>
      </div>
      <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
        {rows.length===0 && <Empty label="No tasks match your filters."/>}
        {rows.map((e)=>(
          <TaskCard key={e.id} e={e} owner={access.usersById[e.ownerId]} access={access} showOwner={scopeAll}
            onEdit={onEdit} onPatch={(id,patch)=>dispatch({type:"UPDATE_ENTRY",id,patch})}
            onDelete={(id)=>dispatch({type:"DELETE_ENTRY",id})}/>
        ))}
      </div>
    </div>
  );
}

const Empty = ({ label }) => (
  <div className="card" style={{ padding:"40px 20px",textAlign:"center",color:"var(--muted)" }}>
    <CircleDot size={22} style={{ opacity:.5,marginBottom:8 }}/><div style={{ fontSize:13 }}>{label}</div></div>
);

function DailyView({ access, onAdd, dispatch, onEdit }) {
  const [date, setDate] = useState(todayISO());
  const own = access.ownEntries();
  const rows = own.filter((e)=> e.startDate===date || e.actEndDate===date);
  const recurring = own.filter((e)=> e.status==="Recurring");
  const dayH = sum(rows.map((e)=>e.actHours));
  const dupRecurring = (e)=> dispatch({type:"ADD_ENTRY",entry:{...e,id:undefined,startDate:date,actEndDate:date}});
  return (
    <div className="stagger">
      <PageHead kicker="Daily log" title="Day at a glance">
        <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} style={{ width:"auto" }}/>
        <button className="btn primary" onClick={onAdd}><Plus size={15}/>Log task</button>
      </PageHead>
      <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:18 }}>
        <Stat icon={Clock} label="Hours this day" value={`${round1(dayH)}h`} sub={`${rows.length} task${rows.length!==1?"s":""}`}/>
        <Stat icon={Activity} label="Recurring quick-add" value={recurring.length} sub="standups, status calls" accent="var(--teal)"/>
      </div>
      {recurring.length>0 && (
        <div className="card" style={{ padding:14,marginBottom:18 }}>
          <div className="upper" style={{ fontSize:9.5,color:"var(--muted)",marginBottom:10 }}>One-tap recurring entries for {fmtDate(date)}</div>
          <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
            {[...new Map(recurring.map((e)=>[e.taskType+e.project,e])).values()].map((e)=>(
              <button key={e.id} className="btn sm" onClick={()=>dupRecurring(e)}><Copy size={12}/>{e.taskType}</button>
            ))}
          </div>
        </div>
      )}
      <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
        {rows.length===0 && <Empty label={`Nothing logged for ${fmtDate(date)} yet.`}/>}
        {rows.map((e)=><TaskCard key={e.id} e={e} access={access} onEdit={onEdit}
          onPatch={(id,patch)=>dispatch({type:"UPDATE_ENTRY",id,patch})} onDelete={(id)=>dispatch({type:"DELETE_ENTRY",id})}/>)}
      </div>
    </div>
  );
}

/* ---------- analytics helper ---------- */
function analyze(entries) {
  const h = (e)=>e.actHours||0;
  const va=sum(entries.filter((e)=>e.vana==="VA").map(h));
  const nc=sum(entries.filter((e)=>e.vana==="NVA-Coord").map(h));
  const na=sum(entries.filter((e)=>e.vana==="NVA-Admin").map(h));
  const byDomain={}, byProject={}, byStatus={};
  entries.forEach((e)=>{ byDomain[e.domain]=(byDomain[e.domain]||0)+h(e); byProject[e.project]=(byProject[e.project]||0)+h(e); byStatus[e.status]=(byStatus[e.status]||0)+1; });
  const est=sum(entries.map((e)=>e.estHours||0)), act=sum(entries.map(h));
  return { va,nc,na,byDomain,byProject,byStatus,est,act, overdue:entries.filter(isOverdue) };
}

// Compute 6-axis performance scores (0-100) for an employee against the org cohort
function scoreEmployee(user, allEntries) {
  const own = allEntries.filter((e)=>e.ownerId===user.id);
  // Org-wide normalization references
  const byOwner = {};
  allEntries.forEach((e)=>{ (byOwner[e.ownerId]=byOwner[e.ownerId]||[]).push(e); });
  const ownerStats = Object.entries(byOwner).map(([id,es])=>({
    id, hours: sum(es.map((e)=>e.actHours||0)),
    projects: new Set(es.map((e)=>e.project).filter(Boolean)).size,
    days: new Set(es.map((e)=>e.startDate).filter(Boolean)).size,
  }));
  const maxHours = Math.max(1,...ownerStats.map((s)=>s.hours));
  const maxProjects = Math.max(1,...ownerStats.map((s)=>s.projects));
  const maxDays = Math.max(1,...ownerStats.map((s)=>s.days));

  const ownH = sum(own.map((e)=>e.actHours||0));
  const vaH = sum(own.filter((e)=>e.vana==="VA").map((e)=>e.actHours||0));
  const totH = vaH + sum(own.filter((e)=>e.vana==="NVA-Coord"||e.vana==="NVA-Admin").map((e)=>e.actHours||0));
  const completed = own.filter((e)=>e.status==="Completed").length;
  const totalTasks = own.filter((e)=>e.status!=="Recurring").length || 1;
  const est = sum(own.map((e)=>e.estHours||0)), act = sum(own.map((e)=>e.actHours||0));
  const projs = new Set(own.map((e)=>e.project).filter(Boolean)).size;
  const days = new Set(own.map((e)=>e.startDate).filter(Boolean)).size;

  const volume = (ownH/maxHours)*100;
  const vaFocus = totH>0 ? (vaH/totH)*100 : 0;
  const completion = (completed/totalTasks)*100;
  // accuracy: 100 if exactly on estimate, drops as you over/under shoot
  const accuracy = est>0 ? Math.max(0, 100 - Math.abs(1 - act/est)*100) : 60;
  const reach = (projs/maxProjects)*100;
  const consistency = (days/maxDays)*100;

  return {
    volume:Math.round(volume), vaFocus:Math.round(vaFocus), completion:Math.round(completion),
    accuracy:Math.round(accuracy), reach:Math.round(reach), consistency:Math.round(consistency),
    raw:{ ownH, vaH, completed, totalTasks, est, act, projs, days }
  };
}
const PERF_AXES = ["Volume","VA Focus","Completion","Accuracy","Reach","Consistency"];
const PERF_KEYS = ["volume","vaFocus","completion","accuracy","reach","consistency"];
const SUBJECT_PALETTE = ["#e0a83c","#4ea1a8","#d4684e","#9b7bd4","#5fb37a","#d6795a"];

// Slide-in detail drawer (right side) — reused across all drill-downs
function DetailDrawer({ open, onClose, kicker, title, accent, children }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:65,background:"rgba(8,7,5,.62)",backdropFilter:"blur(3px)",display:"flex",justifyContent:"flex-end" }}>
      <div onClick={(e)=>e.stopPropagation()} className="dsr-scroll" style={{ width:"min(640px,100%)",height:"100%",
        background:"var(--bg2)",borderLeft:"1px solid var(--line)",overflowY:"auto",animation:"fadeUp .3s ease" }}>
        <div style={{ padding:"20px 24px",borderBottom:"1px solid var(--line)",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:"var(--bg2)",zIndex:2 }}>
          <div>
            <div className="upper" style={{ fontSize:9.5,color:accent||"var(--amber)" }}>{kicker}</div>
            <div className="serif" style={{ fontSize:22,fontWeight:600,marginTop:2,letterSpacing:"-.01em" }}>{title}</div>
          </div>
          <button className="btn ghost sm" onClick={onClose}><X size={16}/></button>
        </div>
        <div style={{ padding:"22px 24px",display:"flex",flexDirection:"column",gap:18 }}>{children}</div>
      </div>
    </div>
  );
}

/* ---------- DETAIL CONTENT COMPONENTS — one per drill-down type ---------- */

function HoursDetail({ entries }) {
  const byDay = {};
  entries.forEach((e)=>{ if(e.startDate) byDay[e.startDate]=(byDay[e.startDate]||0)+(e.actHours||0); });
  const days = Object.keys(byDay).sort();
  const series = days.map((d)=>byDay[d]);
  const total = sum(series);
  const avg = days.length ? total/days.length : 0;
  const peak = days.length ? days.reduce((a,b)=>byDay[a]>byDay[b]?a:b) : null;
  const byProject = {};
  entries.forEach((e)=>{ if(e.project) byProject[e.project]=(byProject[e.project]||0)+(e.actHours||0); });
  const projData = Object.entries(byProject).map(([k,v])=>({label:k,value:v})).sort((x,y)=>y.value-x.value);
  return (<>
    <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
      <Stat icon={Clock} label="Total" value={`${round1(total)}h`}/>
      <Stat icon={Activity} label="Active days" value={days.length}/>
      <Stat icon={TrendingUp} label="Avg / day" value={`${round1(avg)}h`} accent="var(--teal)"/>
      <Stat icon={Award} label="Peak day" value={peak?`${round1(byDay[peak])}h`:"—"} sub={peak?fmtDate(peak):""} accent="var(--ok)"/>
    </div>
    <Panel title="Daily rhythm" hint={`${days.length} days logged`}>
      <Sparkline points={series} w={580} h={68} color="var(--amber)"/>
      <div style={{ display:"flex",justifyContent:"space-between",fontSize:10,color:"var(--muted)",marginTop:6 }} className="mono">
        <span>{days[0]?fmtDate(days[0]):""}</span><span>{days[days.length-1]?fmtDate(days[days.length-1]):""}</span>
      </div>
    </Panel>
    <Panel title="Hours by project"><HBars data={projData}/></Panel>
    <Panel title="Hour-amount distribution" hint="Most logs cluster here">
      <Histogram values={entries.map((e)=>e.actHours||0).filter((h)=>h>0)} buckets={8} w={560} h={130} unit="h"/>
    </Panel>
  </>);
}

function EntriesDetail({ entries }) {
  const byTask = {};
  entries.forEach((e)=>{ byTask[e.taskType]=(byTask[e.taskType]||0)+1; });
  const taskData = Object.entries(byTask).map(([k,v])=>({label:k,value:v})).sort((x,y)=>y.value-x.value);
  const byCategory = {};
  entries.forEach((e)=>{ byCategory[e.workCategory]=(byCategory[e.workCategory]||0)+1; });
  const catData = Object.entries(byCategory).map(([k,v])=>({label:k,value:v,
    color: k==="Planned"?"var(--ok)":k==="Reactive / Unplanned"?"var(--warn)":"var(--bad)"})).sort((x,y)=>y.value-x.value);
  const byPri = {};
  entries.forEach((e)=>{ byPri[e.priority]=(byPri[e.priority]||0)+1; });
  const priData = Object.entries(byPri).map(([k,v])=>({label:k,value:v,color:PRIORITY_COLOR[k]}));
  return (<>
    <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
      <Stat icon={ListChecks} label="Total entries" value={entries.length}/>
      <Stat icon={Hash} label="Task types used" value={Object.keys(byTask).length} accent="var(--teal)"/>
      <Stat icon={Briefcase} label="Projects touched" value={new Set(entries.map((e)=>e.project).filter(Boolean)).size} accent="var(--ok)"/>
    </div>
    <Panel title="Entries by task type"><HBars data={taskData} unit=""/></Panel>
    <Panel title="Work category mix" hint="Planned vs reactive vs blocked"><HBars data={catData} unit=""/></Panel>
    <Panel title="Priority spread"><HBars data={priData} unit=""/></Panel>
  </>);
}

function VanaDetail({ entries }) {
  const h = (e)=>e.actHours||0;
  const va = entries.filter((e)=>e.vana==="VA");
  const nc = entries.filter((e)=>e.vana==="NVA-Coord");
  const na = entries.filter((e)=>e.vana==="NVA-Admin");
  const vaH = sum(va.map(h)), ncH = sum(nc.map(h)), naH = sum(na.map(h));
  const total = vaH+ncH+naH || 1;
  const vaByDomain = {};
  va.forEach((e)=>{ vaByDomain[e.domain]=(vaByDomain[e.domain]||0)+h(e); });
  const vaData = Object.entries(vaByDomain).filter(([k])=>k!=="—").map(([k,v])=>({label:k,value:v,color:DOMAIN_COLOR[k]})).sort((x,y)=>y.value-x.value);
  const topVA = [...va].sort((a,b)=>(b.actHours||0)-(a.actHours||0)).slice(0,5);
  return (<>
    <Panel title="Value mix" hint="A higher VA share means more time on outcome work">
      <BalanceBar va={vaH} nvaCoord={ncH} nvaAdmin={naH}/>
    </Panel>
    <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
      <Stat icon={Target} label="VA hours" value={`${round1(vaH)}h`} sub={`${Math.round(vaH/total*100)}% of all logged`} accent="var(--ok)"/>
      <Stat icon={Activity} label="Coordination" value={`${round1(ncH)}h`} sub="Standups, syncs" accent="var(--warn)"/>
      <Stat icon={Settings2} label="Admin" value={`${round1(naH)}h`} sub="HR, IT, finance" accent="var(--bad)"/>
    </div>
    <Panel title="Where VA time goes (by domain)">{vaData.length?<HBars data={vaData}/>:<Empty label="No VA work yet."/>}</Panel>
    <Panel title="Biggest VA contributions" hint="Top 5 entries">
      {topVA.length===0 ? <Empty label="No VA entries."/> : <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
        {topVA.map((e)=>(
          <div key={e.id} style={{ display:"flex",alignItems:"center",gap:10,fontSize:12.5 }}>
            <DomainChip d={e.domain}/>
            <span style={{ flex:1,color:"var(--ink2)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{e.description}</span>
            <span className="kvi" style={{ fontSize:14,color:"var(--ink)" }}>{round1(e.actHours||0)}h</span>
          </div>
        ))}
      </div>}
    </Panel>
  </>);
}

function OverdueDetail({ entries, usersById }) {
  const od = entries.filter(isOverdue).sort((a,b)=>(a.estEndDate||"").localeCompare(b.estEndDate||""));
  const days = (e)=> {
    if (!e.estEndDate) return 0;
    return Math.floor((new Date(todayISO())-new Date(e.estEndDate))/(86400000));
  };
  return (<>
    <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
      <Stat icon={AlertTriangle} label="Overdue tasks" value={od.length} accent="var(--bad)"/>
      <Stat icon={Clock} label="Avg days late" value={od.length?Math.round(sum(od.map(days))/od.length):0} accent="var(--warn)"/>
      <Stat icon={TrendingDown} label="Hours stuck" value={`${round1(sum(od.map((e)=>e.actHours||0)))}h`} accent="var(--warn)"/>
    </div>
    {od.length===0 ? <Empty label="🎉 Nothing overdue right now."/> : (
      <Panel title="Every overdue item" hint="Sorted by oldest deadline">
        <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
          {od.map((e)=>{
            const owner = usersById?.[e.ownerId];
            return (<div key={e.id} style={{ padding:"10px 12px",background:"var(--bg2)",borderRadius:9,borderLeft:"3px solid var(--bad)" }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:10 }}>
                <div style={{ flex:1,minWidth:0 }}>
                  <div style={{ fontSize:13,fontWeight:500,color:"var(--ink)",marginBottom:4 }}>{e.description}</div>
                  <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
                    {owner && <Chip><Avatar name={owner.name} size={13}/>{owner.name}</Chip>}
                    <Chip>{e.project}</Chip><StatusChip s={e.status}/>
                  </div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <Chip color="var(--bad)">{days(e)}d late</Chip>
                  <div className="mono" style={{ fontSize:10,color:"var(--muted)",marginTop:4 }}>Due {fmtDate(e.estEndDate)}</div>
                </div>
              </div>
            </div>);
          })}
        </div>
      </Panel>
    )}
  </>);
}

function ProjectDetail({ entries, project, usersById }) {
  const proj = entries.filter((e)=>e.project===project);
  const a = analyze(proj);
  const byOwner = {};
  proj.forEach((e)=>{ byOwner[e.ownerId]=(byOwner[e.ownerId]||0)+(e.actHours||0); });
  const ownerData = Object.entries(byOwner).map(([id,v])=>({label:usersById?.[id]?.name||"?",value:v})).sort((x,y)=>y.value-x.value);
  const bySub = {};
  proj.forEach((e)=>{ if(e.subProject) bySub[e.subProject]=(bySub[e.subProject]||0)+(e.actHours||0); });
  const subData = Object.entries(bySub).map(([k,v])=>({label:k,value:v})).sort((x,y)=>y.value-x.value);
  return (<>
    <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
      <Stat icon={Clock} label="Hours on project" value={`${round1(a.act)}h`}/>
      <Stat icon={Users2} label="People involved" value={Object.keys(byOwner).length} accent="var(--teal)"/>
      <Stat icon={ListChecks} label="Entries" value={proj.length}/>
      <Stat icon={AlertTriangle} label="Overdue" value={a.overdue.length} accent="var(--bad)"/>
    </div>
    <Panel title="VA / NVA balance"><BalanceBar va={a.va} nvaCoord={a.nc} nvaAdmin={a.na}/></Panel>
    <Panel title="Hours by contributor">{ownerData.length?<HBars data={ownerData}/>:<Empty label="No contributors."/>}</Panel>
    {subData.length>0 && <Panel title="Hours by sub-project"><HBars data={subData}/></Panel>}
  </>);
}

function EmployeeDetail({ user, entries, allEntries }) {
  const own = entries.filter((e)=>e.ownerId===user.id);
  const a = analyze(own);
  const score = scoreEmployee(user, allEntries);
  const projData = Object.entries(a.byProject).map(([k,v])=>({label:k,value:v})).sort((x,y)=>y.value-x.value);
  const domainData = Object.entries(a.byDomain).filter(([k])=>k!=="—").map(([k,v])=>({label:k,value:v,color:DOMAIN_COLOR[k]})).sort((x,y)=>y.value-x.value);
  const byDay = {};
  own.forEach((e)=>{ if(e.startDate) byDay[e.startDate]=(byDay[e.startDate]||0)+(e.actHours||0); });
  const days = Object.keys(byDay).sort();
  const orgAvg = (() => {
    const all = {};
    allEntries.forEach((e)=>{ (all[e.ownerId]=all[e.ownerId]||[]).push(e); });
    const everyone = Object.keys(all).map((id)=>scoreEmployee({id}, allEntries));
    return PERF_KEYS.map((k)=> Math.round(sum(everyone.map((s)=>s[k]))/(everyone.length||1)));
  })();
  return (<>
    <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
      <Stat icon={Clock} label="Hours" value={`${round1(a.act)}h`} sub={`vs ${round1(a.est)}h est`}/>
      <Stat icon={ListChecks} label="Entries" value={own.length} sub={`${a.byStatus["Completed"]||0} completed`}/>
      <Stat icon={Target} label="VA focus" value={`${score.vaFocus}%`} accent="var(--ok)"/>
      <Stat icon={Briefcase} label="Projects" value={score.raw.projs} accent="var(--teal)"/>
    </div>
    <Panel title="Performance profile" hint="vs org average (dashed)" accent="var(--amber)">
      <RadarChart size={300} axes={PERF_AXES} subjects={[
        { label:user.name, color:"var(--amber)", values:PERF_KEYS.map((k)=>score[k]), note:`${score.raw.ownH.toFixed(0)}h` },
        { label:"Org average", color:"var(--muted)", values:orgAvg, note:"benchmark" },
      ]}/>
    </Panel>
    <Panel title="Hours by project">{projData.length?<HBars data={projData}/>:<Empty label="No work logged."/>}</Panel>
    <Panel title="Hours by domain">{domainData.length?<HBars data={domainData}/>:<Empty label="No domain work."/>}</Panel>
    {days.length>0 && <Panel title="Daily rhythm" hint={`${days.length} active days`}><Sparkline points={days.map((d)=>byDay[d])} w={560} h={56}/></Panel>}
  </>);
}


function DashboardView({ access, entriesForDash, title, kicker, owner, allEntries }) {
  const a = analyze(entriesForDash);
  const [detail, setDetail] = useState(null); // {kind, ...}
  const domainData = Object.entries(a.byDomain).filter(([k])=>k!=="—").map(([k,v])=>({label:k,value:v,color:DOMAIN_COLOR[k]||"var(--muted)"})).sort((x,y)=>y.value-x.value);
  const projData = Object.entries(a.byProject).map(([k,v])=>({label:k,value:v})).sort((x,y)=>y.value-x.value).slice(0,6);
  const byDay={}; entriesForDash.forEach((e)=>{ if(e.startDate) byDay[e.startDate]=(byDay[e.startDate]||0)+(e.actHours||0); });
  const days=Object.keys(byDay).sort(); const spark=days.map((d)=>byDay[d]);
  const statusData=Object.entries(a.byStatus).map(([k,v])=>({label:k,value:v,color:STATUS_COLOR[k]}));
  const vaPct = Math.round((a.va/(a.va+a.nc+a.na||1))*100);
  // tiny insight derivations
  const peakDay = days.length? days.reduce((x,y)=>byDay[x]>byDay[y]?x:y) : null;
  const accuracy = a.est>0 ? Math.round((a.act/a.est)*100) : null;

  const openDetail = (kind, extra={})=> setDetail({ kind, ...extra });

  return (
    <div className="stagger">
      <PageHead kicker={kicker} title={title}>
        {owner && <Chip color="var(--amber)"><Avatar name={owner.name} size={16}/>{owner.name} · {owner.entity}</Chip>}
      </PageHead>

      <div style={{ fontSize:11.5,color:"var(--muted)",marginBottom:12,display:"flex",alignItems:"center",gap:8 }}>
        <Info size={13} style={{ color:"var(--teal)" }}/>
        Tap any module to drill into its detail. Tap the <Maximize2 size={11} style={{ verticalAlign:"-1px" }}/> icon on a chart to expand it.
      </div>

      <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:14 }}>
        <Stat icon={Clock} label="Hours logged" value={`${round1(a.act)}h`} sub={`vs ${round1(a.est)}h estimated · ${days.length} active days`} onClick={()=>openDetail("hours")}/>
        <Stat icon={ListChecks} label="Entries" value={entriesForDash.length} sub={`${a.byStatus["Completed"]||0} completed · ${Object.keys(a.byProject).length} projects`} onClick={()=>openDetail("entries")}/>
        <Stat icon={TrendingUp} label="Value-added" value={`${vaPct}%`} sub={vaPct>=70?"Strong VA share":vaPct>=50?"Balanced":"NVA-heavy"} accent="var(--ok)" onClick={()=>openDetail("vana")}/>
        <Stat icon={AlertTriangle} label="Overdue" value={a.overdue.length} sub={a.overdue.length===0?"All deadlines met":"past est. end date"} accent={a.overdue.length>0?"var(--bad)":"var(--ok)"} onClick={()=>openDetail("overdue")}/>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:14 }}>
        <Panel title="Value-Added vs Non-Value-Added" hint="Signature efficiency metric" accent="var(--ok)" onExpand={()=>openDetail("vana")}>
          <BalanceBar va={a.va} nvaCoord={a.nc} nvaAdmin={a.na}/>
          <div style={{ marginTop:10,fontSize:11,color:"var(--muted)",fontStyle:"italic" }}>
            {vaPct>=75 ? `Excellent — ${vaPct}% of time is on outcome work.` :
             vaPct>=55 ? `Healthy balance — coordination overhead is manageable.` :
                        `Coordination/admin is eating into delivery time.`}
          </div>
        </Panel>
        <Panel title="Hours by domain" onExpand={()=>openDetail("vana")}>
          {domainData.length? <Donut data={domainData} centerTop={`${round1(sum(domainData.map((d)=>d.value)))}h`} centerSub="VA work"/> : <Empty label="No domain hours yet."/>}
        </Panel>
        <Panel title="Estimate accuracy" hint="Actual ÷ estimated" accent={accuracy && Math.abs(100-accuracy)<10?"var(--ok)":accuracy && accuracy>120?"var(--bad)":"var(--warn)"}>
          <div style={{ display:"flex",justifyContent:"space-around",alignItems:"center",flexWrap:"wrap",gap:8 }}>
            <GaugeChart value={a.act} max={a.est} label="of estimate" sub={`${round1(a.act)}h / ${round1(a.est)}h`}/>
            <div style={{ flex:1,minWidth:120 }}>
              <div className="upper" style={{ fontSize:9,color:"var(--muted)",marginBottom:6 }}>Daily rhythm</div>
              <Sparkline points={spark} w={150} h={42}/>
              <div className="mono" style={{ fontSize:10,color:"var(--muted)",marginTop:4 }}>{days.length} active days · peak {peakDay?fmtDate(peakDay):"—"}</div>
            </div>
          </div>
          {accuracy && <div style={{ marginTop:10,fontSize:11,color:"var(--muted)",fontStyle:"italic" }}>
            {Math.abs(100-accuracy)<10 ? "Estimates are tracking actuals tightly." :
             accuracy>120 ? `Running ${accuracy-100}% over estimate — scope or unknowns at play.` :
             accuracy<80 ? `Finishing well under estimate — could plan more tightly.` :
                          `${accuracy}% of estimate logged so far.`}
          </div>}
        </Panel>
        <Panel title="Top projects by hours" onExpand={()=>openDetail("hours")}>
          {projData.length? <HBars data={projData}/> : <Empty label="No project hours."/>}
        </Panel>
        <Panel title="Status distribution" onExpand={()=>openDetail("entries")}>
          <HBars data={statusData} unit="" />
        </Panel>
        <Panel title="Attention needed" hint="Overdue & flagged" accent={a.overdue.length===0?"var(--ok)":"var(--bad)"} onExpand={()=>openDetail("overdue")}>
          {a.overdue.length===0 && entriesForDash.filter((e)=>e.flagged).length===0
            ? <div style={{ color:"var(--ok)",fontSize:13,display:"flex",alignItems:"center",gap:8 }}><Check size={16}/>All clear — nothing overdue or flagged.</div>
            : <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                {[...a.overdue,...entriesForDash.filter((e)=>e.flagged&&!isOverdue(e))].slice(0,5).map((e)=>(
                  <div key={e.id} style={{ display:"flex",alignItems:"center",gap:9,fontSize:12 }}>
                    {isOverdue(e)?<AlertTriangle size={14} style={{color:"var(--bad)"}}/>:<Flag size={13} style={{color:"var(--warn)"}}/>}
                    <span style={{ flex:1,color:"var(--ink2)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{e.description}</span>
                    <span className="mono" style={{ fontSize:10,color:"var(--muted)" }}>{fmtDate(e.estEndDate)}</span>
                  </div>
                ))}
              </div>}
        </Panel>
      </div>

      {/* Drill-down drawer */}
      <DetailDrawer open={!!detail} onClose={()=>setDetail(null)}
        kicker={detail?.kind==="hours"?"Time tracking":detail?.kind==="entries"?"Task volume":detail?.kind==="vana"?"Value mix":"Risks"}
        title={detail?.kind==="hours"?"Where time goes":detail?.kind==="entries"?"What got logged":detail?.kind==="vana"?"Value-added vs non-value-added":"Overdue & flagged"}
        accent={detail?.kind==="vana"?"var(--ok)":detail?.kind==="overdue"?"var(--bad)":"var(--amber)"}>
        {detail?.kind==="hours" && <HoursDetail entries={entriesForDash}/>}
        {detail?.kind==="entries" && <EntriesDetail entries={entriesForDash}/>}
        {detail?.kind==="vana" && <VanaDetail entries={entriesForDash}/>}
        {detail?.kind==="overdue" && <OverdueDetail entries={entriesForDash} usersById={access.usersById}/>}
      </DetailDrawer>
    </div>
  );
}

const Panel = ({ title, hint, children, onExpand, accent }) => (
  <div className="card card-grain" style={{ padding:"16px 17px",position:"relative",
    borderColor:accent||"var(--line)" }}>
    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:15,gap:10 }}>
      <h3 style={{ fontSize:13,fontWeight:600,margin:0,letterSpacing:".01em",display:"flex",alignItems:"center",gap:8 }}>
        {accent && <span style={{ width:3,height:14,background:accent,borderRadius:2,display:"inline-block" }}/>}
        {title}
      </h3>
      <div style={{ display:"flex",alignItems:"center",gap:8 }}>
        {hint && <span className="upper" style={{ fontSize:8.5,color:"var(--faint)" }}>{hint}</span>}
        {onExpand && (
          <button onClick={onExpand} aria-label="Expand"
            style={{ background:"transparent",border:"1px solid var(--line)",borderRadius:6,padding:"4px 5px",
              color:"var(--muted)",cursor:"pointer",transition:"all .15s",display:"flex" }}
            onMouseEnter={(e)=>{e.currentTarget.style.color="var(--amber)";e.currentTarget.style.borderColor="var(--muted)";}}
            onMouseLeave={(e)=>{e.currentTarget.style.color="var(--muted)";e.currentTarget.style.borderColor="var(--line)";}}>
            <Maximize2 size={12}/>
          </button>
        )}
      </div>
    </div>
    {children}
  </div>
);

/* ---------- TEAM VIEW (PM scoped / Admin org) ---------- */
function TeamView({ access, state }) {
  const emps = access.visibleEmployees().filter((u)=>u.id!==access.currentUser.id || access.isAdmin);
  const ent = access.visibleEntries();
  const [drillEmp, setDrillEmp] = useState(null);
  const [drillProj, setDrillProj] = useState(null);
  const [drillKind, setDrillKind] = useState(null);
  const scopeLabel = access.isAdmin ? "Organization-wide" : `Projects: ${access.currentUser.projects.join(" · ")}`;
  const perPerson = emps.map((u)=>{
    const es = ent.filter((e)=>e.ownerId===u.id);
    const a = analyze(es);
    const byDay={}; es.forEach((e)=>{ if(e.startDate) byDay[e.startDate]=(byDay[e.startDate]||0)+(e.actHours||0); });
    const spark=Object.keys(byDay).sort().map((d)=>byDay[d]);
    return { u, es, a, spark, vaPct: Math.round((a.va/(a.va+a.nc+a.na||1))*100) };
  }).filter((p)=>p.es.length).sort((x,y)=>y.a.act-x.a.act);

  const team = analyze(ent);
  const projData = Object.entries(team.byProject).map(([k,v])=>({label:k,value:v})).sort((x,y)=>y.value-x.value);

  return (
    <div className="stagger">
      <PageHead kicker="Manager view" title="Team rollup">
        <Chip color="var(--teal)"><Layers size={12}/>{scopeLabel}</Chip>
      </PageHead>
      <div className="card" style={{ padding:11,marginBottom:16,fontSize:11.5,color:"var(--ink2)",display:"flex",gap:8,alignItems:"center",background:"var(--panel2)" }}>
        <Info size={14} style={{ color:"var(--teal)",flexShrink:0 }}/>
        {access.isAdmin ? "Showing every employee across the organization." : "You see only employees who logged work on your assigned projects — and only their entries within those projects."}
      </div>

      <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:16 }}>
        <Stat icon={Users2} label="People in scope" value={perPerson.length} onClick={()=>setDrillKind("hours")}/>
        <Stat icon={Clock} label="Team hours" value={`${round1(team.act)}h`} onClick={()=>setDrillKind("hours")}/>
        <Stat icon={TrendingUp} label="Team VA share" value={`${Math.round((team.va/(team.va+team.nc+team.na||1))*100)}%`} accent="var(--ok)" onClick={()=>setDrillKind("vana")}/>
        <Stat icon={AlertTriangle} label="Overdue" value={team.overdue.length} accent={team.overdue.length>0?"var(--bad)":"var(--ok)"} onClick={()=>setDrillKind("overdue")}/>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:14,marginBottom:14 }}>
        <Panel title="Team VA / NVA balance" onExpand={()=>setDrillKind("vana")} accent="var(--ok)">
          <BalanceBar va={team.va} nvaCoord={team.nc} nvaAdmin={team.na}/>
        </Panel>
        <Panel title="Hours by project (in scope)" onExpand={()=>setDrillKind("hours")} accent="var(--teal)">
          <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
            {projData.map((p,i)=>(
              <div key={i} onClick={()=>setDrillProj(p.label)} style={{ cursor:"pointer" }} className="tbl-row">
                <div style={{ display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:3 }}>
                  <span style={{ color:"var(--ink2)" }}>{p.label}</span>
                  <span className="mono" style={{ color:"var(--ink)" }}>{round1(p.value)}h <ArrowRight size={10} style={{ verticalAlign:"-1px",color:"var(--muted)" }}/></span>
                </div>
                <div style={{ height:6,background:"var(--bg2)",borderRadius:4,overflow:"hidden" }}>
                  <div style={{ height:"100%",width:`${(p.value/Math.max(...projData.map((x)=>x.value),1))*100}%`,background:"linear-gradient(90deg,var(--teal),var(--amber))",borderRadius:4 }}/>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <Panel title="Per-person breakdown" hint="Tap a row for full profile">
        <div style={{ display:"flex",flexDirection:"column",gap:2 }}>
          {perPerson.map(({u,a,spark,vaPct})=>(
            <div key={u.id} onClick={()=>setDrillEmp(u)} style={{ display:"flex",alignItems:"center",gap:14,padding:"11px 4px",borderBottom:"1px solid var(--line)",cursor:"pointer" }} className="tbl-row">
              <Avatar name={u.name} size={34}/>
              <div style={{ minWidth:120,flex:1 }}>
                <div style={{ fontSize:13.5,fontWeight:600 }}>{u.name}</div>
                <div style={{ fontSize:11,color:"var(--muted)" }}>{u.entity} · {a.byStatus["Completed"]||0} done · {a.overdue.length} overdue</div>
              </div>
              <div className="hide-sm"><Sparkline points={spark} w={90} h={30} color="var(--teal)"/></div>
              <div style={{ width:90 }}>
                <div style={{ display:"flex",justifyContent:"space-between",fontSize:10,color:"var(--muted)",marginBottom:3 }}><span>VA</span><span className="mono">{vaPct}%</span></div>
                <div style={{ height:6,background:"var(--bg2)",borderRadius:4,overflow:"hidden" }}>
                  <div style={{ height:"100%",width:`${vaPct}%`,background:"var(--ok)",borderRadius:4 }}/></div>
              </div>
              <div style={{ textAlign:"right",minWidth:54 }}>
                <div className="kvi" style={{ fontSize:17 }}>{round1(a.act)}h</div>
                <div className="mono" style={{ fontSize:9.5,color:"var(--muted)" }}>logged</div>
              </div>
              <ArrowRight size={14} style={{ color:"var(--muted)" }}/>
            </div>
          ))}
          {perPerson.length===0 && <Empty label="No in-scope activity yet."/>}
        </div>
      </Panel>

      {/* Drill-down drawers */}
      <DetailDrawer open={!!drillKind} onClose={()=>setDrillKind(null)}
        kicker="Team metric" title={drillKind==="hours"?"Team hours breakdown":drillKind==="vana"?"Team VA / NVA":"Team overdue items"}
        accent={drillKind==="vana"?"var(--ok)":drillKind==="overdue"?"var(--bad)":"var(--amber)"}>
        {drillKind==="hours" && <HoursDetail entries={ent}/>}
        {drillKind==="vana" && <VanaDetail entries={ent}/>}
        {drillKind==="overdue" && <OverdueDetail entries={ent} usersById={access.usersById}/>}
      </DetailDrawer>
      <DetailDrawer open={!!drillEmp} onClose={()=>setDrillEmp(null)}
        kicker="Employee profile" title={drillEmp?.name||""} accent="var(--amber)">
        {drillEmp && <EmployeeDetail user={drillEmp} entries={ent} allEntries={state?state.entries:ent}/>}
      </DetailDrawer>
      <DetailDrawer open={!!drillProj} onClose={()=>setDrillProj(null)}
        kicker="Project deep-dive" title={drillProj||""} accent="var(--teal)">
        {drillProj && <ProjectDetail entries={ent} project={drillProj} usersById={access.usersById}/>}
      </DetailDrawer>
    </div>
  );
}
/* ============================================================================
   PART 5 — ADMIN CONSOLE, ANALYTICS, REFERENCE, APP SHELL
   ============================================================================ */

function AnalyticsView({ state, access }) {
  const entries = state.entries;
  const employees = state.users.filter((u)=>u.active && (u.role==="employee"||u.role==="pm"));
  // people with at least one entry
  const active = employees.filter((u)=> entries.some((e)=>e.ownerId===u.id));

  // performance scores for everyone
  const scores = active.map((u)=>({ u, s: scoreEmployee(u, entries) })).sort((a,b)=>b.s.vaFocus - a.s.vaFocus);

  // radar chart: select up to 4 employees to compare; default = top performer + bottom
  const [picked, setPicked] = useState(()=>{
    const ids = new Set();
    if (scores[0]) ids.add(scores[0].u.id);
    const mid = scores[Math.floor(scores.length/2)]; if (mid) ids.add(mid.u.id);
    return ids;
  });
  const togglePick = (id)=>{
    setPicked((prev)=>{
      const n = new Set(prev);
      if (n.has(id)) n.delete(id); else if (n.size<4) n.add(id);
      return n;
    });
  };
  const orgAvg = useMemo(()=>{
    if (!active.length) return PERF_KEYS.map(()=>0);
    return PERF_KEYS.map((k)=> Math.round(sum(scores.map(({s})=>s[k]))/scores.length));
  },[scores, active.length]);

  const radarSubjects = [
    ...scores.filter(({u})=>picked.has(u.id)).map(({u,s},i)=>({
      label:u.name, color:SUBJECT_PALETTE[i%SUBJECT_PALETTE.length],
      values: PERF_KEYS.map((k)=>s[k]),
      note: `${s.raw.ownH.toFixed(0)}h · ${s.vaFocus}% VA`,
    })),
    { label:"Org average", color:"var(--muted)", values:orgAvg, note:"benchmark" },
  ];

  // weekly activity heatmap (person × week)
  const weeks = useMemo(()=>{
    const allDates = entries.map((e)=>e.startDate).filter(Boolean).sort();
    if (!allDates.length) return [];
    const minD = new Date(allDates[0]+"T00:00:00");
    const maxD = new Date(allDates[allDates.length-1]+"T00:00:00");
    // align to Monday of the first date
    const mon = new Date(minD); mon.setDate(mon.getDate() - ((mon.getDay()+6)%7));
    const out=[]; let d = new Date(mon);
    while (d <= maxD) {
      const lbl = `W${out.length+1}`;
      out.push({ key:lbl, label:`${d.getDate()}/${d.getMonth()+1}`, start:new Date(d), end:new Date(d.getTime()+6*86400000) });
      d.setDate(d.getDate()+7);
    }
    return out;
  },[entries]);

  const heatVal = (person, weekLbl) => {
    const u = active.find((x)=>x.name===person); if (!u) return 0;
    const w = weeks.find((x)=>x.key===weekLbl); if (!w) return 0;
    return sum(entries.filter((e)=>e.ownerId===u.id && e.startDate && new Date(e.startDate+"T00:00:00")>=w.start && new Date(e.startDate+"T00:00:00")<=w.end).map((e)=>e.actHours||0));
  };
  const maxHeat = useMemo(()=>{
    let m=0; for (const u of active) for (const w of weeks) {
      const v = sum(entries.filter((e)=>e.ownerId===u.id && e.startDate && new Date(e.startDate+"T00:00:00")>=w.start && new Date(e.startDate+"T00:00:00")<=w.end).map((e)=>e.actHours||0));
      if (v>m) m=v;
    }
    return m;
  },[active, weeks, entries]);

  // project × team matrix
  const projects = useMemo(()=>{
    const set = new Set(entries.map((e)=>e.project).filter(Boolean));
    return Array.from(set).sort();
  },[entries]);
  const projVal = (person, project) => {
    const u = active.find((x)=>x.name===person); if (!u) return 0;
    return sum(entries.filter((e)=>e.ownerId===u.id && e.project===project).map((e)=>e.actHours||0));
  };
  const maxProjVal = useMemo(()=>{
    let m=0; for (const u of active) for (const p of projects) {
      const v = sum(entries.filter((e)=>e.ownerId===u.id && e.project===p).map((e)=>e.actHours||0));
      if (v>m) m=v;
    }
    return m;
  },[active, projects, entries]);

  // entity comparison (Synexa vs VILS vs ...)
  const entities = useMemo(()=>{
    const byEnt = {};
    for (const u of active) {
      const own = entries.filter((e)=>e.ownerId===u.id);
      if (!byEnt[u.entity]) byEnt[u.entity] = { ent:u.entity, hours:0, va:0, nc:0, na:0, people:0, entries:0 };
      byEnt[u.entity].people++;
      byEnt[u.entity].entries+=own.length;
      byEnt[u.entity].hours+=sum(own.map((e)=>e.actHours||0));
      byEnt[u.entity].va+=sum(own.filter((e)=>e.vana==="VA").map((e)=>e.actHours||0));
      byEnt[u.entity].nc+=sum(own.filter((e)=>e.vana==="NVA-Coord").map((e)=>e.actHours||0));
      byEnt[u.entity].na+=sum(own.filter((e)=>e.vana==="NVA-Admin").map((e)=>e.actHours||0));
    }
    return Object.values(byEnt);
  },[active, entries]);

  // anomaly detection
  const teamAvgH = scores.length ? sum(scores.map(({s})=>s.raw.ownH))/scores.length : 0;
  const anomalies = scores.map(({u,s})=>{
    const diff = s.raw.ownH - teamAvgH;
    const pct = teamAvgH? Math.round((diff/teamAvgH)*100) : 0;
    return { u, s, diff, pct };
  });
  const aboveAvg = anomalies.filter((x)=>x.pct>40).sort((a,b)=>b.pct-a.pct);
  const belowAvg = anomalies.filter((x)=>x.pct<-40).sort((a,b)=>a.pct-b.pct);

  // status pipeline summary
  const pipeline = ["Not Started","In Progress","On Hold","Completed"].map((s)=>({
    label:s, value:entries.filter((e)=>e.status===s).length, color:STATUS_COLOR[s]
  }));

  // VA / NVA stacked area over weeks
  const vaNvaWeekly = useMemo(()=>{
    const va=[], nc=[], na=[];
    weeks.forEach((w)=>{
      const inWeek = entries.filter((e)=>e.startDate && new Date(e.startDate+"T00:00:00")>=w.start && new Date(e.startDate+"T00:00:00")<=w.end);
      va.push(sum(inWeek.filter((e)=>e.vana==="VA").map((e)=>e.actHours||0)));
      nc.push(sum(inWeek.filter((e)=>e.vana==="NVA-Coord").map((e)=>e.actHours||0)));
      na.push(sum(inWeek.filter((e)=>e.vana==="NVA-Admin").map((e)=>e.actHours||0)));
    });
    return [va, nc, na];
  },[weeks, entries]);

  // drill into employee
  const [drillEmp, setDrillEmp] = useState(null);

  return (
    <div className="stagger">
      <PageHead kicker="Organization analytics" title="Performance & insights">
        <Chip color="var(--bad)"><Shield size={11}/>Admin view</Chip>
      </PageHead>

      {/* Top metrics row */}
      <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:16 }}>
        <Stat icon={Users2} label="Active people" value={active.length} sub={`across ${entities.length} entit${entities.length>1?"ies":"y"}`}/>
        <Stat icon={Clock} label="Org hours" value={`${round1(sum(scores.map(({s})=>s.raw.ownH)))}h`} sub="all logged actuals"/>
        <Stat icon={Award} label="Top VA share" value={scores[0]?`${scores[0].s.vaFocus}%`:"—"} sub={scores[0]?.u.name||""} accent="var(--ok)"/>
        <Stat icon={AlertTriangle} label="Outliers" value={aboveAvg.length+belowAvg.length} sub="40%+ vs team avg" accent="var(--warn)"/>
      </div>

      {/* SPIDER / RADAR — the headline analytic */}
      <Panel title="Employee performance radar" hint="6-axis profile · org avg dashed" accent="var(--amber)">
        <div style={{ display:"grid",gridTemplateColumns:"minmax(280px,1fr) minmax(220px,360px)",gap:18,alignItems:"start" }}>
          <div style={{ minWidth:0 }}>
            <RadarChart axes={PERF_AXES} subjects={radarSubjects} size={340}/>
          </div>
          <div>
            <div className="upper" style={{ fontSize:9.5,color:"var(--muted)",marginBottom:8 }}>Pick up to 4 to compare</div>
            <div className="dsr-scroll" style={{ display:"flex",flexDirection:"column",gap:4,maxHeight:340,overflowY:"auto",paddingRight:4 }}>
              {scores.map(({u,s},i)=>{
                const on = picked.has(u.id);
                const palIdx = [...picked].indexOf(u.id);
                return (
                  <button key={u.id} onClick={()=>togglePick(u.id)} className="navbtn" style={{
                    padding:"7px 10px",gap:9,
                    background: on ? "var(--panel2)" : "transparent",
                    border: on ? `1px solid ${SUBJECT_PALETTE[palIdx%SUBJECT_PALETTE.length]}55` : "1px solid transparent",
                  }}>
                    <Avatar name={u.name} size={22} color={on?SUBJECT_PALETTE[palIdx%SUBJECT_PALETTE.length]:"var(--muted)"}/>
                    <div style={{ flex:1,minWidth:0,textAlign:"left" }}>
                      <div style={{ fontSize:12.5,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{u.name}</div>
                      <div style={{ fontSize:10,color:"var(--muted)" }} className="mono">{s.raw.ownH.toFixed(0)}h · {s.vaFocus}% VA · {s.raw.projs} proj</div>
                    </div>
                    {on && <Check size={13} style={{ color:SUBJECT_PALETTE[palIdx%SUBJECT_PALETTE.length] }}/>}
                  </button>
                );
              })}
            </div>
            <div style={{ marginTop:12,fontSize:11,color:"var(--muted)",lineHeight:1.5 }}>
              <b style={{ color:"var(--ink2)" }}>Axes:</b><br/>
              <span style={{ color:"var(--ink2)" }}>Volume</span> hours vs top performer<br/>
              <span style={{ color:"var(--ink2)" }}>VA Focus</span> % of time on value-added work<br/>
              <span style={{ color:"var(--ink2)" }}>Completion</span> % tasks completed<br/>
              <span style={{ color:"var(--ink2)" }}>Accuracy</span> estimate vs actual fit<br/>
              <span style={{ color:"var(--ink2)" }}>Reach</span> distinct projects worked on<br/>
              <span style={{ color:"var(--ink2)" }}>Consistency</span> active days
            </div>
          </div>
        </div>
      </Panel>

      {/* Two-column dense analytics grid */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:14,marginTop:14 }}>

        <Panel title="VA / NVA trend over weeks" hint="Stacked weekly hours" accent="var(--ok)">
          <AreaChart series={vaNvaWeekly} w={520} h={140} labels={["Value-added","Coordination","Admin"]}
            colors={[VANA_COLOR.VA, VANA_COLOR["NVA-Coord"], VANA_COLOR["NVA-Admin"]]}/>
          <div className="mono" style={{ fontSize:10,color:"var(--muted)",textAlign:"center",marginTop:4 }}>
            {weeks.length>0?`${weeks[0].label} → ${weeks[weeks.length-1].label}`:""}
          </div>
        </Panel>

        <Panel title="Workload by person" hint="Total hours" accent="var(--teal)">
          <HBars data={scores.map(({u,s})=>({label:u.name,value:s.raw.ownH})).slice(0,12)}/>
        </Panel>

        <Panel title="VA leaderboard" hint="% of own hours on VA work" accent="var(--ok)">
          <div style={{ display:"flex",flexDirection:"column",gap:7 }}>
            {scores.slice(0,10).map(({u,s},i)=>(
              <div key={u.id} style={{ display:"flex",alignItems:"center",gap:10,fontSize:12 }}>
                <span style={{ width:20,fontSize:10,color:"var(--muted)",fontWeight:700 }} className="mono">#{i+1}</span>
                <Avatar name={u.name} size={20} color={i===0?"var(--ok)":"var(--muted)"}/>
                <span style={{ flex:1,minWidth:0,fontWeight:500 }}>{u.name}</span>
                <MiniBar value={s.vaFocus} max={100} color="var(--ok)" w={80}/>
                <span className="mono" style={{ width:34,textAlign:"right",fontSize:11 }}>{s.vaFocus}%</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Status pipeline" hint="All entries" accent="var(--info)">
          <div style={{ display:"flex",alignItems:"stretch",gap:6 }}>
            {pipeline.map((p,i)=>{
              const total = sum(pipeline.map((x)=>x.value))||1;
              const pct = (p.value/total)*100;
              return (
                <div key={i} style={{ flex:p.value+0.3,minWidth:50,padding:"10px 8px",background:`${p.color}22`,
                  borderLeft:`3px solid ${p.color}`,borderRadius:"6px" }}>
                  <div className="upper" style={{ fontSize:8.5,color:"var(--muted)" }}>{p.label}</div>
                  <div className="kvi" style={{ fontSize:20,marginTop:3 }}>{p.value}</div>
                  <div className="mono" style={{ fontSize:9.5,color:"var(--muted)",marginTop:2 }}>{Math.round(pct)}%</div>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel title="Entity comparison" hint={entities.map((e)=>e.ent).join(" vs ")} accent="var(--amber)">
          <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
            {entities.map((e,i)=>{
              const vaPct = Math.round((e.va/(e.va+e.nc+e.na||1))*100);
              return (
                <div key={i} style={{ padding:"10px 12px",background:"var(--bg2)",borderRadius:9 }}>
                  <div style={{ display:"flex",justifyContent:"space-between",marginBottom:7 }}>
                    <b style={{ fontSize:13 }}>{e.ent}</b>
                    <span className="mono" style={{ fontSize:11,color:"var(--muted)" }}>{e.people} people · {e.entries} entries</span>
                  </div>
                  <div style={{ display:"flex",gap:14,fontSize:11.5,color:"var(--ink2)",flexWrap:"wrap" }}>
                    <span><b style={{ color:"var(--ink)" }}>{round1(e.hours)}h</b> total</span>
                    <span style={{ color:"var(--ok)" }}>● {vaPct}% VA</span>
                    <span><MiniBar value={vaPct} color="var(--ok)" w={80}/></span>
                  </div>
                </div>
              );
            })}
          </div>
        </Panel>

        <Panel title="Anomalies" hint="±40% vs team avg" accent={(aboveAvg.length||belowAvg.length)?"var(--warn)":"var(--ok)"}>
          {(aboveAvg.length+belowAvg.length)===0 ? <Empty label="Workload is evenly distributed."/> : (
            <div style={{ display:"flex",flexDirection:"column",gap:7 }}>
              {aboveAvg.slice(0,3).map(({u,s,pct})=>(
                <div key={u.id} style={{ display:"flex",alignItems:"center",gap:9,padding:"7px 10px",background:"rgba(95,179,122,.08)",borderLeft:"3px solid var(--ok)",borderRadius:6,fontSize:12 }}>
                  <Avatar name={u.name} size={20} color="var(--ok)"/>
                  <span style={{ flex:1 }}>{u.name}</span>
                  <Chip color="var(--ok)">▲ {pct}%</Chip>
                </div>
              ))}
              {belowAvg.slice(0,3).map(({u,s,pct})=>(
                <div key={u.id} style={{ display:"flex",alignItems:"center",gap:9,padding:"7px 10px",background:"rgba(212,104,78,.07)",borderLeft:"3px solid var(--bad)",borderRadius:6,fontSize:12 }}>
                  <Avatar name={u.name} size={20} color="var(--bad)"/>
                  <span style={{ flex:1 }}>{u.name}</span>
                  <Chip color="var(--bad)">▼ {Math.abs(pct)}%</Chip>
                </div>
              ))}
              <div style={{ fontSize:10.5,color:"var(--muted)",marginTop:5,fontStyle:"italic" }}>
                Team average: {round1(teamAvgH)}h logged per person
              </div>
            </div>
          )}
        </Panel>

      </div>

      {/* Activity heatmap */}
      <div style={{ marginTop:14 }}>
        <Panel title="Activity heatmap" hint={`${active.length} people × ${weeks.length} weeks · hours logged`} accent="var(--amber)">
          {weeks.length>0 ? (
            <Heatmap
              labelCol="Person"
              rows={active.map((u)=>u.name)}
              cols={weeks.map((w)=>w.key)}
              getVal={(r,c)=>heatVal(r,c)}
              getColor={(v)=>heatScale(v, maxHeat)}
              formatVal={(v)=>v>0?Math.round(v):""}
            />
          ) : <Empty label="Not enough data for weekly heatmap."/>}
        </Panel>
      </div>

      {/* Project × Team matrix */}
      <div style={{ marginTop:14 }}>
        <Panel title="Project participation matrix" hint="Hours per person per project" accent="var(--teal)">
          {projects.length>0 ? (
            <Heatmap
              labelCol="Project"
              rows={projects}
              cols={active.map((u)=>u.name.split(" ")[0])}
              getVal={(proj, firstName)=>{
                const u = active.find((x)=>x.name.split(" ")[0]===firstName);
                return u ? projVal(u.name, proj) : 0;
              }}
              getColor={(v)=>tealHeatScale(v, maxProjVal)}
              formatVal={(v)=>v>0?Math.round(v):""}
            />
          ) : <Empty label="No project data."/>}
        </Panel>
      </div>

      {/* Per-person deep dive */}
      <div style={{ marginTop:14 }}>
        <Panel title="Per-person scoreboard" hint="Tap a row for full profile" accent="var(--amber)">
          <div className="dsr-scroll" style={{ overflowX:"auto" }}>
            <table style={{ width:"100%",borderCollapse:"collapse",fontSize:12 }}>
              <thead><tr style={{ textAlign:"left",color:"var(--muted)" }}>
                {["Person","Hours","VA%","Complete","Accuracy","Projects","Days",""].map((h,i)=>(
                  <th key={i} style={{ padding:"7px 8px",fontWeight:600,fontSize:9.5,letterSpacing:".1em",textTransform:"uppercase",whiteSpace:"nowrap" }}>{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {scores.map(({u,s})=>(
                  <tr key={u.id} onClick={()=>setDrillEmp(u)} style={{ borderTop:"1px solid var(--line)",cursor:"pointer" }} className="tbl-row">
                    <td style={{ padding:"9px 8px",display:"flex",alignItems:"center",gap:8 }}>
                      <Avatar name={u.name} size={22} color={u.role==="pm"?"var(--teal)":"var(--amber)"}/>
                      <div>
                        <div style={{ fontWeight:600 }}>{u.name}</div>
                        <div style={{ fontSize:10,color:"var(--muted)" }}>{u.entity}{u.role==="pm"?" · PM":""}</div>
                      </div>
                    </td>
                    <td style={{ padding:"9px 8px" }} className="mono">{s.raw.ownH.toFixed(0)}h</td>
                    <td style={{ padding:"9px 8px" }}><MiniBar value={s.vaFocus} color="var(--ok)" w={60}/> <span className="mono" style={{ fontSize:10.5,marginLeft:5 }}>{s.vaFocus}%</span></td>
                    <td style={{ padding:"9px 8px" }}><MiniBar value={s.completion} color="var(--info)" w={60}/> <span className="mono" style={{ fontSize:10.5,marginLeft:5 }}>{s.completion}%</span></td>
                    <td style={{ padding:"9px 8px" }}><MiniBar value={s.accuracy} color="var(--amber)" w={60}/> <span className="mono" style={{ fontSize:10.5,marginLeft:5 }}>{s.accuracy}%</span></td>
                    <td style={{ padding:"9px 8px" }} className="mono">{s.raw.projs}</td>
                    <td style={{ padding:"9px 8px" }} className="mono">{s.raw.days}</td>
                    <td style={{ padding:"9px 8px",color:"var(--muted)" }}><ArrowRight size={13}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>

      {/* Employee drill-down drawer */}
      <DetailDrawer open={!!drillEmp} onClose={()=>setDrillEmp(null)}
        kicker="Employee profile" title={drillEmp?.name||""} accent="var(--amber)">
        {drillEmp && <EmployeeDetail user={drillEmp} entries={entries} allEntries={entries}/>}
      </DetailDrawer>
    </div>
  );
}

/* ============================================================================
   PART 6 — LEAVE MANAGEMENT — apply, approve, calendar, balances
   ============================================================================ */

const LeaveStatusChip = ({ s }) => {
  const c = s==="Approved"?"var(--ok)":s==="Pending"?"var(--warn)":s==="Rejected"?"var(--bad)":"var(--muted)";
  return <Chip color={c}><Dot c={c}/>{s}</Chip>;
};
const LeaveTypeChip = ({ name, code }) => {
  const t = LEAVE_TYPE_BY_NAME[name];
  if (!t) return <Chip>{name||code}</Chip>;
  return <Chip color={t.color}><span style={{ fontSize:11 }}>{t.icon}</span> {name}</Chip>;
};

/* ---- BALANCE CARDS ---- */
function BalanceCards({ user, leaves, onApply }) {
  const bal = computeBalance(user, leaves);
  return (
    <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:12,marginBottom:18 }}>
      {LEAVE_TYPES.filter((t)=>!t.earned || bal[t.name].taken>0).map((t)=>{
        const b = bal[t.name];
        const remaining = t.earned ? b.taken : Math.max(0, t.annual - b.taken - b.pending);
        const pct = t.earned ? 0 : Math.min(100, ((b.taken+b.pending)/t.annual)*100);
        return (
          <div key={t.name} className="card card-grain" style={{ padding:"14px 15px",borderLeft:`3px solid ${t.color}` }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8 }}>
              <span className="upper" style={{ fontSize:9.5,color:"var(--muted)" }}>{t.name}</span>
              <span style={{ fontSize:18 }}>{t.icon}</span>
            </div>
            <div className="kvi" style={{ fontSize:26,lineHeight:1,color:t.color }}>{remaining}</div>
            <div style={{ fontSize:11,color:"var(--ink2)",marginTop:5 }}>
              {t.earned ? <>{b.taken} earned · used</> : <>of {t.annual} · {b.taken} taken{b.pending>0?` · ${b.pending} pending`:""}</>}
            </div>
            {!t.earned && (
              <div style={{ height:5,background:"var(--bg2)",borderRadius:3,marginTop:9,overflow:"hidden" }}>
                <div style={{ height:"100%",width:`${pct}%`,background:t.color,opacity:.85,borderRadius:3,animation:"growW .8s ease backwards" }}/>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ---- APPLY-FOR-LEAVE DRAWER ---- */
function LeaveApplyDrawer({ open, onClose, onSave, currentUser, leaves, holidays, allLeaves, access }) {
  const blank = { type:"Casual Leave", startDate:todayISO(), endDate:todayISO(), reason:"", halfDay:false };
  const [f, setF] = useState(blank);
  useEffect(()=>{ if(open) setF(blank); },[open]); // reset on open
  if (!open) return null;

  const holidaySet = new Set(holidays.map((h)=>h.date));
  const days = workingDays(f.startDate, f.endDate, holidaySet);
  const t = LEAVE_TYPE_BY_NAME[f.type];
  const bal = computeBalance(currentUser, leaves);
  const b = bal[f.type];
  const remainingAfter = t.earned ? null : Math.max(0, t.annual - b.taken - b.pending - days);
  const willOverdraw = !t.earned && days > (t.annual - b.taken - b.pending);

  // Conflict: teammates from same projects already on approved leave during this range
  const myProjects = new Set();
  // get my project list from entries (DSR data)
  // we don't have entries here directly; but PM-style scoping: if I share a project with someone
  // we need entries — pass via access? simpler: from allLeaves + project info isn't here.
  // For now compute conflicts as: other approved leaves overlapping my range, regardless of project.
  const range = eachDate(f.startDate, f.endDate);
  const conflicts = (allLeaves||[]).filter((l)=>
    l.status==="Approved" && l.employeeId!==currentUser.id &&
    range.some((d)=> leaveSpansDate(l,d))
  ).slice(0,5);

  const datesInRange = eachDate(f.startDate, f.endDate);
  const weekendsInRange = datesInRange.filter(isWeekend).length;
  const holidaysInRange = datesInRange.filter((d)=>holidaySet.has(d)).length;

  const valid = f.startDate && f.endDate && f.endDate>=f.startDate && days>0 && (f.reason.trim().length>0);
  const save = ()=>{
    const leave = {
      employeeId: currentUser.id, type:f.type, code:t.code,
      startDate:f.startDate, endDate:f.endDate, days,
      reason:f.reason.trim(), status:"Pending",
      appliedOn: todayISO(), approverId:null, approverNote:"",
      decidedOn:null, halfDay:f.halfDay,
    };
    onSave(leave); onClose();
  };

  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:65,background:"rgba(8,7,5,.62)",backdropFilter:"blur(3px)",display:"flex",justifyContent:"flex-end" }}>
      <div onClick={(e)=>e.stopPropagation()} className="dsr-scroll" style={{ width:"min(560px,100%)",height:"100%",background:"var(--bg2)",borderLeft:"1px solid var(--line)",overflowY:"auto",animation:"fadeUp .3s ease" }}>
        <div style={{ padding:"20px 24px",borderBottom:"1px solid var(--line)",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,background:"var(--bg2)",zIndex:2 }}>
          <div>
            <div className="upper" style={{ fontSize:9.5,color:"var(--amber)" }}>Time off</div>
            <div className="serif" style={{ fontSize:22,fontWeight:600,marginTop:2 }}>Apply for leave</div>
          </div>
          <button className="btn ghost sm" onClick={onClose}><X size={16}/></button>
        </div>

        <div style={{ padding:"20px 24px",display:"flex",flexDirection:"column",gap:16 }}>
          <Field label="Leave type">
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(135px,1fr))",gap:8 }}>
              {LEAVE_TYPES.map((lt)=>{
                const on = f.type===lt.name;
                const lb = bal[lt.name];
                const rem = lt.earned ? lb.taken : Math.max(0, lt.annual - lb.taken - lb.pending);
                return (
                  <button key={lt.name} onClick={()=>setF({...f,type:lt.name})} style={{
                    padding:"10px 11px",borderRadius:9,cursor:"pointer",textAlign:"left",
                    border:on?`1.5px solid ${lt.color}`:"1px solid var(--line)",
                    background:on?`${lt.color}15`:"var(--panel)",
                    color:"var(--ink)",fontFamily:"var(--sans)",transition:"all .15s",
                  }}>
                    <div style={{ display:"flex",alignItems:"center",gap:6,marginBottom:3 }}>
                      <span style={{ fontSize:14 }}>{lt.icon}</span>
                      <span style={{ fontSize:12,fontWeight:600 }}>{lt.name}</span>
                    </div>
                    <div className="mono" style={{ fontSize:10,color:"var(--muted)" }}>
                      {lt.earned ? `${lb.taken} earned` : `${rem} of ${lt.annual} left`}
                    </div>
                  </button>
                );
              })}
            </div>
          </Field>

          <Row>
            <Field label="Start date"><input type="date" value={f.startDate} onChange={(e)=>{const v=e.target.value; setF((p)=>({...p,startDate:v,endDate:p.endDate<v?v:p.endDate}));}}/></Field>
            <Field label="End date"><input type="date" min={f.startDate} value={f.endDate} onChange={(e)=>setF({...f,endDate:e.target.value})}/></Field>
          </Row>

          {/* Day-count summary card */}
          <div className="card" style={{ padding:13,background:"var(--panel)",borderColor:days>0?"var(--line)":"#5a3530" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:8 }}>
              <div>
                <div className="upper" style={{ fontSize:9,color:"var(--muted)" }}>Working days requested</div>
                <div className="kvi" style={{ fontSize:28,color:days>0?t.color:"var(--bad)",lineHeight:1,marginTop:3 }}>{days}</div>
              </div>
              {!t.earned && remainingAfter!==null && (
                <div style={{ textAlign:"right" }}>
                  <div className="upper" style={{ fontSize:9,color:"var(--muted)" }}>Balance after</div>
                  <div className="kvi" style={{ fontSize:20,color:willOverdraw?"var(--bad)":"var(--ok)",lineHeight:1,marginTop:3 }}>{remainingAfter}</div>
                </div>
              )}
            </div>
            <div style={{ fontSize:11,color:"var(--muted)",display:"flex",gap:14,flexWrap:"wrap" }}>
              <span>{datesInRange.length} calendar day{datesInRange.length!==1?"s":""}</span>
              {weekendsInRange>0 && <span>· {weekendsInRange} weekend{weekendsInRange!==1?"s":""} skipped</span>}
              {holidaysInRange>0 && <span>· {holidaysInRange} holiday{holidaysInRange!==1?"s":""} skipped</span>}
            </div>
            {willOverdraw && (
              <div style={{ marginTop:10,padding:"8px 10px",background:"rgba(212,104,78,.1)",borderRadius:6,fontSize:11.5,color:"var(--bad)",display:"flex",gap:7,alignItems:"flex-start" }}>
                <AlertTriangle size={13} style={{ marginTop:1 }}/>
                <span>This request exceeds your {t.name} balance. It may be approved as Unpaid or require LOP adjustment.</span>
              </div>
            )}
          </div>

          {/* Conflicts */}
          {conflicts.length>0 && (
            <div className="card" style={{ padding:12,background:"rgba(224,168,60,.07)",borderColor:"#5a4a26" }}>
              <div style={{ display:"flex",alignItems:"center",gap:7,fontSize:11.5,color:"var(--warn)",fontWeight:600,marginBottom:8 }}>
                <Info size={13}/>{conflicts.length} colleague{conflicts.length!==1?"s are":" is"} also off during this range
              </div>
              <div style={{ display:"flex",flexDirection:"column",gap:5,fontSize:11.5 }}>
                {conflicts.map((l)=>{
                  const u = access?.usersById?.[l.employeeId];
                  return <div key={l.id} style={{ display:"flex",alignItems:"center",gap:8,color:"var(--ink2)" }}>
                    {u && <Avatar name={u.name} size={16}/>}
                    <span style={{ flex:1 }}>{u?.name||"?"}</span>
                    <span className="mono" style={{ fontSize:10,color:"var(--muted)" }}>{fmtDate(l.startDate)}{l.startDate!==l.endDate?` – ${fmtDate(l.endDate)}`:""}</span>
                  </div>;
                })}
              </div>
            </div>
          )}

          <Field label="Reason">
            <textarea rows={3} placeholder="A brief note for your approver…" value={f.reason} onChange={(e)=>setF({...f,reason:e.target.value})}/>
            <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginTop:6 }}>
              {["Family function","Personal work","Medical","Travel","Vacation"].map((r)=>(
                <button key={r} className="btn ghost sm" style={{ padding:"3px 9px",fontSize:10.5 }} onClick={()=>setF({...f,reason:r})}>{r}</button>
              ))}
            </div>
          </Field>

          <div style={{ display:"flex",alignItems:"center",gap:10 }}>
            <input type="checkbox" id="halfday" checked={!!f.halfDay} onChange={(e)=>setF({...f,halfDay:e.target.checked})} style={{ width:16,height:16 }}/>
            <label htmlFor="halfday" style={{ fontSize:12.5,color:"var(--ink2)",margin:0,textTransform:"none",letterSpacing:0,cursor:"pointer" }}>Half-day request (counts as 0.5)</label>
          </div>
        </div>

        <div style={{ padding:"16px 24px",borderTop:"1px solid var(--line)",display:"flex",gap:10,justifyContent:"flex-end",position:"sticky",bottom:0,background:"var(--bg2)" }}>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={!valid} onClick={save} style={{ opacity:valid?1:.5 }}>
            <Check size={15}/> Submit for approval
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---- LEAVE CARD — single leave row, with optional approve/reject actions ---- */
function LeaveCard({ leave, owner, access, onApprove, onReject, onCancel }) {
  const [showNote, setShowNote] = useState(false);
  const [note, setNote] = useState("");
  const t = LEAVE_TYPE_BY_NAME[leave.type];
  const canApprove = access.canApproveLeave(leave);
  const canCancel = access.canCancelLeave(leave);
  return (
    <div className="card" style={{ padding:"13px 15px",borderLeft:`3px solid ${t?.color||"var(--muted)"}`,position:"relative" }}>
      <div style={{ display:"flex",alignItems:"flex-start",gap:12,flexWrap:"wrap" }}>
        <div style={{ flex:1,minWidth:0 }}>
          <div style={{ display:"flex",gap:8,alignItems:"center",flexWrap:"wrap",marginBottom:5 }}>
            {owner && <Chip><Avatar name={owner.name} size={15}/>{owner.name}</Chip>}
            <LeaveTypeChip name={leave.type} code={leave.code}/>
            <LeaveStatusChip s={leave.status}/>
            {leave.halfDay && <Chip color="var(--muted)">Half day</Chip>}
          </div>
          <div style={{ fontSize:13,color:"var(--ink)",fontWeight:500,marginBottom:4 }}>
            {fmtDate(leave.startDate)}{leave.startDate!==leave.endDate ? ` – ${fmtDate(leave.endDate)}` : ""}
            <span style={{ color:"var(--muted)",fontWeight:400,marginLeft:8 }} className="mono">{leave.days} day{leave.days!==1?"s":""}</span>
          </div>
          {leave.reason && <div style={{ fontSize:12,color:"var(--ink2)",fontStyle:"italic" }}>"{leave.reason}"</div>}
          {leave.approverNote && (
            <div style={{ fontSize:11.5,color:"var(--muted)",marginTop:5,paddingLeft:10,borderLeft:"2px solid var(--line)" }}>
              <b style={{ color:"var(--ink2)" }}>Approver note:</b> {leave.approverNote}
            </div>
          )}
          <div className="mono" style={{ fontSize:10,color:"var(--muted)",marginTop:6 }}>
            Applied {fmtDate(leave.appliedOn)}
            {leave.decidedOn && ` · Decided ${fmtDate(leave.decidedOn)}`}
          </div>
        </div>
        {(canApprove || canCancel) && (
          <div style={{ display:"flex",gap:6,flexDirection:"column" }}>
            {canApprove && (
              <>
                {!showNote ? (
                  <button className="btn primary sm" onClick={()=>onApprove(leave.id,"")}><Check size={13}/>Approve</button>
                ) : null}
                <button className="btn sm" style={{ color:"var(--bad)" }} onClick={()=>setShowNote((v)=>!v)}>
                  <X size={13}/>{showNote?"Hide":"Reject"}
                </button>
              </>
            )}
            {canCancel && leave.status==="Pending" && <button className="btn sm" onClick={()=>onCancel(leave.id)}><Trash2 size={13}/>Withdraw</button>}
          </div>
        )}
      </div>
      {showNote && canApprove && (
        <div style={{ marginTop:10,paddingTop:10,borderTop:"1px solid var(--line)",display:"flex",gap:8 }}>
          <input value={note} onChange={(e)=>setNote(e.target.value)} placeholder="Reason for rejection (optional)" style={{ flex:1 }}/>
          <button className="btn sm" style={{ color:"var(--bad)" }} onClick={()=>{ onReject(leave.id,note); setShowNote(false); setNote(""); }}>Confirm rejection</button>
        </div>
      )}
    </div>
  );
}

/* ---- LEAVE CALENDAR — month grid showing leaves + holidays color-coded ---- */
function LeaveCalendar({ leaves, holidays, usersById, accentEmployee, onPickDay }) {
  const [month, setMonth] = useState(()=> todayISO().slice(0,7));
  const [y,mo] = month.split("-").map(Number);
  const firstDay = new Date(y, mo-1, 1);
  const lastDay = new Date(y, mo, 0);
  const startWeekday = (firstDay.getDay()+6)%7; // Monday=0
  const totalCells = Math.ceil((startWeekday + lastDay.getDate())/7)*7;

  const holidayMap = Object.fromEntries(holidays.map((h)=>[h.date,h]));
  const approved = leaves.filter((l)=>l.status==="Approved");
  // Group approved by date
  const byDay = {};
  approved.forEach((l)=>{
    eachDate(l.startDate,l.endDate).forEach((d)=>{
      if (!byDay[d]) byDay[d]=[];
      byDay[d].push(l);
    });
  });

  const navMonth = (delta)=>{
    const d = new Date(y, mo-1+delta, 1);
    setMonth(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}`);
  };
  const monthLabel = new Date(y, mo-1, 1).toLocaleDateString("en-GB",{month:"long",year:"numeric"});

  const dayNames = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  return (
    <div className="card card-grain" style={{ padding:"16px 18px" }}>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14 }}>
        <h3 style={{ fontSize:16,fontWeight:600,margin:0 }} className="serif">{monthLabel}</h3>
        <div style={{ display:"flex",gap:6 }}>
          <button className="btn ghost sm" onClick={()=>navMonth(-1)}>‹ Prev</button>
          <button className="btn ghost sm" onClick={()=>setMonth(todayISO().slice(0,7))}>Today</button>
          <button className="btn ghost sm" onClick={()=>navMonth(1)}>Next ›</button>
        </div>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4,marginBottom:6 }}>
        {dayNames.map((d)=><div key={d} className="upper" style={{ fontSize:9.5,color:"var(--muted)",textAlign:"center",padding:"4px 0" }}>{d}</div>)}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4 }}>
        {Array.from({length:totalCells},(_,i)=>{
          const dayN = i - startWeekday + 1;
          if (dayN<1 || dayN>lastDay.getDate()) return <div key={i} style={{ minHeight:62 }}/>;
          const iso = `${y}-${String(mo).padStart(2,"0")}-${String(dayN).padStart(2,"0")}`;
          const isToday = iso === todayISO();
          const isWk = isWeekend(iso);
          const hol = holidayMap[iso];
          const dayLeaves = byDay[iso] || [];
          return (
            <div key={i} onClick={()=>onPickDay && onPickDay(iso, dayLeaves)} style={{
              minHeight:62,padding:"5px 6px",borderRadius:7,
              background: hol?"rgba(155,123,212,.12)":isWk?"var(--bg2)":"var(--panel)",
              border: isToday?"1.5px solid var(--amber)":"1px solid var(--line)",
              position:"relative",overflow:"hidden",cursor:onPickDay?"pointer":"default",
              transition:"transform .12s",
            }}>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:3 }}>
                <span className="mono" style={{ fontSize:10.5,color:isToday?"var(--amber)":hol?"#9b7bd4":"var(--ink2)",fontWeight:isToday?700:500 }}>{dayN}</span>
                {hol && <span style={{ fontSize:9 }}>🎉</span>}
              </div>
              {hol && <div style={{ fontSize:9,color:"#b599e5",lineHeight:1.2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{hol.name}</div>}
              {dayLeaves.slice(0,3).map((l,j)=>{
                const u = usersById?.[l.employeeId];
                const t = LEAVE_TYPE_BY_NAME[l.type];
                const isAccent = accentEmployee && l.employeeId===accentEmployee;
                return (
                  <div key={j} title={`${u?.name||"?"} · ${l.type}`} style={{
                    background:`${t?.color}30`,borderLeft:`2px solid ${t?.color}`,
                    padding:"1px 4px",borderRadius:3,marginTop:2,fontSize:9.5,
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",
                    color:isAccent?"var(--ink)":"var(--ink2)",fontWeight:isAccent?700:400,
                  }}>{u?.name?.split(" ")[0]||"?"}</div>
                );
              })}
              {dayLeaves.length>3 && <div style={{ fontSize:9,color:"var(--muted)",marginTop:1 }}>+{dayLeaves.length-3} more</div>}
            </div>
          );
        })}
      </div>
      <div style={{ display:"flex",gap:14,marginTop:12,flexWrap:"wrap",fontSize:10.5,color:"var(--muted)" }}>
        {LEAVE_TYPES.slice(0,4).map((t)=>(
          <span key={t.name} style={{ display:"flex",alignItems:"center",gap:5 }}>
            <span style={{ width:10,height:10,borderRadius:2,background:`${t.color}50`,borderLeft:`2px solid ${t.color}` }}/>{t.name}
          </span>
        ))}
        <span style={{ display:"flex",alignItems:"center",gap:5 }}>
          <span style={{ width:10,height:10,borderRadius:2,background:"rgba(155,123,212,.2)" }}/>Holiday
        </span>
      </div>
    </div>
  );
}

/* ---- MAIN LEAVE VIEW with tabs ---- */
function LeaveView({ state, dispatch, access }) {
  const [tab, setTab] = useState("dashboard");
  const [applyOpen, setApplyOpen] = useState(false);
  const cu = access.currentUser;
  const allLeaves = state.leaves || [];
  const visibleLeaves = access.visibleLeaves();
  const myLeaves = access.myLeaves();
  const pending = access.pendingForMe();
  const usersById = access.usersById;

  // Who's out today / this week
  const today = todayISO();
  const outToday = visibleLeaves.filter((l)=> l.status==="Approved" && leaveSpansDate(l, today));
  const upcomingMine = myLeaves.filter((l)=> l.status!=="Cancelled" && l.endDate>=today).sort((a,b)=>a.startDate.localeCompare(b.startDate));
  const upcomingHolidays = state.holidays.filter((h)=>h.date>=today).slice(0,5);

  const baseTabs = [["dashboard","My leave",ListChecks]];
  if (access.isPM||access.isAdmin) baseTabs.push(["approvals","Approvals",Check,pending.length]);
  baseTabs.push(["calendar","Calendar",CalendarDays]);
  baseTabs.push(["holidays","Holidays",Award]);

  const onApply = (leave)=> dispatch({type:"ADD_LEAVE",leave});
  const onApprove = (id, note)=> dispatch({type:"UPDATE_LEAVE",id,patch:{status:"Approved",approverId:cu.id,approverNote:note||"",decidedOn:todayISO()}});
  const onReject  = (id, note)=> dispatch({type:"UPDATE_LEAVE",id,patch:{status:"Rejected",approverId:cu.id,approverNote:note||"",decidedOn:todayISO()}});
  const onCancel  = (id)=> dispatch({type:"UPDATE_LEAVE",id,patch:{status:"Cancelled",decidedOn:todayISO()}});

  return (
    <div className="stagger">
      <PageHead kicker="Time off" title="Leave management">
        <button className="btn primary" onClick={()=>setApplyOpen(true)}><Plus size={15}/>Apply for leave</button>
      </PageHead>

      {/* Tabs */}
      <div style={{ display:"flex",gap:6,marginBottom:18,flexWrap:"wrap",borderBottom:"1px solid var(--line)",paddingBottom:4 }}>
        {baseTabs.map(([k,l,Icon,badge])=>(
          <button key={k} onClick={()=>setTab(k)} style={{
            display:"flex",alignItems:"center",gap:7,padding:"8px 13px",
            background:tab===k?"var(--panel2)":"transparent",
            color:tab===k?"var(--ink)":"var(--muted)",
            border:"1px solid",borderColor:tab===k?"var(--line)":"transparent",
            borderBottom:tab===k?"1px solid var(--bg2)":"1px solid transparent",
            borderRadius:"8px 8px 0 0",cursor:"pointer",fontSize:13,fontWeight:600,
            marginBottom:-5,transition:"all .15s",fontFamily:"var(--sans)",
          }}>
            <Icon size={14}/>{l}
            {typeof badge==="number" && badge>0 && (
              <span style={{ fontSize:10,fontWeight:700,padding:"1px 7px",borderRadius:9,background:"var(--bad)",color:"#fff" }}>{badge}</span>
            )}
          </button>
        ))}
      </div>

      {/* === DASHBOARD === */}
      {tab==="dashboard" && (
        <div>
          <BalanceCards user={cu} leaves={allLeaves} onApply={()=>setApplyOpen(true)}/>

          <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:14,marginBottom:14 }}>
            <Panel title="My upcoming leaves" hint={`${upcomingMine.length} planned`} accent="var(--amber)">
              {upcomingMine.length===0 ? <Empty label="No upcoming leaves."/> : (
                <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                  {upcomingMine.slice(0,4).map((l)=>(
                    <LeaveCard key={l.id} leave={l} access={access} onApprove={onApprove} onReject={onReject} onCancel={onCancel}/>
                  ))}
                </div>
              )}
            </Panel>

            <Panel title={access.isAdmin||access.isPM?"Who's out — today":"Colleagues off today"} hint={outToday.length===0?"all clear":`${outToday.length} out`} accent="var(--teal)">
              {outToday.length===0 ? <div style={{ fontSize:12,color:"var(--ok)",display:"flex",alignItems:"center",gap:8 }}><Check size={15}/>Everyone's in today.</div> : (
                <div style={{ display:"flex",flexDirection:"column",gap:8 }}>
                  {outToday.map((l)=>{
                    const u = usersById[l.employeeId];
                    return (
                      <div key={l.id} style={{ display:"flex",alignItems:"center",gap:9,fontSize:12.5 }}>
                        <Avatar name={u?.name||"?"} size={26}/>
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:600 }}>{u?.name}</div>
                          <div style={{ fontSize:10.5,color:"var(--muted)" }}>back {fmtDate(new Date(new Date(l.endDate+"T00:00:00").getTime()+86400000).toISOString().slice(0,10))}</div>
                        </div>
                        <LeaveTypeChip name={l.type}/>
                      </div>
                    );
                  })}
                </div>
              )}
            </Panel>

            <Panel title="Upcoming holidays" hint={`Next ${upcomingHolidays.length}`} accent="#9b7bd4">
              {upcomingHolidays.length===0 ? <Empty label="No upcoming holidays."/> : (
                <div style={{ display:"flex",flexDirection:"column",gap:7 }}>
                  {upcomingHolidays.map((h)=>{
                    const d = new Date(h.date+"T00:00:00");
                    const days = Math.ceil((d - new Date(today+"T00:00:00"))/86400000);
                    return (
                      <div key={h.date} style={{ display:"flex",alignItems:"center",gap:10,padding:"7px 9px",background:"rgba(155,123,212,.07)",borderRadius:6,borderLeft:"3px solid #9b7bd4" }}>
                        <div style={{ textAlign:"center",minWidth:38 }}>
                          <div className="kvi" style={{ fontSize:18,color:"#b599e5",lineHeight:1 }}>{d.getDate()}</div>
                          <div className="upper" style={{ fontSize:8.5,color:"var(--muted)" }}>{d.toLocaleDateString("en-GB",{month:"short"})}</div>
                        </div>
                        <div style={{ flex:1,fontSize:12.5,fontWeight:600 }}>{h.name}</div>
                        <span className="mono" style={{ fontSize:10,color:"var(--muted)" }}>{days===0?"today":days===1?"tomorrow":`in ${days}d`}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </Panel>
          </div>

          <Panel title="My leave history" hint={`${myLeaves.length} total`} accent="var(--amber)">
            {myLeaves.length===0 ? <Empty label="You haven't applied for leave yet."/> : (
              <div style={{ display:"flex",flexDirection:"column",gap:9 }}>
                {[...myLeaves].sort((a,b)=>b.startDate.localeCompare(a.startDate)).slice(0,15).map((l)=>(
                  <LeaveCard key={l.id} leave={l} access={access} onApprove={onApprove} onReject={onReject} onCancel={onCancel}/>
                ))}
              </div>
            )}
          </Panel>
        </div>
      )}

      {/* === APPROVALS === */}
      {tab==="approvals" && (access.isPM||access.isAdmin) && (
        <div>
          <div style={{ display:"flex",gap:12,flexWrap:"wrap",marginBottom:14 }}>
            <Stat icon={Clock} label="Pending" value={pending.length} sub={pending.length===0?"all caught up":"awaiting your decision"} accent="var(--warn)"/>
            <Stat icon={Check} label="Approved (last 30d)" value={visibleLeaves.filter((l)=>l.status==="Approved"&&l.decidedOn>=new Date(Date.now()-30*86400000).toISOString().slice(0,10)).length} accent="var(--ok)"/>
            <Stat icon={X} label="Rejected (last 30d)" value={visibleLeaves.filter((l)=>l.status==="Rejected"&&l.decidedOn>=new Date(Date.now()-30*86400000).toISOString().slice(0,10)).length} accent="var(--bad)"/>
            <Stat icon={Users2} label="In scope" value={new Set(visibleLeaves.map((l)=>l.employeeId)).size} accent="var(--teal)"/>
          </div>

          <Panel title="Pending requests" hint={pending.length===0?"all caught up":`${pending.length} need decision`} accent="var(--warn)">
            {pending.length===0 ? (
              <div style={{ fontSize:13,color:"var(--ok)",display:"flex",alignItems:"center",gap:8,padding:"8px 0" }}><Check size={16}/>No pending requests right now.</div>
            ) : (
              <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
                {pending.map((l)=>(
                  <LeaveCard key={l.id} leave={l} owner={usersById[l.employeeId]} access={access} onApprove={onApprove} onReject={onReject} onCancel={onCancel}/>
                ))}
              </div>
            )}
          </Panel>

          <div style={{ marginTop:14 }}>
            <Panel title="Recent decisions" hint="Last 10 in scope">
              {(()=>{ const recent=visibleLeaves.filter((l)=>l.status==="Approved"||l.status==="Rejected").sort((a,b)=>(b.decidedOn||"").localeCompare(a.decidedOn||"")).slice(0,10);
                return recent.length===0 ? <Empty label="No recent decisions."/> : <div style={{ display:"flex",flexDirection:"column",gap:9 }}>
                  {recent.map((l)=><LeaveCard key={l.id} leave={l} owner={usersById[l.employeeId]} access={access} onApprove={onApprove} onReject={onReject} onCancel={onCancel}/>)}
                </div>;
              })()}
            </Panel>
          </div>
        </div>
      )}

      {/* === CALENDAR === */}
      {tab==="calendar" && (
        <div>
          <div style={{ fontSize:11.5,color:"var(--muted)",marginBottom:12,display:"flex",alignItems:"center",gap:8 }}>
            <Info size={13} style={{ color:"var(--teal)" }}/>
            {access.isAdmin?"Showing the entire organization.":access.isPM?"Showing your scoped team.":"Showing your colleagues so you can plan around them."}
          </div>
          <LeaveCalendar leaves={visibleLeaves} holidays={state.holidays} usersById={usersById} accentEmployee={cu.id}/>
        </div>
      )}

      {/* === HOLIDAYS === */}
      {tab==="holidays" && (
        <div>
          <Panel title="2026 holiday calendar" hint={`${state.holidays.length} declared`} accent="#9b7bd4">
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:10 }}>
              {[...state.holidays].sort((a,b)=>a.date.localeCompare(b.date)).map((h)=>{
                const d = new Date(h.date+"T00:00:00");
                const passed = h.date < today;
                return (
                  <div key={h.date} style={{ padding:"11px 13px",background:passed?"var(--bg2)":"rgba(155,123,212,.07)",borderRadius:8,borderLeft:"3px solid #9b7bd4",opacity:passed?.55:1,display:"flex",alignItems:"center",gap:11 }}>
                    <div style={{ textAlign:"center",minWidth:42 }}>
                      <div className="kvi" style={{ fontSize:20,color:"#b599e5",lineHeight:1 }}>{d.getDate()}</div>
                      <div className="upper" style={{ fontSize:8.5,color:"var(--muted)",marginTop:2 }}>{d.toLocaleDateString("en-GB",{month:"short"})}</div>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13,fontWeight:600 }}>{h.name}</div>
                      <div className="mono" style={{ fontSize:10,color:"var(--muted)",marginTop:2 }}>{d.toLocaleDateString("en-GB",{weekday:"long"})}</div>
                    </div>
                    {passed && <Chip color="var(--muted)">Past</Chip>}
                  </div>
                );
              })}
            </div>
          </Panel>
          {access.isAdmin && (
            <div style={{ marginTop:14,fontSize:11.5,color:"var(--muted)",fontStyle:"italic" }}>
              Holiday management editor would live here for admins.
            </div>
          )}
        </div>
      )}

      <LeaveApplyDrawer open={applyOpen} onClose={()=>setApplyOpen(false)} onSave={onApply}
        currentUser={cu} leaves={allLeaves} holidays={state.holidays} allLeaves={allLeaves} access={access}/>
    </div>
  );
}

function AdminView({ state, dispatch, access }) {
  const [tab, setTab] = useState("users");
  const [editUser, setEditUser] = useState(null);
  const tabs = [["users","Users & roles"],["assign","PM project assignments"],["mapping","VA/NVA mapping"]];
  return (
    <div className="stagger">
      <PageHead kicker="Administration" title="Admin console"/>
      <div style={{ display:"flex",gap:8,marginBottom:18,flexWrap:"wrap" }}>
        {tabs.map(([k,l])=><button key={k} className={`btn ${tab===k?"primary":"ghost"}`} onClick={()=>setTab(k)}>{l}</button>)}
      </div>

      {tab==="users" && (
        <Panel title="All users" hint="Deactivate preserves history">
          <div style={{ display:"flex",flexDirection:"column",gap:2 }}>
            {state.users.map((u)=>(
              <div key={u.id} style={{ display:"flex",alignItems:"center",gap:12,padding:"10px 4px",borderBottom:"1px solid var(--line)",opacity:u.active?1:.45 }}>
                <Avatar name={u.name} size={32} color={u.role==="admin"?"var(--bad)":u.role==="pm"?"var(--teal)":"var(--amber)"}/>
                <div style={{ flex:1,minWidth:120 }}>
                  <div style={{ fontSize:13.5,fontWeight:600 }}>{u.name}</div>
                  <div style={{ fontSize:11,color:"var(--muted)" }}>{u.entity} · {u.billingCycle}</div>
                </div>
                <Chip color={u.role==="admin"?"var(--bad)":u.role==="pm"?"var(--teal)":"var(--amber)"} style={{ textTransform:"uppercase" }}>{u.role}</Chip>
                <button className="btn sm" onClick={()=>setEditUser(u)}><Settings2 size={12}/>Edit</button>
                <button className="btn sm" onClick={()=>dispatch({type:"UPDATE_USER",id:u.id,patch:{active:!u.active}})} style={{ color:u.active?"var(--bad)":"var(--ok)" }}>
                  {u.active?"Deactivate":"Reactivate"}</button>
              </div>
            ))}
          </div>
          <button className="btn primary sm" style={{ marginTop:14 }} onClick={()=>setEditUser({ name:"",role:"employee",entity:"Synexa",billingCycle:"April 2026",active:true,projects:[],_new:true })}>
            <Plus size={13}/>Add user</button>
        </Panel>
      )}

      {tab==="assign" && (
        <Panel title="Project managers → assigned projects" hint="Drives PM visibility scope">
          <div style={{ fontSize:11.5,color:"var(--muted)",marginBottom:14,display:"flex",gap:8,alignItems:"center" }}>
            <Info size={14} style={{ color:"var(--teal)" }}/>A PM only sees employees & entries on these projects.</div>
          {state.users.filter((u)=>u.role==="pm").map((u)=>(
            <div key={u.id} style={{ padding:"12px 0",borderBottom:"1px solid var(--line)" }}>
              <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:9 }}>
                <Avatar name={u.name} size={28} color="var(--teal)"/><b style={{ fontSize:13.5 }}>{u.name}</b></div>
              <div style={{ display:"flex",gap:7,flexWrap:"wrap" }}>
                {PROJECTS.map((p)=>{
                  const on=u.projects.includes(p);
                  return <button key={p} className="chip" onClick={()=>{
                    const np=on?u.projects.filter((x)=>x!==p):[...u.projects,p];
                    dispatch({type:"UPDATE_USER",id:u.id,patch:{projects:np}});
                  }} style={{ cursor:"pointer",color:on?"#1a1812":"var(--ink2)",
                    background:on?"var(--teal)":"var(--bg2)",borderColor:on?"var(--teal)":"var(--line)" }}>
                    {on&&<Check size={11}/>}{p}</button>;
                })}
              </div>
            </div>
          ))}
        </Panel>
      )}

      {tab==="mapping" && (
        <Panel title="Task Type → Domain → VA/NVA" hint="Edits affect future entries only">
          <div className="card" style={{ padding:11,marginBottom:14,fontSize:11.5,color:"var(--warn)",background:"rgba(224,168,60,.07)",borderColor:"#5a4a26",display:"flex",gap:8 }}>
            <AlertTriangle size={15} style={{ flexShrink:0 }}/>
            Each entry stores its classification at save time, so historical reports stay stable. Changing the map here would only reclassify <b style={{color:"var(--ink)"}}>future</b> entries.</div>
          <div className="dsr-scroll" style={{ overflowX:"auto" }}>
            <table style={{ width:"100%",borderCollapse:"collapse",fontSize:12 }}>
              <thead><tr style={{ textAlign:"left",color:"var(--muted)" }}>
                <th style={{ padding:"7px 8px",fontWeight:600 }} className="upper">Task type</th>
                <th style={{ padding:"7px 8px",fontWeight:600 }} className="upper">Domain</th>
                <th style={{ padding:"7px 8px",fontWeight:600 }} className="upper">VA / NVA</th></tr></thead>
              <tbody>
                {TASK_TYPES.map((t)=>(
                  <tr key={t} style={{ borderTop:"1px solid var(--line)" }}>
                    <td style={{ padding:"8px" }}>{t}</td>
                    <td style={{ padding:"8px" }}><DomainChip d={TASK_TYPE_MAP[t].domain}/></td>
                    <td style={{ padding:"8px" }}><VanaChip v={TASK_TYPE_MAP[t].vana}/></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      )}

      {editUser && <UserEditor user={editUser} onClose={()=>setEditUser(null)} onSave={(u)=>{
        if (u._new){ const {_new,...rest}=u; dispatch({type:"ADD_USER",user:rest}); }
        else dispatch({type:"UPDATE_USER",id:u.id,patch:u}); setEditUser(null);
      }}/>}
    </div>
  );
}

function UserEditor({ user, onClose, onSave }) {
  const [u,setU]=useState(user);
  const set=(k,v)=>setU((p)=>({...p,[k]:v}));
  return (
    <div onClick={onClose} style={{ position:"fixed",inset:0,zIndex:70,background:"rgba(8,7,5,.62)",backdropFilter:"blur(3px)",display:"grid",placeItems:"center",padding:20 }}>
      <div onClick={(e)=>e.stopPropagation()} className="card" style={{ width:"min(440px,100%)",padding:22,animation:"fadeUp .25s ease" }}>
        <div className="serif" style={{ fontSize:19,fontWeight:600,marginBottom:16 }}>{user._new?"Add user":"Edit user"}</div>
        <div style={{ display:"flex",flexDirection:"column",gap:13 }}>
          <Field label="Name"><input value={u.name} onChange={(e)=>set("name",e.target.value)}/></Field>
          <Row>
            <Field label="Role"><select value={u.role} onChange={(e)=>set("role",e.target.value)}>
              <option value="employee">Employee</option><option value="pm">Project Manager</option><option value="admin">Admin</option></select></Field>
            <Field label="Entity"><select value={u.entity} onChange={(e)=>set("entity",e.target.value)}>
              <option>Synexa</option><option>VILS</option><option>CCC</option></select></Field>
          </Row>
          <Field label="Billing cycle"><input value={u.billingCycle} onChange={(e)=>set("billingCycle",e.target.value)}/></Field>
        </div>
        <div style={{ display:"flex",gap:9,justifyContent:"flex-end",marginTop:20 }}>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={!u.name.trim()} onClick={()=>onSave(u)} style={{ opacity:u.name.trim()?1:.5 }}>Save</button>
        </div>
      </div>
    </div>
  );
}

function ReferenceView() {
  return (
    <div className="stagger">
      <PageHead kicker="Reference" title="Taxonomy & conventions"/>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:14 }}>
        <Panel title="Task Type → Domain → VA/NVA">
          <div style={{ display:"flex",flexDirection:"column",gap:6 }}>
            {TASK_TYPES.map((t)=>(
              <div key={t} style={{ display:"flex",alignItems:"center",gap:8,fontSize:12,padding:"4px 0",borderBottom:"1px solid var(--line)" }}>
                <span style={{ flex:1 }}>{t}</span><DomainChip d={TASK_TYPE_MAP[t].domain}/><VanaChip v={TASK_TYPE_MAP[t].vana}/>
              </div>
            ))}
          </div>
        </Panel>
        <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
          <Panel title="Hours → decimal (round to 0.25)">
            <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(86px,1fr))",gap:8 }}>
              {HOURS_HELP.map(([l,v])=>(
                <div key={l} className="card" style={{ padding:"8px 10px",textAlign:"center",background:"var(--bg2)" }}>
                  <div style={{ fontSize:11,color:"var(--muted)" }}>{l}</div>
                  <div className="kvi" style={{ fontSize:16,color:"var(--amber2)" }}>{v.toFixed(2)}</div>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Projects & sub-projects">
            <div style={{ display:"flex",flexDirection:"column",gap:10 }}>
              {PROJECTS.filter((p)=>SUBPROJECTS[p]).map((p)=>(
                <div key={p}>
                  <div style={{ fontSize:12,fontWeight:600,marginBottom:5 }}>{p}</div>
                  <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>{(SUBPROJECTS[p]||[]).map((s)=><Chip key={s}>{s}</Chip>)}</div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ---------- ROLE SWITCHER ---------- */
function RoleSwitcher({ users, current, onPick }) {
  const [open,setOpen]=useState(false);
  const groups=[["admin","Admin"],["pm","Project Manager"],["employee","Employee"]];
  return (
    <div style={{ position:"relative" }}>
      <button className="btn ghost" onClick={()=>setOpen((v)=>!v)} style={{ width:"100%",justifyContent:"flex-start",gap:10,padding:"9px 11px" }}>
        <Avatar name={current.name} size={28} color={current.role==="admin"?"var(--bad)":current.role==="pm"?"var(--teal)":"var(--amber)"}/>
        <div style={{ textAlign:"left",flex:1,minWidth:0 }}>
          <div style={{ fontSize:12.5,fontWeight:600,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap" }}>{current.name}</div>
          <div className="upper" style={{ fontSize:8.5,color:"var(--muted)" }}>{current.role}</div>
        </div>
        <ChevronRight size={14} style={{ color:"var(--muted)",transform:open?"rotate(90deg)":"none",transition:".2s" }}/>
      </button>
      {open && (
        <div className="card dsr-scroll" style={{ position:"absolute",bottom:"calc(100% + 8px)",left:0,right:0,zIndex:40,padding:8,maxHeight:340,overflowY:"auto",boxShadow:"0 -10px 40px -10px rgba(0,0,0,.6)" }}>
          <div style={{ fontSize:10,color:"var(--muted)",padding:"4px 8px 8px",display:"flex",alignItems:"center",gap:6 }}><Shield size={11}/>Switch role / user (prototype)</div>
          {groups.map(([role,label])=>(
            <div key={role} style={{ marginBottom:6 }}>
              <div className="upper" style={{ fontSize:8.5,color:"var(--faint)",padding:"4px 8px" }}>{label}</div>
              {users.filter((u)=>u.role===role&&u.active).map((u)=>(
                <button key={u.id} className="navbtn" style={{ padding:"7px 9px" }} onClick={()=>{onPick(u);setOpen(false);}}>
                  <Avatar name={u.name} size={22} color={role==="admin"?"var(--bad)":role==="pm"?"var(--teal)":"var(--amber)"}/>
                  <span style={{ fontSize:12.5 }}>{u.name}</span>
                  {u.id===current.id && <Check size={13} style={{ marginLeft:"auto",color:"var(--amber)" }}/>}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- MAIN APP ---------- */
export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);
  const [currentUserId, setCurrentUserId] = useState(()=> state.users.find((u)=>u.name==="Srivani").id);
  const currentUser = state.users.find((u)=>u.id===currentUserId) || state.users[0];
  const access = useMemo(()=>makeAccess(state,currentUser),[state,currentUser]);
  const [nav, setNav] = useState("dash");
  const [drawer, setDrawer] = useState({ open:false, initial:null });
  const [mobileNav, setMobileNav] = useState(false);

  // valid nav per role
  const navItems = useMemo(()=>{
    const pendingForMe = (state.leaves||[]).filter((l)=> l.status==="Pending" && l.employeeId!==currentUser.id && (
      access.isAdmin || (access.isPM && access.pmEmployeeIds && access.pmEmployeeIds.has(l.employeeId))
    )).length;
    const base=[["dash",LayoutDashboard,"My dashboard"],["mine",ListChecks,"My tasks"],["daily",CalendarDays,"Daily view"]];
    base.push(["leave",Award,"Leave",pendingForMe]);
    if (access.isPM||access.isAdmin){ base.push(["all",Layers,"All tasks"]); base.push(["team",Users2,"Team rollup"]); }
    if (access.isAdmin) { base.push(["analytics",BarChart3,"Analytics"]); base.push(["admin",Shield,"Admin console"]); }
    base.push(["ref",BookOpen,"Reference"]);
    return base;
  },[access, state.leaves, currentUser.id]);
  useEffect(()=>{ if(!navItems.find((n)=>n[0]===nav)) setNav("dash"); },[navItems,nav]);

  const onSaveEntry = (entry)=>{
    if (drawer.initial) dispatch({type:"UPDATE_ENTRY",id:drawer.initial.id,patch:entry});
    else dispatch({type:"ADD_ENTRY",entry:{...entry,ownerId:currentUser.id,flagged:false,approved:false}});
  };
  const openAdd=()=>setDrawer({open:true,initial:null});
  const openEdit=(e)=>setDrawer({open:true,initial:e});

  const ownEntries = access.ownEntries();

  return (
    <div className="dsr" style={{ minHeight:"100vh",display:"flex" }}>
      <StyleBlock/>

      {/* SIDEBAR */}
      <aside className={`dsr-scroll dsr-sidebar ${mobileNav?"open":""}`} style={{ flexShrink:0,borderRight:"1px solid var(--line)",background:"var(--bg2)",
        display:"flex",flexDirection:"column",padding:"20px 14px",position:"sticky",top:0,height:"100vh" }}>
        <div style={{ padding:"0 6px 18px",borderBottom:"1px solid var(--line)",marginBottom:14 }}>
          <div style={{ display:"flex",alignItems:"center",gap:10 }}>
            <div style={{ width:34,height:34,borderRadius:10,background:"linear-gradient(135deg,var(--amber),#cf9a32)",display:"grid",placeItems:"center" }}>
              <Gauge size={19} style={{ color:"#1a1812" }}/></div>
            <div>
              <div className="serif" style={{ fontSize:18,fontWeight:700,letterSpacing:"-.01em" }}>Synexa</div>
              <div className="upper" style={{ fontSize:8,color:"var(--muted)",marginTop:-2 }}>DSR Platform</div>
            </div>
          </div>
        </div>

        <nav style={{ display:"flex",flexDirection:"column",gap:3,flex:1 }}>
          {navItems.map(([key,Icon,label,badge])=>(
            <button key={key} className={`navbtn ${nav===key?"on":""}`} onClick={()=>{setNav(key);setMobileNav(false);}}>
              <Icon size={16}/><span>{label}</span>
              {typeof badge==="number" && badge>0 && (
                <span style={{ fontSize:10,fontWeight:700,padding:"1px 7px",borderRadius:9,background:"var(--bad)",color:"#fff",marginLeft:"auto" }}>{badge}</span>
              )}
              {!badge && <span className="navdot"/>}
            </button>
          ))}
        </nav>

        <div style={{ marginTop:14,paddingTop:14,borderTop:"1px solid var(--line)" }}>
          <RoleSwitcher users={state.users} current={currentUser} onPick={(u)=>{setCurrentUserId(u.id);}}/>
          <button className="btn ghost sm" style={{ width:"100%",marginTop:8,justifyContent:"center",color:"var(--muted)" }}
            onClick={()=>{ dispatch({type:"RESET"}); }}>Reset demo data</button>
        </div>
      </aside>

      {/* MOBILE OVERLAY */}
      <div className={`dsr-overlay ${mobileNav?"show":""}`} onClick={()=>setMobileNav(false)}/>

      {/* MAIN */}
      <div style={{ flex:1,minWidth:0,position:"relative" }}>
        <div style={{ position:"absolute",inset:0,height:200,pointerEvents:"none" }} className="grid-bg"/>
        {/* topbar */}
        <header className="dsr-topbar" style={{ position:"sticky",top:0,zIndex:30,backdropFilter:"blur(10px)",background:"rgba(20,19,15,.78)",
          borderBottom:"1px solid var(--line)",padding:"13px 26px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
          <div style={{ display:"flex",alignItems:"center",gap:12 }}>
            <button className="btn ghost sm dsr-hamburger" onClick={()=>setMobileNav((v)=>!v)} aria-label="Menu"><Menu size={16}/></button>
            <div style={{ fontSize:12.5,color:"var(--ink2)" }}>
              <span className="serif" style={{ fontSize:15,color:"var(--ink)",fontWeight:600 }}>Daily Status Report</span>
              <span className="dsr-billing" style={{ margin:"0 9px",color:"var(--faint)" }}>·</span>
              <span className="dsr-billing mono" style={{ fontSize:11,color:"var(--muted)" }}>{currentUser.billingCycle} · {currentUser.entity}</span>
            </div>
          </div>
          <div style={{ display:"flex",alignItems:"center",gap:10 }}>
            <Chip color={currentUser.role==="admin"?"var(--bad)":currentUser.role==="pm"?"var(--teal)":"var(--amber)"} style={{ textTransform:"uppercase" }}>
              <Shield size={11}/>{currentUser.role}</Chip>
            <button className="btn primary sm hide-sm" onClick={openAdd}><Plus size={14}/>Log task</button>
          </div>
        </header>

        <main className="dsr-scroll dsr-main-pad" style={{ padding:"26px 26px 60px",maxWidth:1180,margin:"0 auto",position:"relative" }}>
          {nav==="dash" && <DashboardView access={access} owner={currentUser} entriesForDash={ownEntries} allEntries={state.entries}
            kicker="Personal overview" title="My dashboard"/>}
          {nav==="mine" && <TaskListView access={access} dispatch={dispatch} onEdit={openEdit} onAdd={openAdd} scopeAll={false}/>}
          {nav==="daily" && <DailyView access={access} onAdd={openAdd} dispatch={dispatch} onEdit={openEdit}/>}
          {nav==="leave" && <LeaveView state={state} dispatch={dispatch} access={access}/>}
          {nav==="all" && <TaskListView access={access} dispatch={dispatch} onEdit={openEdit} onAdd={openAdd} scopeAll={true}/>}
          {nav==="team" && <TeamView access={access} state={state}/>}
          {nav==="analytics" && access.isAdmin && <AnalyticsView state={state} access={access}/>}
          {nav==="admin" && access.isAdmin && <AdminView state={state} dispatch={dispatch} access={access}/>}
          {nav==="ref" && <ReferenceView/>}
        </main>
      </div>

      <EntryDrawer open={drawer.open} initial={drawer.initial} access={access}
        onClose={()=>setDrawer({open:false,initial:null})} onSave={onSaveEntry}/>
    </div>
  );
}
