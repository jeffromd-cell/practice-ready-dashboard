// Everything in this file is invented.
window.SAMPLE_CSV = `id,class_year,specialty,interested,tip_source,contacted,days_to_contact,offer,hired,setting,start_date,left_date,went_elsewhere_because
S001,2028,Anesthesiology,no,,no,,no,no,,,,
S002,2028,Anesthesiology,no,,no,,no,no,,,,
S003,2028,Anesthesiology,no,,no,,no,no,,,,
S004,2028,Anesthesiology,no,,no,,no,no,,,,
S005,2028,Anesthesiology,yes,Department visit,yes,28,yes,yes,Community sites,2028-08-01,,
S006,2028,Anesthesiology,yes,Signed up on their own,yes,19,no,no,,,,No matching opening
S007,2028,Anesthesiology,no,,no,,no,no,,,,
S008,2028,Anesthesiology,yes,Department visit,yes,23,no,no,,,,Compensation
S009,2028,Anesthesiology,yes,Department visit,yes,22,yes,no,,,,Location or family
S010,2028,Anesthesiology,no,,no,,no,no,,,,
S011,2028,Anesthesiology,yes,Signed up on their own,no,,no,no,,,,Not contacted in time
S012,2028,Anesthesiology,no,,no,,no,no,,,,
S013,2028,Anesthesiology,no,,no,,no,no,,,,
S014,2028,Anesthesiology,no,,no,,no,no,,,,
S015,2028,Anesthesiology,no,,no,,no,no,,,,
S016,2028,Anesthesiology,yes,Signed up on their own,yes,26,yes,yes,Community sites,2028-07-15,,
S017,2028,Anesthesiology,yes,Program director,yes,22,yes,no,,,,Chose a fellowship elsewhere
S018,2028,Anesthesiology,yes,Program director,yes,25,yes,yes,Community sites,2028-08-15,,
S019,2028,Anesthesiology,no,,no,,no,no,,,,
S020,2028,Anesthesiology,no,,no,,no,no,,,,
S021,2028,OB/GYN,no,,no,,no,no,,,,
S022,2028,OB/GYN,no,,no,,no,no,,,,
S023,2028,OB/GYN,no,,no,,no,no,,,,
S024,2028,OB/GYN,yes,Signed up on their own,yes,26,yes,yes,Faculty practice plan,2028-09-15,,
S025,2028,OB/GYN,no,,no,,no,no,,,,
S026,2028,OB/GYN,no,,no,,no,no,,,,
S027,2028,OB/GYN,yes,Program director,no,,no,no,,,,Not contacted in time
S028,2028,OB/GYN,yes,Program director,yes,25,yes,yes,Faculty practice plan,2028-08-01,,
S029,2028,Pathology,yes,Signed up on their own,yes,22,yes,yes,Faculty practice plan,2028-09-01,,
S030,2028,Pathology,yes,Signed up on their own,yes,31,yes,yes,Faculty practice plan,2028-08-01,,
S031,2028,Pathology,yes,Signed up on their own,yes,27,no,no,,,,No matching opening
S032,2028,Pathology,no,,no,,no,no,,,,
S033,2028,Pathology,yes,Signed up on their own,yes,22,yes,no,,,,Location or family
S034,2028,Pathology,no,,no,,no,no,,,,
S035,2029,Anesthesiology,no,,no,,no,no,,,,
S036,2029,Anesthesiology,no,,no,,no,no,,,,
S037,2029,Anesthesiology,yes,Program director,yes,15,yes,yes,Community sites,2029-08-01,2030-06-06,
S038,2029,Anesthesiology,no,,no,,no,no,,,,
S039,2029,Anesthesiology,no,,no,,no,no,,,,
S040,2029,Anesthesiology,yes,Program director,yes,14,yes,yes,Faculty practice plan,2029-07-15,,
S041,2029,Anesthesiology,yes,Signed up on their own,yes,21,yes,yes,Community sites,2029-08-15,,
S042,2029,Anesthesiology,no,,no,,no,no,,,,
S043,2029,Anesthesiology,no,,no,,no,no,,,,
S044,2029,Anesthesiology,yes,Program director,yes,17,yes,yes,Faculty practice plan,2029-09-01,2030-05-04,
S045,2029,Anesthesiology,no,,no,,no,no,,,,
S046,2029,Anesthesiology,no,,no,,no,no,,,,
S047,2029,Anesthesiology,no,,no,,no,no,,,,
S048,2029,Anesthesiology,yes,Signed up on their own,yes,21,yes,yes,Faculty practice plan,2029-09-15,,
S049,2029,Anesthesiology,no,,no,,no,no,,,,
S050,2029,Anesthesiology,yes,Department visit,yes,24,yes,yes,Community sites,2029-08-15,,
S051,2029,Anesthesiology,no,,no,,no,no,,,,
S052,2029,Anesthesiology,yes,Department visit,yes,11,no,no,,,,No matching opening
S053,2029,Anesthesiology,no,,no,,no,no,,,,
S054,2029,Anesthesiology,no,,no,,no,no,,,,
S055,2029,OB/GYN,no,,no,,no,no,,,,
S056,2029,OB/GYN,no,,no,,no,no,,,,
S057,2029,OB/GYN,no,,no,,no,no,,,,
S058,2029,OB/GYN,yes,Signed up on their own,yes,16,no,no,,,,Location or family
S059,2029,OB/GYN,yes,Program director,yes,17,yes,yes,Faculty practice plan,2029-07-01,,
S060,2029,OB/GYN,yes,Signed up on their own,yes,23,yes,no,,,,Compensation
S061,2029,OB/GYN,yes,Program director,yes,16,yes,yes,Community sites,2029-07-15,2030-02-04,
S062,2029,OB/GYN,no,,no,,no,no,,,,
S063,2029,Pathology,yes,Signed up on their own,yes,20,yes,yes,Community sites,2029-09-01,,
S064,2029,Pathology,no,,no,,no,no,,,,
S065,2029,Pathology,yes,Program director,yes,16,yes,yes,Community sites,2029-08-15,,
S066,2029,Pathology,yes,Program director,yes,20,yes,no,,,,Compensation
S067,2029,Pathology,yes,Program director,yes,20,yes,no,,,,Location or family
S068,2029,Pathology,yes,Program director,yes,17,yes,yes,Faculty practice plan,2029-07-01,,
S069,2030,Anesthesiology,no,,no,,no,no,,,,
S070,2030,Anesthesiology,no,,no,,no,no,,,,
S071,2030,Anesthesiology,no,,no,,no,no,,,,
S072,2030,Anesthesiology,yes,Program director,yes,19,yes,no,,,,Chose a fellowship elsewhere
S073,2030,Anesthesiology,no,,no,,no,no,,,,
S074,2030,Anesthesiology,yes,Signed up on their own,no,,no,no,,,,Not contacted in time
S075,2030,Anesthesiology,yes,Program director,yes,13,yes,yes,Faculty practice plan,2030-09-15,,
S076,2030,Anesthesiology,yes,Department visit,yes,13,yes,no,,,,No matching opening
S077,2030,Anesthesiology,yes,Department visit,no,,no,no,,,,Not contacted in time
S078,2030,Anesthesiology,no,,no,,no,no,,,,
S079,2030,Anesthesiology,no,,no,,no,no,,,,
S080,2030,Anesthesiology,yes,Department visit,yes,16,yes,yes,Community sites,2030-07-01,,
S081,2030,Anesthesiology,yes,Signed up on their own,yes,6,yes,yes,Community sites,2030-07-01,,
S082,2030,Anesthesiology,no,,no,,no,no,,,,
S083,2030,Anesthesiology,no,,no,,no,no,,,,
S084,2030,Anesthesiology,yes,Program director,yes,9,yes,yes,Faculty practice plan,2030-08-01,,
S085,2030,Anesthesiology,no,,no,,no,no,,,,
S086,2030,Anesthesiology,yes,Signed up on their own,yes,18,yes,yes,Faculty practice plan,2030-08-01,,
S087,2030,Anesthesiology,yes,Program director,yes,17,yes,yes,Faculty practice plan,2030-08-15,,
S088,2030,Anesthesiology,yes,Program director,yes,16,yes,yes,Faculty practice plan,2030-09-15,,
S089,2030,OB/GYN,no,,no,,no,no,,,,
S090,2030,OB/GYN,yes,Department visit,yes,16,no,no,,,,Location or family
S091,2030,OB/GYN,yes,Program director,yes,14,yes,yes,Faculty practice plan,2030-08-15,,
S092,2030,OB/GYN,no,,no,,no,no,,,,
S093,2030,OB/GYN,no,,no,,no,no,,,,
S094,2030,OB/GYN,yes,Program director,yes,17,yes,yes,Community sites,2030-09-15,,
S095,2030,OB/GYN,yes,Department visit,no,,no,no,,,,Not contacted in time
S096,2030,OB/GYN,no,,no,,no,no,,,,
S097,2030,Pathology,yes,Program director,yes,18,yes,no,,,,Compensation
S098,2030,Pathology,no,,no,,no,no,,,,
S099,2030,Pathology,yes,Department visit,yes,19,yes,yes,Faculty practice plan,2030-08-15,2031-09-09,
S100,2030,Pathology,yes,Signed up on their own,yes,11,yes,no,,,,Chose a fellowship elsewhere
S101,2030,Pathology,yes,Program director,yes,12,yes,yes,Faculty practice plan,2030-07-01,,
S102,2030,Pathology,no,,no,,no,no,,,,
S103,2031,Anesthesiology,yes,Program director,yes,11,yes,yes,Community sites,2031-09-01,,
S104,2031,Anesthesiology,no,,no,,no,no,,,,
S105,2031,Anesthesiology,no,,no,,no,no,,,,
S106,2031,Anesthesiology,no,,no,,no,no,,,,
S107,2031,Anesthesiology,yes,Department visit,yes,15,yes,yes,Faculty practice plan,2031-08-15,,
S108,2031,Anesthesiology,no,,no,,no,no,,,,
S109,2031,Anesthesiology,yes,Program director,yes,14,yes,yes,Faculty practice plan,2031-07-01,,
S110,2031,Anesthesiology,yes,Signed up on their own,yes,6,no,no,,,,Location or family
S111,2031,Anesthesiology,no,,no,,no,no,,,,
S112,2031,Anesthesiology,yes,Program director,yes,17,yes,yes,Faculty practice plan,2031-08-15,,
S113,2031,Anesthesiology,yes,Program director,yes,7,yes,yes,Faculty practice plan,2031-09-15,,
S114,2031,Anesthesiology,yes,Program director,yes,7,no,no,,,,No matching opening
S115,2031,Anesthesiology,yes,Signed up on their own,yes,14,yes,yes,Faculty practice plan,2031-07-01,,
S116,2031,Anesthesiology,no,,no,,no,no,,,,
S117,2031,Anesthesiology,no,,no,,no,no,,,,
S118,2031,Anesthesiology,yes,Program director,yes,8,yes,yes,Community sites,2031-08-15,,
S119,2031,Anesthesiology,no,,no,,no,no,,,,
S120,2031,Anesthesiology,yes,Department visit,yes,7,yes,yes,Faculty practice plan,2031-07-01,,
S121,2031,Anesthesiology,no,,no,,no,no,,,,
S122,2031,Anesthesiology,no,,no,,no,no,,,,
S123,2031,OB/GYN,yes,Program director,yes,3,yes,yes,Faculty practice plan,2031-08-15,,
S124,2031,OB/GYN,no,,no,,no,no,,,,
S125,2031,OB/GYN,yes,Program director,yes,3,yes,yes,Faculty practice plan,2031-07-15,,
S126,2031,OB/GYN,yes,Department visit,yes,16,yes,no,,,,No matching opening
S127,2031,OB/GYN,no,,no,,no,no,,,,
S128,2031,OB/GYN,yes,Program director,yes,10,yes,yes,Community sites,2031-09-15,,
S129,2031,OB/GYN,yes,Program director,yes,4,yes,yes,Community sites,2031-07-01,,
S130,2031,OB/GYN,no,,no,,no,no,,,,
S131,2031,Pathology,yes,Program director,yes,4,yes,no,,,,Schedule or call
S132,2031,Pathology,no,,no,,no,no,,,,
S133,2031,Pathology,no,,no,,no,no,,,,
S134,2031,Pathology,yes,Program director,yes,7,no,no,,,,Compensation
S135,2031,Pathology,yes,Program director,yes,15,yes,yes,Faculty practice plan,2031-08-15,,
S136,2031,Pathology,no,,no,,no,no,,,,
`;
window.SAMPLE_OUTREACH_CSV = `class_year,specialty,briefed,visits
2028,Anesthesiology,yes,1
2028,OB/GYN,yes,0
2028,Pathology,no,0
2029,Anesthesiology,yes,1
2029,OB/GYN,yes,1
2029,Pathology,yes,1
2030,Anesthesiology,yes,2
2030,OB/GYN,yes,1
2030,Pathology,yes,1
2031,Anesthesiology,yes,2
2031,OB/GYN,yes,1
2031,Pathology,yes,2
`;
window.SAMPLE_MEASURES_CSV = `key,measure,cohort,value,percentile
instate,Practicing in state,Sample graduates,0.45,60
underserved,Practicing in underserved areas,Sample graduates,0.2,65
primary,Practicing in primary care,Sample graduates,0.3,55
rural,Practicing in rural areas,Sample graduates,0.1,70
faculty,Became faculty,Sample graduates,0.2,40
trainpc,Training in primary care,Sample graduates,0.35,60
trainfm,Training in family medicine,Sample graduates,0.15,65
debt,Average medical school debt,Sample graduates,200000,50
`;
window.SAMPLE_STATES_CSV = `state,students
Home state,480
State B,45
State C,35
State D,30
State E,25
State F,15
State G,10
`;
window.SAMPLE_COUNTIES_CSV = `county,students
County A,110
County B,50
County C,45
County D,35
County E,30
County F,28
County G,25
County H,22
County I,20
County J,18
County K,16
County L,15
County M,14
County N,14
County O,13
County P,13
County Q,12
`;
