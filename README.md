[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/j93TiVAg)
## Requirements for Assignment-3
[Read the instruction](https://github.com/STIWK2124-A251/class-activity-stiwk2124/blob/main/Assignment-3.md)

## Group Info:
1. Matric Number & Name & Photo & Phone Number

| Photo | Name | Matric Number | Phone Number | Role | 
| --------------- | --------------- | --------------- | --------------- | --------------- | 
|  <img src="https://i.imgur.com/pEFEvZW.jpeg" alt="Naufal" width="120" height="170"> | AQILAH NAUFAL IKHSAN | 291131 | 01120907450 | Leader |
|  |WAN HAIKAL MUIZZUDIN BIN WAN MUHAMAD  | 299065 | 0197919086 | MEMBER |
|<img src="https://github.com/user-attachments/assets/d07aa1c9-d0a0-4689-b786-3d7a9f735a14" width="120" height="170"> | LEONG JING YUN | 298804 | 0102943918 | Member | 
|  | NUR ATIRAH BINTI MOHD RIDZUAN  | 300697 | 01164489554 | Member |
|<img src="https://github.com/user-attachments/assets/e5fde15a-82d2-4dc7-ba72-7976d41e4271" width="120" height="170"/>  |  NURUL AINA AFZA BINTI SOFIAN  | 298928  | 017-5044323 |  Member | 
| <img src="https://github.com/user-attachments/assets/0aa0ed9f-fada-4cbd-a841-7d0ba2336342" width="120" height="170"/>| BEH KAH MENG | 299018 | 011-21483200 | Member |
|<img src="https://github.com/user-attachments/assets/81ab62fe-949d-41db-9233-a2504ac4cd2f" width="120" height="170"/>  | TAN HUI MIN |299638  | 011-19794520 |Member|
| <img src="https://github.com/user-attachments/assets/c9e1dd61-2872-4974-aa96-fae447c13062" width="120" height="170"/> | ALEX WONG YUNG FEI | 298258 | 018-3990717 | Member |

1. Mention who the leader is.
1. Mention your group name for Assignment-1 and Assignment-2

| Name | Assignment1 | Assignment2 |
| --------------- | --------------- | --------------- | 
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
ConfEase

## Abstract (in 300 words)
   1. Background
      
      Conferences in academic are a crucial function where researchers, academicians, and professionals exchange knowledge disseminate research findings and expand networks. With an expected rise in the count of       conferences as well as research papers being submitted conference management is increasing in complexity. The increasing count includes conference paper submission,handling conference participants, and      payments.Today, many conferences involve manual, semi-electronic approaches like emails and spreadsheets in order to organize these tasks. These ways can help to inefficiencies errors and the lack of ease in    scaling, particularly when many papers and attendees are being dealt with. There may also be unconnectedness in communications, loss of messages, and un-coordination among the authors and reviewers. For dealing with these issues, an Integrated Conference Management System needs to be implemented at a centralized level. Web-based solutions will be able to provide features like increased transparency in the conference management process and better collaboration between various stakeholders in organizing the conference through the use of web technologies.
   
   2. Problem Statement (from article)
   
      Many conference organizers face challenges in handling large volumes of submissions,
      coordinating review processes, and managing event logistics effectively. Manual tracking
      and communication methods often result in lost documents, delayed feedback, and poor
      coordination, which negatively affect the quality and timeliness of conferences. The lack
      of an integrated platform that connects authors, reviewers, and organizers exacerbates
      these issues.
      
   3. Main objective
      
  		The main objective of this project is to develop a web-based Conference Management System 
      that automates and streamlines the conference management process. The system provides a centralized 
      platform for authors, reviewers, and administrators to submit papers, manage reviews, and coordinate 
      conference activities efficiently, while reducing manual work, minimizing errors, and improving overall
      transparency and efficiency.


   4. Methodology
   
      The conference management system was developed collaboratively by the group using a full-
      stack approach with Angular for the frontend, Spring Boot for the backend, and MySQL for
      data storage. Team members were assigned specific roles, including frontend development,
      backend development, database management, and testing. Regular meetings were held to
      discuss progress, address issues, and integrate individual contributions.The development
      followed an iterative approach, allowing the team to continuously improve the system
      based on feedback and testing results.
      
   5. Result
   
      The developed conference management system enables authors to submit papers online,
      reviewers to provide feedback through the platform, and organizers to manage schedules
      and participants efficiently. The integration of Angular, Spring Boot, and MySQL ensures
      smooth data flow, secure storage, and responsive user interactions.The system was tested
      using Jenkins for automated testing, allowing continuous integration and early detection
      of issues. User testing within the group and with sample users indicated faster
      processing times, improved coordination among team members, and enhanced overall system
      usability.
      
   6. Conclusion

       In conclusion, the developed Conference Management System successfully fulfills its objectives by providing an integrated platform for managing paper submissions, reviews and participant administration. The system addresses the limitations of traditional manual methods by automating workflows and centralizing data management.



## Link for Docker Image
https://hub.docker.com/r/naufalls/confease-backend

https://hub.docker.com/r/naufalls/confease-frontend

## Instructions on how to run Docker.
STEP 1 : Clone the repo from main branch
```bash
git clone -b main --single-branch https://github.com/STIWK2124-A251/assignment-3-biscuit3.git
```
STEP 2 : Navigate to backend folder
```bash
cd assignment-3-biscuit3/Backend
```
STEP 3 : Cleans the project and builds a packaged JAR file using Maven while skipping all test executions.
```bash
mvn clean package -DskipTests
```
STEP 4 : Back to project root
```bash
cd C:\Users\Asus\assignment-3-biscuit3
```
STEP 5 : Build and run docker compose
```bash
docker-compose up -d --build
```

## Login Info
1. FOR LOGIN ADMIN
```bash
admin@cms.com
```
```bash
hash_admin
```

2. FOR LOGIN REVIEWER
```bash
reviewer1@cms.com
```
```bash
hash_rev1
```

3. FOR LOGIN CHAIR
```bash
chair@cms.com
```
```bash
hash_chair
```

4. FOR LOGIN AUTHOR
```bash
author1@cms.com
```
```bash
hash_auth1
```

## List of all the endpoints

## Admin Routes (`/admin`)

| Route | Component |
|------|----------|
| [http://localhost:4200/admin/all-paper](http://localhost:4200/admin/all-paper) | `AllPapersPage`|
| [http://localhost:4200/admin/my-paper](http://localhost:4200/admin/my-paper) | `MyPaperPage`|
| [http://localhost:4200/admin/submit-paper](http://localhost:4200/admin/submit-paper) | `SubmitPaperComponent`|
| [http://localhost:4200/admin/review-dashboard](http://localhost:4200/admin/review-dashboard) | `ReviewerDashboardComponent`|
| [http://localhost:4200/admin/my-reviews](http://localhost:4200/admin/my-reviews) | `MyReviewsComponent`|
| [http://localhost:4200/admin/review/:assignmentId](http://localhost:4200/admin/review/:assignmentId) | `ReviewFormComponent`|
| [http://localhost:4200/admin/conferences](http://localhost:4200/admin/conferences) | `Conferences`|
| [http://localhost:4200/admin/events](http://localhost:4200/admin/events) | `EventComponent`|
| [http://localhost:4200/admin/tracks](http://localhost:4200/admin/tracks) | `TrackComponent`|
| [http://localhost:4200/admin/sessions](http://localhost:4200/admin/sessions) | `SessionListComponent`|
| [http://localhost:4200/admin/rooms](http://localhost:4200/admin/rooms) | `RoomListComponent`|
| [http://localhost:4200/admin/schedules](http://localhost:4200/admin/schedules) | `ScheduleListComponent`|
| [http://localhost:4200/admin/scores](http://localhost:4200/admin/scores) | `ScoreComponent`|
| [http://localhost:4200/admin/registration](http://localhost:4200/admin/registration) | `RegistrationListComponent`|
| [http://localhost:4200/admin/payment](http://localhost:4200/admin/payment) | `PaymentListComponent`|

## Chair Routes (`/chair`)

| Route | Component |
|------|----------|
| [http://localhost:4200/chair/all-paper](http://localhost:4200/chair/all-paper) | `AllPapersPage`|
| [http://localhost:4200/chair/my-paper](http://localhost:4200/chair/my-paper) | `MyPaperPage`|
| [http://localhost:4200/chair/submit-paper](http://localhost:4200/chair/submit-paper) | `SubmitPaperComponent`|
| [http://localhost:4200/chair/review-dashboard](http://localhost:4200/chair/review-dashboard) | `ReviewerDashboardComponent`|
| [http://localhost:4200/chair/my-reviews](http://localhost:4200/chair/my-reviews) | `MyReviewsComponent`|
| [http://localhost:4200/chair/review/:assignmentId](http://localhost:4200/chair/review/:assignmentId) | `ReviewFormComponent`|
| [http://localhost:4200/chair/conferences](http://localhost:4200/chair/conferences) | `Conferences`|
| [http://localhost:4200/chair/events](http://localhost:4200/chair/events) | `EventComponent`|
| [http://localhost:4200/chair/tracks](http://localhost:4200/chair/tracks) | `TrackComponent`|
| [http://localhost:4200/chair/sessions](http://localhost:4200/chair/sessions) | `SessionListComponent`|
| [http://localhost:4200/chair/rooms](http://localhost:4200/chair/rooms) | `RoomListComponent`|
| [http://localhost:4200/chair/schedules](http://localhost:4200/chair/schedules) | `ScheduleListComponent`|
| [http://localhost:4200/chair/scores](http://localhost:4200/chair/scores) | `ScoreComponent`|

## Author Routes (`/author`)

| Route | Component |
|------|----------|
| [http://localhost:4200/author/my-paper](http://localhost:4200/author/my-paper) | `MyPaperPage`|
| [http://localhost:4200/author/submit-paper](http://localhost:4200/author/submit-paper) | `SubmitPaperComponent`|
| [http://localhost:4200/author/conferences](http://localhost:4200/author/conferences) | `ConferencesView`|
| [http://localhost:4200/author/events](http://localhost:4200/author/events) | `EventView`|
| [http://localhost:4200/author/tracks](http://localhost:4200/author/tracks) | `TrackView`|
| [http://localhost:4200/author/sessions](http://localhost:4200/author/sessions) | `SessionViewOnlyComponent`|
| [http://localhost:4200/author/rooms](http://localhost:4200/author/rooms) | `RoomViewOnlyComponent`|
| [http://localhost:4200/author/schedules](http://localhost:4200/author/schedules) | `ScheduleViewOnlyComponent`|
| [http://localhost:4200/author/scores](http://localhost:4200/author/scores) | `ScoreViewOnlyComponent`|

## Reviewer Routes (`/reviewer`)

| Route | Component |
|------|----------|
| [http://localhost:4200/reviewer/dashboard](http://localhost:4200/reviewer/dashboard) | `ReviewerDashboardComponent`|
| [http://localhost:4200/reviewer/my-reviews](http://localhost:4200/reviewer/my-reviews) | `MyReviewsComponent`|
| [http://localhost:4200/reviewer/review/:assignmentId](http://localhost:4200/reviewer/review/:assignmentId) | `ReviewFormComponent`|
| [http://localhost:4200/reviewer/all-paper](http://localhost:4200/reviewer/all-paper) | `AllPapersPage`|
| [http://localhost:4200/reviewer/scores](http://localhost:4200/reviewer/scores) | `ScoreComponent`|
| [http://localhost:4200/reviewer/sessions](http://localhost:4200/reviewer/sessions) | `SessionListComponent`|

## Public Routes
| Route | Component |
|------|----------|
| [http://localhost:4200/login](http://localhost:4200/login) | `LoginPage`|
| [http://localhost:4200/register](http://localhost:4200/register) | `RegisterPage`|



## Result/Output (Screenshot of the output)
1.LOGIN PAGE

<img width="2879" height="1619" alt="image" src="https://github.com/user-attachments/assets/9b57c872-3b58-4f1e-a1e5-32789c29afe1" />

2.REGISTRATION PAGE

<img width="2879" height="1619" alt="image" src="https://github.com/user-attachments/assets/a4958667-c907-4e55-a114-7607adc7a8b5" />

3.ADMIN DASHBOARD

<img width="2879" height="1619" alt="image" src="https://github.com/user-attachments/assets/c98bc320-dd19-459b-abd9-eaab49e4e9a7" />

4.REVIEWER DASHBOARD

<img width="2873" height="1599" alt="image" src="https://github.com/user-attachments/assets/4d3eeb69-ba1e-4a95-99d3-de3a570595e4" />

5.CHAIR DASHBOARD

<img width="2878" height="1617" alt="image" src="https://github.com/user-attachments/assets/ee06da33-ced5-4b55-8ef5-c72c7d785be8" />

6.AUTHOR DASHBOARD 

<img width="2876" height="1618" alt="image" src="https://github.com/user-attachments/assets/e342cd8f-6efa-4c19-8866-795b728f3ce5" />


## References (Not less than 20)
YouTube
1. Tech With Tim. (2022, June 14). Build an event management system with Angular and Spring Boot [Video]. YouTube.
   https://www.youtube.com/watch?v=YKa056Bqk_w

2. Code With Mosh. (2021, May 5). Angular & Spring Boot full stack tutorial [Video]. YouTube.
   https://www.youtube.com/watch?v=115DTGRaH54

3. Academind. (2019, August 15). Angular tutorial for beginners: Learn Angular & TypeScript [Video]. YouTube.
   https://www.youtube.com/watch?v=htPYk6QxacQ

4. TechWorld Developer. (2023, March 2). Build full stack app: Angular 18 Material + Spring Boot 3 + MySQL [Video]. YouTube.
   https://www.youtube.com/watch?v=URhjOPOKvA8

5. GetArrays. (2020, June 8). Full stack Spring Boot RESTful API with MySQL and Angular [Video]. YouTube.
   https://www.youtube.com/watch?v=1zCvBCqmUuo

6. Edureka!. (2025, May 3). Jenkins tutorial for beginners – Full guide to CI/CD [Video]. YouTube.
   https://www.youtube.com/watch?v=ecTqBWP4k88

Article

1. Bruno Salezze Vieira, Eduardo Machado Silva, & Antônio Augusto Chaves . (2024). Random-key algorithms for optimizing integrated Operating Room Scheduling. Applied Soft Computing, 180. https://www-sciencedirect-com.eserv.uum.edu.my/science/article/pii/S1568494625006799?via%3Dihub
2. Camilleri, M. A., & Camilleri, A. C. (2021). The Acceptance of Learning Management Systems and Video Conferencing Technologies: Lessons Learned from COVID-19. Technology Knowledge and Learning, 27(4), 1311–1333. https://doi.org/10.1007/s10758-021-09561-y
3. Chitngam, S., Noichan, W., Yun, L., & Faculty of Humanities and Social Sciences, Suan Sunandha Rajabhat University, Bangkok, Thailand. (2024). Development of the international conference management system. In ICBTS 2024 Vienna, International Academic Multidisciplinary Research Conference Vienna 2024. http://icbtsproceeding.ssru.ac.th/index.php/ICBTSVienna2024/article/view/1439/1411
4.  Cuong, D. V., Nguyen, D. H., Huynh, S., Huynh, P., Gurrin, C., Dao, M.-S., Dang-Nguyen, D.-T., & Nguyen, B. T. (2020). A Framework for Paper Submission Recommendation System. Proceedings of the 2020 International Conference on Multimedia Retrieval, 393–396. https://doi.org/10.1145/3372278.3391929
5.  EasyChair Home Page. (n.d.). Easychair.org. Retrieved December 10, 2025, from https://easychair.org/
6.  Hussain, A., Leong, C. C., Puteh, N., & Zaaba, Z. F. (2019). Requirement Model of Conference Management system: a mobile app for creating and managing conference paper. International Journal of Interactive Mobile Technologies (iJIM), 13(11), 197. https://doi.org/10.3991/ijim.v13i11.11280
7.  Ishak, W. H. W., Yamin, F. M., Mohamad-Mohsin, M. F. B., & Mansor, M. F. (2023). A Comparative Review of Conference Management Systems. Journal of Technology and Operations Management, 18(2), 87–93. https://doi.org/10.32890/jtom2023.18.2.7
8. Ismail, N., Syafrinal, N., Salam, A., & Hajriyanti, R. (2022). Event Management system for webinars and survey. International Journal Software Engineering and Computer Science (IJSECS), 2(1), 9–17. https://doi.org/10.35870/ijsecs.v2i1.76

9. Kevin Leyton-Brown , Mausam, Yatin Nandwani, Hedayat Zarkoob, Chris Cameron , Neil Newman, & Dinesh Raghu. (2024). Matching papers and reviewers at large conferences. Artificial Intelligence, 331. https://www-sciencedirect-com.eserv.uum.edu.my/science/article/pii/S0004370224000559

10. Keyno, P. P., Novikov, A. Y., & Moscow Aviation Institute (National Research University). (2021). ConfLab: Web-based Conference Management System with Full Lifecycle Support [Journal-article]. Abstract, 41–43. https://ceur-ws.org/Vol-2869/PAPER_05.pdf
    
11. Listyorini, T., Wibowo, B. C., Dahlan, M., Tauhida, D., & Rahmawati, R. (2024). Web-Based Conference Management pada The International Conference on Computer Science and Technology (WeBEST). Journal of Science and Education (JSE), 5(1), 234–245. https://doi.org/10.58905/jse.v5i1.421

12. Naga Murali Krishna Koneru, N. M. K. K. (2025). Containerization Best Practices- Using Docker and Kubernetes for Enterprise Applications. Journal of Information Systems Engineering and Management, 10(45s), 724–746. https://doi.org/10.52783/jisem.v10i45s.8905

13. Phat T. Tran-Truong, Minh Q. Pham , Ha X. Son, Dat L.T. Nguyen, Minh B. Nguyen, Khiem L. Tran, Loc C.P. Van, Kiet T. Le , Khanh H. Vo , Ngan N.T. Kim , Triet M. Nguyen, & Anh T. Nguyen. (2025). A systematic review of multi-factor authentication in digital payment systems: NIST standards alignment and industry implementation analysis. Journal of Systems Architecture, 162. https://www-sciencedirect-com.eserv.uum.edu.my/science/article/pii/S1383762125000748

14. Sangati, N. S. T. R. (2022). Web Application Development using SpringBoot and Angular. INTERANTIONAL JOURNAL of SCIENTIFIC RESEARCH in ENGINEERING and MANAGEMENT, 06(06). https://doi.org/10.55041/ijsrem14292

15. Snehalatha, Ms. C., & Chitra Nayagam, S. (2025). EVENT MANAGEMENT SYSTEM [Research Article]. Int. J. Eng. Res. & Sci. & Tech. 2025, Vol. 21(Issue 2), 1716–1718. https://www.ijerst.com

16. Stergiopoulos, V., Vassilakopoulos, M., Tousidou, E., Kavvathas, S., & Corral, A. (2025). Conference management system utilizing an LLM-Based recommendation system for the reviewer assignment problem. Conference Management System Utilizing an LLM-Based Recommendation System for the Reviewer Assignment Problem, 1004–1011. https://doi.org/10.5220/0013482600003929

17. View of A COMPARATIVE REVIEW OF CONFERENCE MANAGEMENT SYSTEM. (2025). Uum.edu.my. https://e-journal.uum.edu.my/index.php/jtom/article/view/21983/4165

18. Wahyudi, F. (2020). LeConfe: an innovative academic conference management platform for enhancing scholarly communication and publishing. Journal of Novelty -. https://doi.org/10.1001/leconfe.com

19. Yadav, Y., & DESAI, C. (2023). ConfSys - An Intelligent Conference Management System. 100, 127–130. https://doi.org/10.1145/3589462.3589463

20. Zuccon, G. (2025). ReviewHQ: An API-Based System for Reviewer Assignment and Quality Control in Research Conferences. Proceedings of the 48th International ACM SIGIR Conference on Research and Development in Information Retrieval, 4071–4075. https://doi.org/10.1145/3726302.3730139




## Link for the YouTube Presentation

