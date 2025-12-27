[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/j93TiVAg)
## Requirements for Assignment-3
[Read the instruction](https://github.com/STIWK2124-A251/class-activity-stiwk2124/blob/main/Assignment-3.md)

## Group Info:
1. Matric Number & Name & Photo & Phone Number

| Photo | Name | Matric Number | Phone Number | Role | 
| --------------- | --------------- | --------------- | --------------- | --------------- | 
|  |  |  |  |  |
|  |  |  |  |  |
|  |WAN HAIKAL MUIZZUDIN BIN WAN MUHAMAD  | 299065 | 0197919086 | MEMBER |
| <img src="https://github.com/user-attachments/assets/d07aa1c9-d0a0-4689-b786-3d7a9f735a14" width="120" height="170"> | LEONG JING YUN | 298804 | 0102943918 | Member | 
|  | NUR ATIRAH BINTI MOHD RIDZUAN  | 300697 | 01164489554 | Member |
|<img src="https://github.com/user-attachments/assets/e5fde15a-82d2-4dc7-ba72-7976d41e4271" width="120" height="170"/>  |  NURUL AINA AFZA BINTI SOFIAN  | 298928  | 017-5044323 |  Member | 
| ![WhatsApp Image 2025-04-20 at 09 32 12_88da94bb](https://github.com/user-attachments/assets/0aa0ed9f-fada-4cbd-a841-7d0ba2336342)| BEH KAH MENG | 299018 | 011-21483200 | Member |
| <img src="https://github.com/user-attachments/assets/81ab62fe-949d-41db-9233-a2504ac4cd2f" width="100"/>  | TAN HUI MIN |299638  | 011-19794520 |Member|
| <img src="https://github.com/user-attachments/assets/c9e1dd61-2872-4974-aa96-fae447c13062" width="120" height="170"/> | ALEX WONG YUNG FEI | 298258 | 018-3990717 | Member |

1. Mention who the leader is.
1. Mention your group name for Assignment-1 and Assignment-2

| Name | Assignment1 | Assignment2 |
| --------------- | --------------- | --------------- | 
|  |  |  |  
|  |  |  |  
|  |  |  |  
| LEONG JING YUN | Webboys | Webboys2 |
| WAN HAIKAL MUIZZUDIN BIN WAN MUHAMAD | BUDAKSURAU | BUDAKSURAUU |  
|TAN HUI MIN  | G1 | G2 |  
| BEH KAH MENG | Hi5  | itsHi5 |
|NURUL AINA AFZA BITI SOFIAN | SyntaxErrror | SyntaxError2 | 
| NUR ATIRAH BINTI MOHD RIDZUAN | WEBCRAFTERS_  | WEBCRAFTERS_  |
| ALEX WONG YUNG FEI | 404  | 405  |
| AQILAH NAUFAL IKHSAN | biscuIT  | biscuIT  |

1. Other related info (if any)

## Title of your application (a unique title)
## Abstract (in 300 words)
   1. Background
   2. Problem Statement (from article)
   3. Main objective
   4. Methodology
   5. Result
   6. Conclusion

## Link for Docker Image

## Instructions on how to run Docker.
```bash
git clone -b main --single-branch https://github.com/STIWK2124-A251/assignment-3-biscuit3.git
```
```bash
cd assignment-3-biscuit3/assignment-3-biscuit3
```
```bash
mvn clean package -DskipTests
```
```bash
cd C:\Users\Asus\assignment-3-biscuit3
```
```bash
docker-compose up -d --build
```

## List of all the endpoints

# Angular App Routes (Localhost)

## Admin Routes (`/admin`)
- [All Papers](http://localhost:4200/admin/all-paper) — `AllPapersPage`
- [My Paper](http://localhost:4200/admin/my-paper) — `MyPaperPage`
- [Submit Paper](http://localhost:4200/admin/submit-paper) — `SubmitPaperComponent`
- [Review Dashboard](http://localhost:4200/admin/review-dashboard) — `ReviewerDashboardComponent`
- [My Reviews](http://localhost:4200/admin/my-reviews) — `MyReviewsComponent`
- [Review Form](http://localhost:4200/admin/review/:assignmentId) — `ReviewFormComponent`
- [Conferences](http://localhost:4200/admin/conferences) — `Conferences`
- [Events](http://localhost:4200/admin/events) — `EventComponent`
- [Tracks](http://localhost:4200/admin/tracks) — `TrackComponent`
- [Sessions](http://localhost:4200/admin/sessions) — `SessionListComponent`
- [Rooms](http://localhost:4200/admin/rooms) — `RoomListComponent`
- [Schedules](http://localhost:4200/admin/schedules) — `ScheduleListComponent`
- [Scores](http://localhost:4200/admin/scores) — `ScoreComponent`
- [Registration](http://localhost:4200/admin/registration) — `RegistrationListComponent`
- [Payment](http://localhost:4200/admin/payment) — `PaymentListComponent`

## Chair Routes (`/chair`)
- [All Papers](http://localhost:4200/chair/all-paper) — `AllPapersPage`
- [My Paper](http://localhost:4200/chair/my-paper) — `MyPaperPage`
- [Submit Paper](http://localhost:4200/chair/submit-paper) — `SubmitPaperComponent`
- [Review Dashboard](http://localhost:4200/chair/review-dashboard) — `ReviewerDashboardComponent`
- [My Reviews](http://localhost:4200/chair/my-reviews) — `MyReviewsComponent`
- [Review Form](http://localhost:4200/chair/review/:assignmentId) — `ReviewFormComponent`
- [Conferences](http://localhost:4200/chair/conferences) — `Conferences`
- [Events](http://localhost:4200/chair/events) — `EventComponent`
- [Tracks](http://localhost:4200/chair/tracks) — `TrackComponent`
- [Sessions](http://localhost:4200/chair/sessions) — `SessionListComponent`
- [Rooms](http://localhost:4200/chair/rooms) — `RoomListComponent`
- [Schedules](http://localhost:4200/chair/schedules) — `ScheduleListComponent`
- [Scores](http://localhost:4200/chair/scores) — `ScoreComponent`
- [Registration](http://localhost:4200/chair/registration) — `RegistrationListComponent`
- [Payment](http://localhost:4200/chair/payment) — `PaymentListComponent`

## Author Routes (`/author`)
- [My Paper](http://localhost:4200/author/my-paper) — `MyPaperPage`
- [Submit Paper](http://localhost:4200/author/submit-paper) — `SubmitPaperComponent`
- [Conferences](http://localhost:4200/author/conferences) — `ConferencesView`
- [Events](http://localhost:4200/author/events) — `EventView`
- [Tracks](http://localhost:4200/author/tracks) — `TrackView`
- [Sessions](http://localhost:4200/author/sessions) — `SessionViewOnlyComponent`
- [Rooms](http://localhost:4200/author/rooms) — `RoomViewOnlyComponent`
- [Schedules](http://localhost:4200/author/schedules) — `ScheduleViewOnlyComponent`
- [Scores](http://localhost:4200/author/scores) — `ScoreViewOnlyComponent`
- [Registration](http://localhost:4200/author/registration) — `RegistrationListComponent`
- [Payment](http://localhost:4200/author/payment) — `PaymentListComponent`

## Reviewer Routes (`/reviewer`)
- [Dashboard](http://localhost:4200/reviewer/dashboard) — `ReviewerDashboardComponent`
- [My Reviews](http://localhost:4200/reviewer/my-reviews) — `MyReviewsComponent`
- [Review Form](http://localhost:4200/reviewer/review/:assignmentId) — `ReviewFormComponent`
- [All Papers](http://localhost:4200/reviewer/all-paper) — `AllPapersPage`
- [Scores](http://localhost:4200/reviewer/scores) — `ScoreComponent`
- [Sessions](http://localhost:4200/reviewer/sessions) — `SessionListComponent`
- [Registration](http://localhost:4200/reviewer/registration) — `RegistrationListComponent`
- [Payment](http://localhost:4200/reviewer/payment) — `PaymentListComponent`

## Public Routes
- [Login](http://localhost:4200/login) — `LoginPage`
- [Register](http://localhost:4200/register) — `RegisterPage`


## Result/Output (Screenshot of the output)

## References (Not less than 20)
    1.
    2.
    3.
    4.
    5.
    6.
    7.
    8.
    9.
    10.
    11.
    12.
    13.
    14.
    15.
    16.
    17.
    18.
    19.
    20.
    
## Link for the YouTube Presentation

