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
| ![WhatsApp Image 2025-04-20 at 09 32 12_88da94bb](https://github.com/user-attachments/assets/0aa0ed9f-fada-4cbd-a841-7d0ba2336342)| BEH KAH MENG | 299018 | 011-21483200 | Member |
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
   2. Problem Statement (from article)
   
      Many conference organizers face challenges in handling large volumes of submissions,
      coordinating review processes, and managing event logistics effectively. Manual tracking
      and communication methods often result in lost documents, delayed feedback, and poor
      coordination, which negatively affect the quality and timeliness of conferences. The lack
      of an integrated platform that connects authors, reviewers, and organizers exacerbates
      these issues.
      
   4. Main objective
   5. Methodology
   
      The conference management system was developed collaboratively by the group using a full-
      stack approach with Angular for the frontend, Spring Boot for the backend, and MySQL for
      data storage. Team members were assigned specific roles, including frontend development,
      backend development, database management, and testing. Regular meetings were held to
      discuss progress, address issues, and integrate individual contributions.The development
      followed an iterative approach, allowing the team to continuously improve the system
      based on feedback and testing results.
      
   6. Result
   
      The developed conference management system enables authors to submit papers online,
      reviewers to provide feedback through the platform, and organizers to manage schedules
      and participants efficiently. The integration of Angular, Spring Boot, and MySQL ensures
      smooth data flow, secure storage, and responsive user interactions.The system was tested
      using Jenkins for automated testing, allowing continuous integration and early detection
      of issues. User testing within the group and with sample users indicated faster
      processing times, improved coordination among team members, and enhanced overall system
      usability.
      
   9. Conclusion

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

## Admin Routes (`/admin`)
- [http://localhost:4200/admin/all-paper](http://localhost:4200/admin/all-paper) — `AllPapersPage`
- [http://localhost:4200/admin/my-paper](http://localhost:4200/admin/my-paper) — `MyPaperPage`
- [http://localhost:4200/admin/submit-paper](http://localhost:4200/admin/submit-paper) — `SubmitPaperComponent`
- [http://localhost:4200/admin/review-dashboard](http://localhost:4200/admin/review-dashboard) — `ReviewerDashboardComponent`
- [http://localhost:4200/admin/my-reviews](http://localhost:4200/admin/my-reviews) — `MyReviewsComponent`
- [http://localhost:4200/admin/review/:assignmentId](http://localhost:4200/admin/review/:assignmentId) — `ReviewFormComponent`
- [http://localhost:4200/admin/conferences](http://localhost:4200/admin/conferences) — `Conferences`
- [http://localhost:4200/admin/events](http://localhost:4200/admin/events) — `EventComponent`
- [http://localhost:4200/admin/tracks](http://localhost:4200/admin/tracks) — `TrackComponent`
- [http://localhost:4200/admin/sessions](http://localhost:4200/admin/sessions) — `SessionListComponent`
- [http://localhost:4200/admin/rooms](http://localhost:4200/admin/rooms) — `RoomListComponent`
- [http://localhost:4200/admin/schedules](http://localhost:4200/admin/schedules) — `ScheduleListComponent`
- [http://localhost:4200/admin/scores](http://localhost:4200/admin/scores) — `ScoreComponent`
- [http://localhost:4200/admin/registration](http://localhost:4200/admin/registration) — `RegistrationListComponent`
- [http://localhost:4200/admin/payment](http://localhost:4200/admin/payment) — `PaymentListComponent`

|


## Chair Routes (`/chair`)
- [http://localhost:4200/chair/all-paper](http://localhost:4200/chair/all-paper) — `AllPapersPage`
- [http://localhost:4200/chair/my-paper](http://localhost:4200/chair/my-paper) — `MyPaperPage`
- [http://localhost:4200/chair/submit-paper](http://localhost:4200/chair/submit-paper) — `SubmitPaperComponent`
- [http://localhost:4200/chair/review-dashboard](http://localhost:4200/chair/review-dashboard) — `ReviewerDashboardComponent`
- [http://localhost:4200/chair/my-reviews](http://localhost:4200/chair/my-reviews) — `MyReviewsComponent`
- [http://localhost:4200/chair/review/:assignmentId](http://localhost:4200/chair/review/:assignmentId) — `ReviewFormComponent`
- [http://localhost:4200/chair/conferences](http://localhost:4200/chair/conferences) — `Conferences`
- [http://localhost:4200/chair/events](http://localhost:4200/chair/events) — `EventComponent`
- [http://localhost:4200/chair/tracks](http://localhost:4200/chair/tracks) — `TrackComponent`
- [http://localhost:4200/chair/sessions](http://localhost:4200/chair/sessions) — `SessionListComponent`
- [http://localhost:4200/chair/rooms](http://localhost:4200/chair/rooms) — `RoomListComponent`
- [http://localhost:4200/chair/schedules](http://localhost:4200/chair/schedules) — `ScheduleListComponent`
- [http://localhost:4200/chair/scores](http://localhost:4200/chair/scores) — `ScoreComponent`
- [http://localhost:4200/chair/registration](http://localhost:4200/chair/registration) — `RegistrationListComponent`
- [http://localhost:4200/chair/payment](http://localhost:4200/chair/payment) — `PaymentListComponent`

## Author Routes (`/author`)
- [http://localhost:4200/author/my-paper](http://localhost:4200/author/my-paper) — `MyPaperPage`
- [http://localhost:4200/author/submit-paper](http://localhost:4200/author/submit-paper) — `SubmitPaperComponent`
- [http://localhost:4200/author/conferences](http://localhost:4200/author/conferences) — `ConferencesView`
- [http://localhost:4200/author/events](http://localhost:4200/author/events) — `EventView`
- [http://localhost:4200/author/tracks](http://localhost:4200/author/tracks) — `TrackView`
- [http://localhost:4200/author/sessions](http://localhost:4200/author/sessions) — `SessionViewOnlyComponent`
- [http://localhost:4200/author/rooms](http://localhost:4200/author/rooms) — `RoomViewOnlyComponent`
- [http://localhost:4200/author/schedules](http://localhost:4200/author/schedules) — `ScheduleViewOnlyComponent`
- [http://localhost:4200/author/scores](http://localhost:4200/author/scores) — `ScoreViewOnlyComponent`
- [http://localhost:4200/author/registration](http://localhost:4200/author/registration) — `RegistrationListComponent`
- [http://localhost:4200/author/payment](http://localhost:4200/author/payment) — `PaymentListComponent`

## Reviewer Routes (`/reviewer`)
- [http://localhost:4200/reviewer/dashboard](http://localhost:4200/reviewer/dashboard) — `ReviewerDashboardComponent`
- [http://localhost:4200/reviewer/my-reviews](http://localhost:4200/reviewer/my-reviews) — `MyReviewsComponent`
- [http://localhost:4200/reviewer/review/:assignmentId](http://localhost:4200/reviewer/review/:assignmentId) — `ReviewFormComponent`
- [http://localhost:4200/reviewer/all-paper](http://localhost:4200/reviewer/all-paper) — `AllPapersPage`
- [http://localhost:4200/reviewer/scores](http://localhost:4200/reviewer/scores) — `ScoreComponent`
- [http://localhost:4200/reviewer/sessions](http://localhost:4200/reviewer/sessions) — `SessionListComponent`
- [http://localhost:4200/reviewer/registration](http://localhost:4200/reviewer/registration) — `RegistrationListComponent`
- [http://localhost:4200/reviewer/payment](http://localhost:4200/reviewer/payment) — `PaymentListComponent`

## Public Routes
- [http://localhost:4200/login](http://localhost:4200/login) — `LoginPage`
- [http://localhost:4200/register](http://localhost:4200/register) — `RegisterPage`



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
  1. Tech With Tim. (2022, June 14). *Build an event management system with Angular and Spring Boot* [Video]. YouTube. [Link](https://www.youtube.com/watch?v=YKa056Bqk_w)

2. Code With Mosh. (2021, May 5). *Angular & Spring Boot full stack tutorial* [Video]. YouTube. [Link](https://www.youtube.com/watch?v=115DTGRaH54)

3. Academind. (2019, August 15). *Angular Tutorial for Beginners: Learn Angular & TypeScript* [Video]. YouTube. [Link](https://www.youtube.com/watch?v=htPYk6QxacQ)

4. TechWorld Developer. (2023, March 2). *Build Full Stack App: Angular 18 Material + Spring Boot 3 + MySQL* [Video]. YouTube. [Link](https://www.youtube.com/watch?v=URhjOPOKvA8)

5. GetArrays. (2020, June 8). *Full Stack Spring Boot RESTful API with MySQL and Angular* [Video]. YouTube. [Link](https://www.youtube.com/watch?v=1zCvBCqmUuo)

6. Edureka!. (2025, May 3). *Jenkins Tutorial for Beginners – Full Guide to CI/CD* [Video]. YouTube. [Link](https://www.youtube.com/watch?v=ecTqBWP4k88)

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


12. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

13. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

14. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

15. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

16. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

17. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

18. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

19. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

20. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

21. [Insert Author]. (Year, Month Day). *Title of the video* [Video]. YouTube. [Link](URL)

## Link for the YouTube Presentation

