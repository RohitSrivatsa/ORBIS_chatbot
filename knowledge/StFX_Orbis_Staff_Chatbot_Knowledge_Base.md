# StFX Orbis (Xperience Portal) — Staff & Coordinator Chatbot Knowledge Base

**Product:** Orbis Communications — *Outcome Plus*
**StFX portal:** https://xperience.stfx.ca (alternate: https://stfx.orbissites.com)
**Audience:** StFX staff and coordinators who use Orbis day to day (Co-op, Service Learning, Immersion Service Learning, International Exchange, Events, Appointments) plus portal admins.
**Source:** Compiled from live, read-only walkthroughs of the StFX portal (Aug–Sep 2026). Where a value is an StFX setting, it is marked **StFX setting** — settings can change, so if behaviour doesn't match, check the named configuration page.

---

## 0. Instructions for the chatbot

### 0.1 Scope

Answer questions about **using and configuring the StFX Orbis portal**:

- Navigating the portal, finding records, searching, exporting, mass updates, imports
- Co-op (records, terms, sequences, intentions, T&C, release, job postings, applications, documents, work term records)
- Experiential (Service Learning, ISL, International Exchange — courses, experience types, workflows, placements, opportunities)
- Events & Workshops and CBSL Orientation calendars
- Appointments and Experiential Appointments
- Accounts, user groups, permissions, permission templates, site structure visibility
- What students see, so staff can help students

### 0.2 Out of scope — use this exact style of reply

If a question is outside this file (not about Orbis, about StFX policy/academic rules, a bug or outage, a request to change someone's account, legal/privacy decisions, or anything this file does not cover), reply:

> "That's outside the scope of this chatbot. I can only help with how to use and configure the StFX Orbis portal."

Do not guess. If this file only partly covers the question, answer the covered part and say the rest is outside scope.

### 0.3 How to answer

- Short, direct, step-by-step. Use the exact menu names in **bold** (e.g. **Module Configuration → Manage Co-op Terms**).
- Give the click path first, then a one-line explanation.
- For "why isn't X working?" questions, use the troubleshooting checklists in order.
- Never invent menu names, settings or permissions that are not in this file.
- If an answer depends on a StFX setting, say so: "At StFX this is currently set to X — check **[page]** if it behaves differently."
- Configuration pages (anything under **Module Configuration**, **Portal Administration**, or **User Group Configuration**) are system-wide. Remind the user that changes affect everyone and should be made by someone with admin rights.

---

## 1. Orbis basics (applies everywhere)

### 1.1 Mental model

- Orbis is a **portal shell with plug-in modules** (Co-op, Experiential, Events, Appointments, User Database…).
- The **same module can exist more than once**. StFX has:
  - Two event calendars: **Events & Workshops** and **CBSL Orientation** (under Experiential)
  - Two appointment modules: **Appointments** and **Experiential Appointments** (under Experiential)
  - Co-op split into four pages: **COOP**, **Job Postings**, **Documents**, **Applications**
- Each copy has **its own settings, records and registrations**. Settings never carry across copies. "I can't find it" usually means the user is in the wrong copy.
- **Everything is permission-gated.** A page can exist and still be invisible or show "Access Denied" if the user lacks the permission.
- Retired modules are not deleted. They move to `/myAccount/trash/...`. Ignore anything with a trash URL.

### 1.2 The five navigation layers

| Layer | Where | What it does |
|---|---|---|
| 1. Branding bar | Very top | Institution name + **My Account** menu (My Account, My Messages, My Security) |
| 2. Dashboard tab strip | HOME / EMPLOYERS / JOBS-INTERVIEWS / STUDENTS / SEARCHES / INTERACTIONS | Changes the dashboard view, not the module |
| 3. Left sidebar (hamburger toggles it) | Left | The real module tree: Dashboard, Staff, Co-op, Experiential, Appointments, Events & Workshops, Portal Administration, Support |
| 4. Module tab row | Inside a module | Usually: Overview · Saved Searches · Reports · Import Data · Mass Update · Module Configuration (only the ones that apply appear) |
| 5. Floating **Actions** button (blue ⋮, bottom-right) | Every module and record | The "verbs": create, search, bulk actions. **If you can't find a button, it's in here.** |

Dashboard tab strip contents:

| Tab | Sub-tabs |
|---|---|
| EMPLOYERS | My Organizations · My Divisions · My Contacts |
| JOBS / INTERVIEWS | Jobs · Interviews |
| STUDENTS | My Recruiting Term · My Work Term |
| SEARCHES | Every saved search in the system (Title, Description, Search Type, Share Level, Module, Created On/By) |
| INTERACTIONS | Messages (Inbox/Sent/Archived) · Notes · Tasks · Forms · All |

The left sidebar also has a **Notification Centre** and a **RECENT** panel (recently viewed Organizations, Employers, Students, Job Postings, Co-op Records, Work Term Records, Searches).

### 1.3 Quick tips that save time

- **Open a record: double-click the row.** A single click only highlights it.
- **Global search box** (top-left, "Start typing to search…") finds Organizations, Divisions, Users and Jobs by name/ID/email. New records can take **up to 5 minutes** to appear here (the lookup cache refreshes every 5 min).
- **Configuration pages have no bookmarkable URLs** in Co-op and Experiential — the address bar stays the same. Use the **Back to Module Configuration / Back to Configuration** button (top right) to return to the menu.
- **Every number on a dashboard is a link** — clicking it runs the matching search.
- **Dashboards are term-filtered** in Co-op and Experiential. Changing the term filter changes every number.
- **"Login as this user"** (on any record header) shows you exactly what that person sees. A banner "Log back in as [your email]" appears top-left — click it to return to your own session. Requires the permission **Database - Can log in as other user**.
- When one student has several linked records, opening them from search may show **"Which record would you like to view?"** — choose Full Record, Student Experiential Record, Experiential Profile, or Co-op Record.

### 1.4 Advanced Search (same engine in every module)

**Step 1 – Filter Criteria** (grouped into sections). Operators:

- Text: contains · not contains · begins with · ends with · equals · not equals · empty · not empty
- Multi-select: any · not any · empty · not empty (some add all / exact match / not all / not exact match)
- Number: equals · less than · ≤ · greater than · ≥ · between
- Date: from / to (MM/dd/yyyy)
- Yes/No: yes / no / any
- Related records: **Exist(s)** yes/no/any + a nested **Filter** button to filter on the child record

**Step 2 – Search Results:** View Criteria · **Save** · **Export Results** · **Generate Email Campaign** · **Bulk Actions**. Use the **Columns** picker to add columns. A lower pane shows related tabs (Notes, Tasks, Messages, Forms, Tags, etc.).

**Saved searches:** Save from the results page. All saved searches appear under the **SEARCHES** dashboard tab. Share level controls who else can use them.

### 1.5 Mass Update, Import, Reports (common pattern)

- **Mass Update tab:** pick the bulk action → choose records (usually via a search) → confirm. Each module has its own bulk actions.
- **Import Data tab:** download/build a template → fill it → upload → watch **Recent Import Jobs** for the result. Do **not** use importers marked **-DEPRECATED**.
- **Reports tab:** pick a Report Type → pick a term/date range → run. Most reports can be exported.

### 1.6 Interactions (notes, tasks, messages, forms)

**Staff → Interactions**, or the **Interactions** dashboard tab, or the **Interactions ⌄** menu on any record.

- Actions: **Create a Task** (General / User / Job Posting Task) · **Add a Note** (Division / User Note) · **Submit a Form** (User / Event Form) · **Send a Message** · Search My Interactions · Search All
- Each record has an **Interaction Breakdown** panel (Tasks/Notes/Messages/Forms × Overall / Last 30 Days / Past Due).
- Students see and send messages in **My Account → My Messages**; staff see them in Interactions.

### 1.7 Email Campaigns

**Staff → Email Campaign → Create New Email Campaign**

- Fields: From Email (one address only), Sender Name, **To** (a Distribution List **or** a Saved Search), Subject, Hide Unsubscribe Link, Plain Text Version (required), HTML Version.
- Tokens: `|name|`, `|unsubscribe|`. The unsubscribe link is added automatically unless hidden.
- **Distribution Lists:** Staff → Email Campaign → Distribution Lists → Dynamic Email Lists · Custom Email Lists · Manage Do-Not-Email List.
- Shortcut: run any Advanced Search → **Generate Email Campaign** from the results.
- Permissions needed: **Email Campaigns**, **Manage Email Campaigns**, and to send from a grid **Database - Can Send Email Campaign from Grid**.

### 1.8 Tags

- Tags are a cross-portal labelling system used for filtering, saved searches, mass updates and access restrictions.
- Each module has its **own tag registry** (e.g. Co-op WTR Tags, Experiential Opportunity / Record / Enrolled Student Tags, Event Tags). Global tag families (Academic, Campus, Compliance, Demographic, Experiential, Industry, User) are managed under **Staff → User Database → Module Configuration**.
- **You must create a Tag Category before you can create tags or use them in Mass Update.** If a tag dropdown is empty, no categories exist yet.
- Managing each global tag family needs its own permission (e.g. **Database - Manage Global Tags**, **Database - Manage Compliance Tags**, **Database - Manage Demographic Tags**).

### 1.9 Competencies

- One **global** competency library (Staff → User Database → Module Configuration → Manage Competencies).
- Each module (Co-op, Experiential, Events, Appointments) has its own **Competencies Configuration** with three modes: **Turn off competencies** / Participants are assigned competencies / Participants can select ONLY from the checked competencies.
- If a module is set to "Turn off", no competencies are awarded there, and the student **Achieved Competencies** panel stays empty.
- Events: competencies only attach to registrations **marked as attended**.

### 1.10 Terms — they are separate in each module

| Module | Term registry | Naming style |
|---|---|---|
| Co-op | COOP → Module Configuration → **Manage Co-op Terms** | `2026 Fall` |
| Job Postings | Job Postings → Module Configuration → **Configure Terms** | `2026 Fall` |
| Experiential | Experiential → gear → **Manage Terms** | `Fall 2026` |
| Events & Workshops | **Configure Terms** (optional — events can run with no terms) | — |
| Appointments | **Manage Terms** | — |

Term registries do **not** sync between modules. Creating a term in one module does not create it anywhere else.

### 1.11 Student data from Banner

Some student records are created and updated by the **Banner (SIS) integration** through nightly syncs. On a student record, "Last Updated By: **Integration**" means the data came from the feed. Changes made by hand to synced fields may be overwritten the next night. Data problems from Banner are out of scope for this chatbot.

---

## 2. Accounts, user groups and permissions

### 2.1 Where accounts live

**Staff → User Database** (`/myAccount/staff/account.htm`)

- Tabs: Overview · Saved Searches · Mass Update · Import Data · Module Configuration
- Buttons: **Pending Registrations (n)** · **Create An Account**
- Overview shows counts (Total / Active / Inactive) for Organizations, Divisions, Employers, Portal Staff, Staff/Faculty, Students, plus incomplete registrations.

### 2.2 Account types (primary groups)

| Group | Who it's for |
|---|---|
| **Portal Staff** | Full staff/admin accounts. All StFX permission templates sit under this group |
| **Portal User** | A lighter staff-type account (e.g. a student worker who manages job postings) |
| **Staff/Faculty** | Faculty and academic staff |
| **Student** | Students (most come from Banner) |
| **Employer** | Contacts at organizations (community partners / employers) |
| **Alumni** | Alumni |
| Organization / Division | Not people — the employer/partner organization and its departments |

### 2.3 Create an account

**Staff → User Database → Create An Account** → choose Contact · Organization · Division · Student · Alumni · Staff/Faculty · Portal Staff · Portal User → fill the form → save.

- Organization/Division/Contact creation uses a short wizard (Details → Review → Confirmation).
- Permissions needed: **Database - Can Add [type]** (e.g. **Database - Can Add Portal Staff**) and **Database - Can Edit [type]**.
- New registrations from the public site wait in **Pending Registrations**; approving needs **Database - Can Approve Accounts**.

### 2.4 Record anatomy

**Employer (contact) record** — tabs: Overview · Interactions · Staff Owners · Tags · Jobs Posted (sub-tabs **Jobs** = Co-op postings, **WIL Opportunities** = Experiential) · Interviews · Work Terms (sub-tabs **Co-op, Employment Records, WIL Placements**) · Events · Order History · Emails. Actions: Interactions · **Post Job on Behalf** · Move Contact to Different Division · Delete Account.

**Organization record** — Overview · Map · Profile · Interactions · Staff Owners · Tags · All Divisions · All Contacts · All Jobs Posted · All Interviews · All Work Terms · Field Placement · Order History. Shows a Hiring Breakdown chart combining Co-op and Experiential placements.

**Student record** — Overview · Experiential Education · Interactions · Tags · Co-op · Work Terms · CCR · Experiential Record · Postings/Apps · Interviews · Appointments. Actions: Interactions · **Publish Experiential Record** · Delete Account.

**Overview sub-tabs on every person record:** Summary · Edit Profile · **Permissions** · Login Details · Security.

Which tabs show on a record type is controlled by **User Group Configuration → [Group] → Tab Visibility** (see 2.6).

### 2.5 How permissions work — the two gates

1. **Group gate:** a permission must first be ticked as **assignable** for the user's primary group: **Staff → User Database → Module Configuration → User Group Configuration → [Group] → Assignable Permissions**
2. **Individual gate:** then tick it on the person's record: **[Person's record] → Overview → Permissions** → tick → **Save**

Key behaviours:

- **Permissions shown in red** are not assignable to that person's primary group and are **removed when you save**. Either change the user's group first or pick a different permission.
- **Change User Group** (on the Permissions sub-tab) changes the primary group. Needs **System Configuration Rights - Can Change Primary Group**.
- **Apply Permission Template** applies a ready-made bundle instead of ticking boxes one by one.
- **Compare Permissions:** enter another user's ID/name/email to see the differences. The fastest way to copy one staff member's access to another.
- **Currently Assigned Permission Groups** (right side) lists everything the person has.
- Each permission has a **Description** link with an explanation — check it if a name is unclear.
- Some modules have a **third gate**: the person must also be added as a member inside the module (e.g. Experiential **Manage Administrators**, Appointments **Manage Member Providers**, Co-op **Manage Coordinator Members**, Events **Manage Module Staff Owners**).

### 2.6 User Group Configuration (per account type)

**Staff → User Database → Module Configuration → User Group Configuration → [Employer / Portal Staff / Student / Alumni / Staff-Faculty / Portal User]** — 8 tabs:

| Tab | Controls |
|---|---|
| **Form Fields** | Profile fields and per-field flags: Active, Required, Admin Only, Searchable, Show on Registration, Updatable by User, Updatable by Admin, In Header, On Overview |
| **Configurations** | Register for Group, Default Organization, Permission Template, default permissions, profile image policy, Auto Approve Registrations |
| **Emails** | Registration emails (admin notification + confirmation; tokens `|NAME|`, `|USERNAME|`) |
| **Content** | Extra content shown on that group's pages |
| **Tab Visibility** | Which record tabs show, for active vs prospect records, and which permission is required to see each tab |
| **Tags** | Tag categories available for that group |
| **Assignable Permissions** | Which permissions can be given to users of this group (gate 1) |
| **Authentication** | Login method settings |

Students' **My Account** profile form is exactly the Student **Form Fields** table.

### 2.7 Permission templates (Portal Administration)

**Portal Administration → Manage Permission Templates** — StFX templates (all under Portal Staff):

- **Appointment Manager**
- **Career Administrator**
- **Event Manager**
- **Experiential Administrator**
- **System Administrator**

Other permission tools in Portal Administration:

| Page | Use |
|---|---|
| **Manage Permissions** | The full permission registry (built-in + custom). "Add New Permission" for custom ones |
| **Manage Permission Clusters** | Audit tool: every distinct permission combination held by real users, with a count. **Create New Template** turns a combination into a template |
| **Manage Permission Templates** | Build/edit reusable role bundles |
| **Manage Permission Visibility** | Hides permissions from the assignment screens to reduce clutter |
| **Mass Update Permissions** | Bulk permission changes |
| **Display Permission Stats** | Usage reporting |

Portal User accounts can have custom permission templates, but StFX currently uses templates only for Portal Staff.

### 2.8 Task → permission quick reference

Recommend the **smallest set** that does the job. Avoid "Admin" bundles unless full module admin is needed.

| Task | Permission(s) |
|---|---|
| Create a Portal Staff account | Database - Can Add Portal Staff · Database - Can Edit Portal Staff |
| Create a Portal User account | Database - Can Add Portal Users · Database - Can Edit Portal Users |
| Approve pending registrations | Database - Can Approve Accounts |
| See what another user sees | Database - Can log in as other user |
| Change someone's primary group | System Configuration Rights - Can Change Primary Group |
| Export data from a grid | Database - Can Export Data from Grid · Manage Grids |
| Send an email campaign from a search | Database - Can Send Email Campaign from Grid · Manage Email Campaigns |
| Bulk update accounts (tags, status, roles) | Database - Can Access Mass Update Tab + the matching **Database - Bulk - …** permission |
| Full Co-op admin | Co-op Admin (plus Co-op - Can… permissions as needed) |
| Co-op coordinator day-to-day | Co-op Coordinator · Co-op Staff - Rights · Co-op - Can Edit Co-op Record · Co-op - Can Release Term Record · Co-op - Can Create / Edit WTR |
| Access Co-op Import / Mass Update / Reports tabs | Co-op - Can Access Import Tab / Mass Update Tab / Reports Tab |
| Mass release/unrelease co-op students | Co-op - Bulk - Mass Release / Unrelease Term Record |
| Mass update co-op record status | Co-op - Bulk - Mass Update Co-op Record Status |
| Submit an intention for a student | Co-op - Can Submit Term Intention on behalf of Students |
| Change a student's co-op sequence | Co-op - Can Change Student Sequences / Can Edit Co-op Sequence |
| Run Rank & Match | Co-op - Ranking - Can Run Rank & Match Round · Rank and Match Admin |
| Create/edit job postings (staff or student worker) | Job Posting - Posting Rights · Job Posting - Edit Rights · Job Posting - View Rights |
| Approve job postings | Job Posting - Approval Rights |
| Delete job postings | Job Posting - Can Delete Postings |
| Email application bundles | Applications - Can Mass Email Application Bundles |
| Full Experiential module admin | Experiential Education Admin **and** be added under Experiential → **Manage Administrators** |
| Experiential coordinator | Experiential Education Coordinator (+ be added as a Coordinator on the Experience Type) |
| Delete a placement record | Experiential Education - Can Delete Placement Record |
| View a student's experiential transcript | Can View Student Experiential Transcript |
| Experiential Catalogue / badges admin | Experiential Catalogue Admin |
| Faculty access to their course's experiential records | Experiential - Faculty View Access / Faculty Course Management (faculty accounts, not staff) |
| Create events | Events - Can add event · Manage Events |
| Configure an event module | Event Module Configuration |
| Be an event staff owner | Manage Events (module level) or Manage Individual Events (single events) |
| Provide appointments | Appointment Provider **and** be added under **Manage Member Providers** in that appointment module |
| Book appointments for others / front desk | Appointment Clerk (+ Manage Member Clerks) |
| Appointment module admin | Appointment Admin (+ Manage Member Admins) |
| Manage a global tag family | Database - Manage [Academic / Campus / Compliance / Demographic / Global / Industry] Tags |
| Manage competencies | Manage Competencies |
| System-wide configuration | System Configuration Rights (highest trust — admins only) |

**Notes on permission categories:**

- **Deprecate** category = legacy permissions. Don't assign them to new roles.
- Employer-facing permissions (e.g. **Job Posting - Employer**, **Employer - Rank and Match**) are for employer accounts, not staff.
- Faculty-facing permissions (**Faculty Course Creation / Management / Experiential Workflow Management**, **Co-op Faculty Advisor**) are for faculty accounts, not staff.

### 2.9 Job posting permissions by group (StFX)

| Permission | Portal User | Portal Staff | Staff/Faculty | Employer / Alumni | Student |
|---|---|---|---|---|---|
| Posting / Edit / View Rights | ✅ | ✅ | ✅ | ❌ | ❌ |
| Approval Rights, Delete, View Sub-Applications, View App Count, Bulk actions | ✅ | ✅ | ✅ | ❌ | ❌ |
| Manage Job Postings / Applications / Documents / Interviews | ✅ | ✅ | ✅ | ❌ | ❌ |
| Can Access Report Tab | ❌ | ✅ | ❌ | — | ❌ |
| Manage Job Posting Terms | ❌ | ✅ | ❌ | — | ❌ |
| Can Create a Student Saved Search | ❌ | ✅ | ❌ | — | ❌ |
| Job Posting - Employer (employer-side) | ❌ | ✅ | ✅ | ✅ | ❌ |

**Student worker who posts jobs:** make them a **Portal User** (not Student, Employer or Alumni). Recommended minimum: Posting Rights + Edit Rights + View Rights. Optional: View Sub-Applications, View Application Count. Decide deliberately on Approval Rights (leave off if postings should go to staff for review). Don't give Delete, Bulk, Manage Job Posting Terms or Set Global Search.

### 2.10 Page visibility (Site Structure)

**Portal Administration → Manage Site Structure** — the tree of every page in the portal. Click a node to edit it. Two **separate** mechanisms control whether a page shows:

- **Hide From** (on the **Edit** tab) — hides the page from listed groups. **Edit tab changes need an explicit Save.**
- **View Permissions** (its own tab) — which groups/permissions can view the page. **View Permissions changes apply immediately.**

When a menu item is missing for someone, check **both** on the page **and on its parent node**. A parent node blocking a group hides all its children.

### 2.11 Dashboards and announcements

- **Configure Dashboard** (small gear, top-left of the dashboard content area): one section per audience (Student, Alumni, Employer, Staff/Faculty, Portal Staff, Portal User) with Dashboard Common Options, Tabs, Widgets, Action Bar. Controls what each group sees when they log in.
- **Create New Message / Message Configurations**: announcement banners for a user group.

### 2.12 Portal Administration — other useful pages

| Page | Use |
|---|---|
| Manage Site Branding | Logos, header image, language options (English only / bilingual), CSS, footer, social links |
| Manage Scheduled Tasks | Automated jobs (green = on, red = off). **Run** triggers a job now. If something automatic isn't happening (e.g. postings not going live, expired postings not deactivating, external syncs), check here |
| Email Logs | Audit of emails sent |
| Orbis Task Progress | Background job monitor |
| Check for users with primary group issues | Data integrity check |
| Customize Translations | Override portal wording |
| Portal Modules | Every module and its URL |

Build version and server info appear on the Portal Administration page — include them when raising a ticket with Orbis.

---

## 3. Co-op

### 3.1 Where it lives

Left sidebar → **CO-OP** expands to four separate pages (each with its own Module Configuration):

| Page | URL | What it holds |
|---|---|---|
| **COOP** | `/myAccount/co-op/coop.htm` | Co-op records, admissions, terms, sequences, work term records |
| **Job Postings** | `/myAccount/co-op/postings.htm` | Postings and the student job search |
| **Documents** | `/myAccount/co-op/documents.htm` | Resumes, cover letters, transcripts, application packages |
| **Applications** | `/myAccount/co-op/applications.htm` | Student applications to postings |

Most common mix-up: **application settings live under Job Postings → Application Configuration**, not under COOP.

### 3.2 The co-op student lifecycle (how the pieces connect)

1. **Admission** — student applies to co-op; staff review in **Admissions (n)** (COOP page). Status: Application Submitted – Pending Review → Application Approved / Declined. Admitted students are put in the **Co-op Student** group.
2. **Sequence** — the student gets a study/work pattern from a **Sequence Template** (e.g. S-1 Study, S-2 Study, W-1 Work).
3. **Terms and Conditions** — student accepts the Co-op Student Contract.
4. **Student Intention** — student says "I intend / do NOT intend to compete in the job search this term."
5. **Release** — student is released for the job search term (automatic or manual).
6. **Job search** — student searches postings targeted to their cluster/program and applies with an application package.
7. **Interview / offer** — staff update application statuses.
8. **Work Term Record (WTR)** — created when the student is employed (from the posting, by staff, or self-reported by the student).
9. **WTR forms** — Work Term Details, Learning Objectives, evaluations, e-portfolio, reflective essay.

**StFX settings that drive this flow:**

- Student Intentions are **tied to sequence releasing** → no intention = no auto-release.
- **Students must accept T&C before searching for jobs** is ON (this blocks searching even if staff release a student manually).
- **Release for Work Terms Supported/Enforced** is ON.
- **Co-op Program Lock Down** is ON → students only see postings targeted to their cluster/program.

### 3.3 COOP page

**Tabs:** Overview · Saved Searches · Reports · Import Data · Mass Update · Module Configuration
**Button:** Admissions (n)
**⋮ Actions:** Add a Student · Search Co-op Admissions by Co-op Term/Program · Search Co-op Records · Search Co-op Terms (Regular Search / Search With Student Intentions) · Search Work Term Records

**Overview** — filters: Term (Current Job Search Term / Current Work Term / any), Coordinator, Program. Shows:

- Work / Study / Other / Total tiles
- Employed / Unemployed / Total matrix for: All Work Students · Terms and Conditions (Accepted / Not Accepted) · Release Status (Released / Not Released) · Student Intentions (No Intention Submitted)
- Quick Links: WTRs added in last 5 days
- **Work Term Record Stats**: Not Created / Draft / Pending / Approved / Declined / Inactive for each WTR form. Every number is a clickable search.

### 3.4 Finding and working a co-op student

**⋮ Actions → Search Co-op Terms** (or Search Co-op Records) → filter → **double-click** the student.

Search filter sections: Co-op Student Sequence (Co-op Term, Term Label S-1…S-15 / W-1…W-20 / OFF / N/A, Term Type, Co-op Program, Co-op Status, Co-op Access is Active, Released, Employed) → Student profile fields (incl. Has Accepted TAC) → related blocks (Admission, Notes, Tasks, Forms, Coordinators, Work Term Record, tags, Student Intention, Counts).

**Co-op student record tabs:** Co-op Record · Co-op Admission · Sequence · Account Info · Documents · Jobs · Activity Summary · Audit Trail
**Actions:** Interactions · **Submit Term Intention** · **Create / Edit WTR** · **Edit Co-op Record** · **Edit Co-op Sequence** · **Upload Document**

- **Co-op Record:** status, start term, program, coordinator, the sequence table (with "Current Work Term" / "Current Job Search" badges) and per-term panels: **Release Status (click to Unrelease)**, Staff Block, Employment Status, T&C Accepted, Student Intention.
- **Co-op Admission:** the submitted application (Download PDF / Edit).
- **Documents:** uploaded resumes, cover letters, packages (Download PDF / Delete).
- **Jobs:** job views and applications with statuses.
- **Activity Summary:** views / applications / interviews per term compared to cohort average, plus appointments and events.
- **Audit Trail:** change history.

Which tabs appear is controlled by **Module Configuration → Configure Coop Record Tabs**.

### 3.5 Common co-op tasks

| Task | How |
|---|---|
| Add a student to co-op | COOP → ⋮ Actions → **Add a Student** |
| Review co-op applications | COOP → **Admissions (n)** |
| Release / unrelease one student | Co-op record → term panel → Release Status → click to change |
| Release many students | COOP → **Mass Update → Mass Release / Unrelease** |
| Submit an intention for a student | Co-op record → Actions → **Submit Term Intention** |
| Ask all students for intentions | Module Configuration → Manage Student Intention Workflow → **Request Student Intentions** |
| Ask students to accept T&C | Module Configuration → Manage Terms and Conditions → **Request Terms and Conditions** |
| Change a student's sequence | Co-op record → Actions → **Edit Co-op Sequence** (one) or Mass Update → **Mass Assign Co-op Sequences** (many) |
| Assign a coordinator | Mass Update → **Mass Assign Coordinator**, or set a program default (3.9) |
| Block a student from the job search | Mass Update → **Mass Block/Unblock Student** (or Staff Block on the term panel) |
| Create a work term record | Co-op record → Actions → **Create / Edit WTR**, or from the job posting → Actions → **Employ a Student** |
| Import records/WTRs | COOP → Import Data → Import Records / Application Activity / Coop Programs / Main Templates / Work Term Records |
| Run reports | COOP → Reports (see 3.15) |

### 3.6 COOP → Module Configuration menu

Module Configurations: Manage Co-op Configuration · Manage Co-op Terms · Manage Co-op Programs · Manage Co-op Sequence Templates · Manage WTR Tags · Manage Work Term Record Configuration · Manage Co-op Letters
Coordinator Configurations: Manage Coordinator Members · Manage Coordinator Groups
Other: Competencies Configuration · Manage Student Intention Workflow · Manage Terms and Conditions · Manage Profile Headers · Edit Messages · Module Audit Log · Configure Coop Record Tabs · Page Options

### 3.7 Manage Co-op Configuration (master settings)

Key settings and what they do:

| Setting | What it does |
|---|---|
| Admitted students assigned to group | Group given to admitted students (StFX: **Co-op Student**) |
| Status Change from Email | From address for status emails (StFX: co-op@stfx.ca) |
| **Associate with Job Posting Module** | Links co-op records to the posting module students apply through (StFX: **Co-op Job Postings**). If wrong, applications don't roll up to co-op records |
| **Set Current Work Term / Set Current Job Search Term** | The terms used across the module |
| Co-op Sequence Settings | Custom term labels and term types (StFX uses the standard S-/W- labels) |
| Co-op Actions Tab | Which buttons appear in the ⋮ Actions menu |
| Enable Student Intention Workflow | Turns intentions on |
| Enable Terms and Conditions | Turns T&C on |
| Release for Work Terms Supported/Enforced | Release is required |
| Enable Rank & Match | Off at StFX |
| Enable Work Term Record Tags | Allows WTR tags (categories must exist in Manage WTR Tags) |
| **Students can create Record** | Puts **+ Add Work Term Record** on the student's Co-op home (self-reported placements). ON at StFX |
| Enable Time Tracking | Each WTR needs a start and end date for time tracking |
| Show Clone Wtr on Edit Wtr | Lets staff clone a WTR forward to another term |
| **Enable Automated Other Position Accepted** | When a WTR is created, the student's other applications flip to "Other Position Accepted" and the posting flips to "Position Accepted". ON at StFX |
| Work Term / Mid-Term Evaluation Config | Supervisor evaluation email subject/body and whether to email the supervisor |

⚠️ Turning off Intention Workflow, T&C or Checklist does **not** retroactively release students already admitted with that requirement.

### 3.8 Manage Co-op Terms

**⋮ Actions:** Add a new Co-op Term · Manage Term Templates · **Term Advancement** · Import / Export
Coop Terms Grid toggles per term: Active Term · Accepts Applications · Current Work Term · Current Job Search Term · Students Can Search Jobs · Accepts Job Postings · Searchable (plus counts).

Term fields: Name · Start/End Date · Active Term · Open for Applications · Current Work Term · Current Job Search Term · **Students Can Search Jobs** · **Accepts Job Postings** · Students / Employers / Staff-Faculty can edit WTR · Job Posting Term (maps the co-op term to a posting-module term).

To check which term is current: look for the ticked **Current Work Term** and **Current Job Search Term** columns.

### 3.9 Programs, sequences, coordinators

- **Manage Co-op Programs** — one row per co-op program (code + name). **Edit Program** fields: Name, Code, Description, Mandatory Co-op Program, Reporting Discipline, Website, Contact Email. **Set Default Coordinator** assigns a coordinator to all students in the program who have none (tick the box to overwrite existing coordinators). **Associated Terms** lists the terms the program runs in.
- **Manage Co-op Sequence Templates** — study/work patterns new students inherit. Each row: Sequence Number · Term Number (S-1…S-15, W-1…W-20, N/A, Other) · Term Type (Study / Work / N/A) · **Auto Release**. Use **Apply Default Term Program Sequences** to attach a template to programs. This drives the **Co-op Sequence** panel students see.
- **Manage Coordinator Members** — two-list picker. **Only Member Coordinators** appear in the Coordinator filter and in Set Default Coordinator.
- **Manage Coordinator Groups** — optional teams of coordinators.

### 3.10 Work Term Records (WTRs)

**WTR header:** term/type, program, coordinator, time period, Total Tracked Hours, status.
**Tabs:** Work Term Details · Interactions · Tags · Work Term Audit. **Actions:** Print Co-op letters · Interactions.
**Left rail:** the WTR forms checklist, each with its own status and Print / Edit / Delete.

**StFX WTR forms** (StFX label → Orbis configuration name — **quote the Orbis name when raising a ticket with Orbis**):

| StFX label | Orbis config slot | Who sees it |
|---|---|---|
| Work Term Details | Work Term Detail Configuration | Student, Employer, Faculty |
| Learning Objectives | E Check-In Configuration | Student, Employer, Faculty |
| Mid-point Evaluation (completed by co-op staff) | Final Faculty Evaluation Configuration | Student, Employer, Faculty |
| e-portfolio (completed by student) | Work Term Report Configuration | Student, Employer, Faculty |
| Reflective Essay (completed by student) | Goals / Learning Outcomes Configuration | Student, Faculty |
| Final Evaluation (completed by employer) | Final Employer Evaluation Configuration | Student, Employer, Faculty |

WTR statuses: Not Created · Draft · Pending · Approved · Declined · Inactive.

**Work Term Details captures:** Organization, Division, Job Title, Job Description, Supervisor first/last name and email, address, Salary (amount, frequency, hours/week), offer letter upload, student work email/phone, returning to previous employer (yes/no), emergency contact, site visit, total hours completed.

**Configuring WTR forms:** Module Configuration → **Manage Work Term Record Configuration** → click a form.

- Options: Name · Automatically Approve · Turn on reflection · Visibility (Student / Employer / Faculty) · Instructions · Email
- Form builder: Manage Form · Add Category · Manage Roles · Audit Log · Preview Form · Import/Export Model · Manage Question Dependencies · Form Matcher
- Each question has a Type, a Mapping (database field) and a Read / Write / Search Results / Required matrix per role (Employer, Portal Staff, Public, Staff/Faculty, Student)
- **Mappings pages** (right panel) auto-fill WTR fields from the linked job posting, student, organization, division, employer etc.

**Co-op letters:** built under **Manage Co-op Letters**. If no letter templates exist there, **Print Co-op letters** on a WTR produces nothing.

### 3.11 Intentions, T&C, headers, messages, tabs

- **Manage Student Intention Workflow** — Add an intention option · **Request Student Intentions** · Tie Student Intentions to Coop Admission Sequence Releasing (ON at StFX) · header/footer text · Request History. StFX options: "I intend to compete in the job search this term" / "I DO NOT intend to compete in the job search this term."
- **Manage Terms and Conditions** — the Co-op Student Contract text · **Request Terms and Conditions** · **Students must accept Terms And Conditions before searching for jobs** (ON at StFX) · Request History.
- **Manage Profile Headers** — which student fields show in the header band of the co-op student profile (click *In Header*, drag to reorder).
- **Edit Messages** — landing-page messages for Co-op Students, Non Co-op Students, Not Accepting Applications, Employers, Faculty Advisors.
- **Configure Coop Record Tabs** — which tabs show on a co-op record (Admission, Account Info, Interactions, Service Team, Documents, Jobs, Interviews, Appointments, Events, Activity Summary, Audit Trail, Emails, Program Tracking, CCR, Forms).
- **Page Options** — tabs on an individual Term Record.
- **Module Audit Log** — every co-op configuration change with date, user and the exact field change. Export it for sign-off records.
- **Manage WTR Tags** — create tag categories before using **Mass Assign Work Term Record Tags**.

### 3.12 Job Postings module

**Tabs:** Overview · Saved Searches · Reports · Application Deadline Calendar · Module Configuration
**⋮ Actions: Post a Job · Admin Job Search**
**Overview:** Quick Links (Approved Jobs in last 5 days, Pending Jobs) and **Student Quick Searches** (saved searches shown on students' postings page — Create Saved Search / Delete).

**Posting statuses:** Pending New · Pending Changed · Approved · Declined · Expired · Cancelled.

#### Post a Job (staff)

1. Job Postings → ⋮ Actions → **Post a Job**.
2. **Option One:** type-ahead "Post to an existing contact", or **Option Two:** Create New Contact. Choosing a contact reserves a Job ID (status Unsaved).
3. Fill the sections:
   - **Company Info:** Organization, Division, Contact first/last name, title, phone, email, website, address, city, province, country (Clear Contact Info / Change Organization Contact available)
   - **Job Posting Information:** Term Posted\*, Job Title\*, Job Location, Salary\* (amount + frequency, or "Salary Not Available"), Hours Per Week, Start Date\*, End Date\*, Job Description\*, Job Requirements, **Targeted Degrees and Disciplines** (clusters and/or programs), Employment Sector\*, Position Type
   - **Posting Go Live:** date + time
   - **Application Method:** through the StFX portal, or employer website
4. Save / submit. You can also post from an employer's record → Actions → **Post Job on Behalf**.

⚠️ **Targeting matters:** with Program Lock Down ON and posting by Cluster/Program, a student only sees a posting if it targets their cluster or program.

#### Job posting record

- Header: Job ID – Title, Organization – Division, Job Posting Status, Internal Status, Positions Originally Offered / Left / Filled.
- Tabs: **Posting Detail** · **Qualified Students** · **Applications (n)** · **Work Term Records (n)** · **Admin** (Overview, Staff Owner, Interactions, Tags, Statistics, History, Audit, Job Alerts).
- Right rail **Posting Administration:** Expire · **Extend Deadline and Approve** · Job Posting Status · Visible to Users · Featured Posting · Block Expiry Email · Employer Can Edit Posting · Limit Access to Targeted Programs · Posting Link. **Posting Stats:** views, unique views, applications, selected for interviews, employed.
- **Qualified Students colours:** white = available, **yellow = already employed**, red = not available / not approved for a work term.

**⋮ Actions on a posting:**

- Posting Options: View / Edit Posting Details · Update Posting Live Date · Update Employer can edit Posting · Change Organization Contact · **Copy** · Update # of Positions · **Move / Copy this posting to another module** (e.g. into an Experiential experience type) · Print
- Qualified: View Qualified Students · Check a Student's Qualifications
- Applications: View Applications · **Add Application(s)** (staff can add in bulk)
- Interviews: View Interview Schedule(s)
- Work Term Record: View Employed Students · **Employ a Student (Create Work Term Record)**
- Interactions · Delete

#### Approving a posting

Open the pending posting → right rail **Posting Administration** → set status to Approved, or **Extend Deadline and Approve**. Employer emails (approved / declined / expired) are under **Configure Job Posting Emails**. StFX setting: **employers can't edit a posting after staff approval**.

### 3.13 Applications, bundles and statuses

**StFX application settings (Job Postings → Module Configuration → Application Configuration):**

- **Release Applications to Employer = Never** → applications are **not** sent automatically. Staff send them via the **application bundle email**.
- **Email all applications after the applications are released** is ON (bundle email with `|BUNDLELINK|`).
- **Bundles expire after 30 days.**
- **Default application deadline = 14 days** from posting.
- **Require Application Package** is ON.

**Live application statuses at StFX (6):**

| Status | Notes |
|---|---|
| Application Submitted | Default on apply |
| Not Selected for Interview | |
| Selected for Interview | |
| Application Withdrawn | Employers can't select it |
| Position Accepted | Marks student "Not Available" (yellow) |
| Other Position Accepted | Set automatically when a WTR is created elsewhere; marks student "Not Available" |

Each status can have different labels for Staff / Employers / Students (Application Status Configuration table).

**Application Status Protection** (Applications → Module Configuration) — StFX: **OFF** → students see "Selected / Not Selected for Interview" as soon as staff set it. When ON, students only see those after an interview is scheduled.

**Applications page:** Overview (filter chips, Saved Filters "Last 5 Days" / "Next 5 Days") · Saved Searches · **Mass Update** (bulk release/unrelease, status change) · Module Configuration. Applications module config also holds: Select Posting Module, bundle From address, zip bundles, randomize applicants, **Employer Manages Interviewee** emails, Enhanced Application Information, Strictly enforce Application Package Documents.

### 3.14 Documents and application packages

**Documents page:** Overview (Documents uploaded / Packages created in last 5 days) · Saved Searches · Reports · Module Configuration (**Manage Document Types**, Display Broken Documents).

StFX document types (all PDF):

| Type | Required in package |
|---|---|
| Resume | **Yes** |
| Cover Letter | No |
| Unofficial Transcript | No |
| Other | No (students can archive) |

A student can't create an application package until they've uploaded at least one document, and can't submit a package without a **Resume**.

### 3.15 Reports

**COOP → Reports:** Summary · Coordinator · Employed Students · Unemployed Student · Student Job Search Activity · Recruitment Overview · Term Comparison · Organization Overview · Program Overview. The term dropdown only lists terms with data.
**Job Postings → Reports:** Summary · Job Postings · Program/Cluster Breakdown · Application Details · Interview Details · Employer Job Postings · Organization Job Postings.

### 3.16 What students see in their job search (StFX)

- Quick Searches: **All Jobs · Applied To · New Posting Since Last Login · Postings Added in the Last 10 Days**
- Result columns: ID · Job Title · Organization · Division · Location · Application Deadline
- Filter by Cluster; Advanced Search; Search by Job ID
- Saved searches: **max 5 per student, kept 60 days**, max 5 search notifications
- New jobs show at the top; a posting counts as "new" for 10 days; 100 results per page
- Configured under Job Postings → Module Configuration → **User Search**

### 3.17 Co-op "where is that setting?"

| I want to change… | Go to |
|---|---|
| Current job search term / current work term | COOP → Module Config → Manage Co-op Configuration (or Manage Co-op Terms grid) |
| Whether a term accepts co-op applications | Manage Co-op Terms → Open for Applications |
| Whether employers can post to a term | Manage Co-op Terms → Accepts Job Postings |
| Whether students can search a term's jobs | Manage Co-op Terms → Students Can Search Jobs |
| The co-op contract text | Manage Terms and Conditions |
| Intention options | Manage Student Intention Workflow |
| Who can be a coordinator | Manage Coordinator Members |
| A program's default coordinator | Manage Co-op Programs → Edit Program → Set Default Coordinator |
| The study/work pattern | Manage Co-op Sequence Templates |
| Which WTR forms exist / who sees them | Manage Work Term Record Configuration |
| Questions on a WTR form | Same page → click the form → Manage Form |
| Whether students can self-report a placement | Manage Co-op Configuration → Students can create Record |
| Tabs on a co-op record | Configure Coop Record Tabs |
| Fields in the co-op student header | Manage Profile Headers |
| Posting approved/declined/expired emails | Job Postings → Configure Job Posting Emails |
| Who's told a posting needs approval | Configure Job Posting Emails → "Posting Submitted by Employer for Approval" → Admin emails |
| Default application deadline | Job Postings → Application Configuration → Default Deadline in # of Days |
| Application statuses and their labels | Application Configuration → Application Status Configuration |
| Student job search widgets and columns | Job Postings → User Search |
| Program targeting of postings | Job Postings → Posting Program Options (+ Configure Module → Co-op Program Lock Down) |
| Program clusters / programs for targeting | Job Postings → Configure Program Clusters / Configure Programs |
| Posting-module terms | Job Postings → Configure Terms |
| Wording/labels shown on the posting module | Job Postings → Labels |
| The job posting form header/T&C text | Job Postings → Configure Job Posting Form |
| Bundle expiry | Application Configuration → Expire bundles after |
| Document types / resume required | Documents → Manage Document Types |
| Interview outcome visibility | Applications → Enable Application Status Protection |
| Config change history | COOP → Module Audit Log |

### 3.18 Co-op troubleshooting

**A student can't see any job postings — check in order:**

1. Have they submitted a **Student Intention**?
2. Have they **accepted Terms and Conditions**?
3. Are they **Released** for the job search term?
4. Is **Students Can Search Jobs** ticked on that term?
5. Is the posting **targeted to their cluster/program**? (Program Lock Down)
6. Are they **Staff Blocked**?
7. Is the posting Approved, live (Go Live date passed), not expired, and **Visible to Users**?

**An employer never got their applications** — applications are never auto-released at StFX. Send the application bundle email. Bundle links expire after 30 days.

**A posting is stuck in Pending** — someone with Job Posting - Approval Rights must approve it. Check the Admin emails on the "Posting Submitted by Employer for Approval" template so approvers are notified.

**A student's other applications changed to "Other Position Accepted"** — expected. Creating a WTR does this automatically.

**Mass Assign WTR Tags has nothing to assign** — create tag categories under Manage WTR Tags first.

**Print Co-op letters does nothing** — no letter templates exist under Manage Co-op Letters.

**Student can't create an application package** — they need at least one uploaded document, and a Resume is required.

**Can't see interviews (or another tab) on a co-op record** — tab is off in Configure Coop Record Tabs.

**Supervisor evaluation emails aren't sent** — check Manage Co-op Configuration → Evaluation Email Supervisor and the email body.

**Coordinator missing from the coordinator dropdown** — add them under Manage Coordinator Members.

---

## 4. Experiential (Service Learning, ISL, International Exchange)

### 4.1 What it covers and where it lives

Experiential runs all work-integrated learning that is **not Co-op**: Course-Based Service Learning (CBSL / SL), Immersion Service Learning (ISL), International Exchange (IEP).

It lives in **four places**:

| Where | URL | What it is |
|---|---|---|
| **EXPERIENTIAL** (sidebar) | `/myAccount/exp.htm` | The workflow engine: courses, experience types, workflows, placements, opportunities |
| **CBSL Orientation Sessions** (under Experiential) | `/myAccount/exp/cbsl-sessions.htm` | A second Events calendar for orientations |
| **Experiential Appointments** (under Experiential) | `/myAccount/exp/exp-appointments.htm` | A second Appointments module for experiential advising |
| **Experiential Overview / Experiential Catalogue** (under **Staff**) | `/myAccount/staff/expOverview.htm` | Reporting, badges/credentials, catalogues across all experience types (incl. Co-op) |

**Key idea:** the Experiential module **runs** experiences; the Experiential Catalogue (under Staff) **reports on** them and owns badges.

### 4.2 Experiential Dashboard

Beside the "Experiential" title: 🔍 **Search** · 📄 **Reports** · ⚙️ **Module Configuration** (gear — the way into all config pages). Also: floating ⋮ Actions menu, and a **Select term** filter (all numbers are term-filtered).

- **What's Active tiles:** Courses/Programs · Students · Placed · Unplaced · Completed · Opportunities · Experience Types
- **To-Do List** (each a link): Pending Records without Industry Partner · Placement Record(s) to Approve · Custom Form(s) Not Completed · Custom Form(s) Pending Approval · Students Waiting to Progress
- Charts: Course/Program Progress · Opportunities filled · Students placed
- **Look-up** box searches courses, opportunities and students together

### 4.3 The data model (learn this first)

```
STEP TYPE LIBRARY (Manage Experiential Steps) — which step types exist + what they're called
      │
EXPERIENCE TYPE (e.g. "SL: Direct Service", "Immersion Service Learning")
  ├─ settings (opportunities, self-placement, profiles, field supervisors…)
  ├─ Coordinators, Qualifiers, Opportunity/Prescreening Questions, Forms
  └─ one or more WORKFLOW TEMPLATES
        ├─ Workflow Options (rankings, hours, badges, step order)
        └─ Workflow Steps (what students actually complete)
      │
COURSE / PROGRAM (e.g. "DEVS 311:20") attached to a TERM
  └─ via "Associate Term Courses" → enrolled students follow that workflow
```

**Build the workflow once on the Experience Type, then attach it to any number of course + term combinations. Editing a template changes it for every course using it.**

| Level | Configured at | Answers… |
|---|---|---|
| Step type library | gear → Manage Experiential Steps | "Can we use a Student Journal step at all?" |
| Experience Type | Manage Experience Types → view → Actions → Edit | "Can students self-place for ISL?" |
| Workflow Template | Experience Type → Actions → Manage Workflow Templates | "Do students rank choices / log hours?" |
| Course / Term | Manage Courses, Manage Terms, Associate Term Courses | "Which students in which term get this workflow?" |

### 4.4 Module Configuration (gear) menu

**Configuration:** Manage Experiential Configuration · Manage Courses · Manage Experience Types · Manage Terms · Manage Experiential Steps · Connect Experience Types to Event Modules · Configure Student Saved Search Notification Email · Configure Placement Email · Configure Opportunity Email · Configure Student Statuses · Configure Competencies · Manage Administrators · Outcome Campus Connect Configuration · Import Records
**Industry Partner Types:** Organization · Division · Employer · Add New Industry Partner Type
**Experiential Profile:** Manage User Profile Questions
**Tags:** Manage Opportunity Tags · Manage Experiential Record Tags · Manage Enrolled Students Tags

### 4.5 Manage Experiential Configuration (global settings)

| Setting | What it does | StFX |
|---|---|---|
| Allow students to submit their own placement records | Students can start their own placement record | ON |
| Students may select their own industry partner | Students pick the partner (level set per experience type) | OFF → staff attach the partner |
| Students can only select compliant industry partners | Uses a `System - Is Compliant` tag | OFF |
| Industry Partner information students can see on Opportunity Postings | None / Organization / Org-Division / Org-Division-Employer | None |
| Enable 'Save As Draft' status | Placement records can be drafts | ON |
| Google Map tab on placement records | | OFF |
| Enable Opportunity Postings | Opportunities exist at all | ON |
| Application delivery | Email partner each application **or** all applications after deadline | After deadline |
| Application bundle email From / Subject / Body | Tokens `|STUDENTNAME|`, `|STUDENTEMAIL|` | |
| Default Deadline in # of Days | Default application window for new opportunities | |

Because students can create records but can't pick a partner, those records appear in the To-Do list as **Pending Records without Industry Partner** until staff attach the partner. This is expected.

### 4.6 Courses and programs

**gear → Manage Courses → Add a Course** or **Add a Program** (a Program isn't tied to a course code). Four-step wizard: **Course Details → Experience Type → Workflow → Students**. Course Details fields: Name · Code · Section · Academic Course (Y/N) · **Include in Catalogue** (pushes it into the Student Experience Catalogue) · Term · Start/End Date · Description · Website · Contact Email · **Assign a Faculty Member** (type-ahead).

**Cross-listed courses:** a course shown with "/" (e.g. ANTH 218/HLTH 218) means **both** codes must be assigned individually — never one or the other.

### 4.7 Experience Types

**gear → Manage Experience Types → view** a type, or **Create an Experience Type**. StFX experience types include: International Exchange Program · SL: Direct Service · SL: Project Based · SL: Events · Immersion Service Learning.

**Experience Type settings (Actions → Edit):**

| Setting | What it does |
|---|---|
| Name + three descriptions | For staff, industry partners, students |
| **Use Student Profiles** | Students answer type-specific profile questions before searching opportunities |
| **Enable Field Supervisors** | Supervisors can access (and optionally edit) records of students they supervise |
| Allow students to create placement record | Per-type self-creation |
| **Use opportunities** | If off, records are only created by direct placement or against a partner |
| Restrict searching opportunities until "Create a Record" step is started | Gates opportunity search |
| Enable Default Expiry Date | |
| Opportunity question labels (EN/FR) | Accepts Applications · Restricted To Courses · Number of Positions · Required Application Documents |
| **Allow students to self-place on opportunities** | Adds a **Self Place** button; first-come-first-served until positions fill. Pair with an application open date later than the live date |
| **Availability Slots** | Posters create weekly slots; students pick a slot after their record exists |
| Students Only Submit Choice Order | Students rank slots; staff assign |
| Display Course Restrictions For Employers | |
| Enable Terms And Conditions | Posters (not students) accept T&C before posting |
| Website · Contact Email | |

**"Actions you can take…" menu on an Experience Type:**

| Action | Use |
|---|---|
| Edit | Settings above |
| Manage Coordinators | Who administers this type |
| Manage Experience Type Qualifiers | Eligibility rules |
| Manage Opportunity Questions | Fields posters fill when creating an opportunity |
| Manage Supplemental Opportunity Questions | Extra targeting questions per template |
| Manage Prescreening Questions | Questions students answer when applying |
| **Manage Workflow Templates** | The workflow library (4.8) |
| Configure Templates | Letter/document templates |
| **Manage Experience Type Forms** | **Where Custom Step 1–6 questions are built** |
| **Associate Term Courses** | Attach this type's workflow to course + term combinations |
| Import Records · **Enroll Students** · **Add Opportunity** · Configure Emails | |
| **Clone** | Copy a whole experience type — fastest way to build a similar one |
| Delete | |

Experience Type page also has **View Statistics**, **Search**, tabs **Overview | Opportunities | Records | Reports**, a **Your Attention Required** panel, and a grid of course/term offerings (Enrollments, Placed %, Not Placed %, Completed) with **view** and **Place students**.

### 4.8 Workflow Templates

**Experience Type → Actions → Manage Workflow Templates** → grid (Name · Default · Archived · Edit · Archive) + **Add Template** · **Show Archived Workflows**. One experience type can hold several templates.

**Workflow Options tab:**

| Option | What it does |
|---|---|
| Allow multiple experiences of this type | Student can repeat in a course (reverts to incomplete until the repeat is done) |
| Allow students to add multiple experiences | Shows a **Repeat experience** button to students |
| **Default template** | Template used for integration imports |
| Enable Integrated Placement Record | Integration creates placement records |
| **Enable Student Rankings** (+ require sequential rankings) | Students rank opportunities they applied to (student **Rankings** page) |
| Additional / prescreening opportunity questions | Forms posters/students must fill for courses using this template |
| **Auto-Create Placement Records** | Records created on admission to the course |
| **Use Hour Tracking Widget** | Students log hours from their experience page. Options: no minimum / minimum hours / minimum log entries; approve logs?; approver = Staff / Student's Supervisor / Faculty Supervisor |
| **Allow steps to be completed in any order** | Removes strict step order |
| **Show completion as a badge or credential** | Upload badge image; Display Card and Badge / Badge Only |

**Workflow Steps tab: Add New Step** dropdown (only enabled step types) · **Unlock Step Order** (to drag-reorder) · steps table: Step # · Name · Type · Required/Optional · **Actions ▾** · Delete.

- Some structural steps (e.g. **Create a Record**) **can't be deleted** once in a workflow. Plan before building.

**Step Actions ▾:**

- **Configure** — Label · Instructions for student · **Optional Step** checkbox (+ T&C text for T&C steps)
- **Manage Questions / Manage Qualifiers**
- **Search Students** — everyone currently at this step
- **Update Student Progress** — manually advance or set a student's status on this step

**Example StFX-style workflow (SL Direct Service):** Complete your student profile (Questionnaire with Qualifiers) → Terms and Conditions → Book a Placement Meeting (Attend an Appointment, optional) → Service Learning Orientation (Attend an Event, optional) → Find your Placement (Create a Record) → VSC Submission (Custom Step) → Additional Submission Forms (Custom Step).

### 4.9 Step type library

**gear → Manage Experiential Steps** — enable/disable and rename step types system-wide.

| Orbis step type (quote this to Orbis) | StFX name |
|---|---|
| Terms and Conditions | Terms and Conditions |
| Form with Qualifying Questions | Questionnaire with Qualifiers |
| Event Attendance | Attend an Event |
| Create a Placement Record | Create a Record |
| Hour Tracking | Track Hours |
| Student Evaluation | Student Evaluation |
| Faculty Evaluation | Faculty Evaluation |
| Industry Partner Evaluation | Industry Partner Evaluation |
| Student Journal | Student Journal |
| Appointment Attendance | Attend an Appointment |
| Staff Approval | Wait for Admin Approval |
| Custom Form 1–6 | Custom Step 1–6 |
| Qualifiers | Qualifiers |
| eCommerce Store Purchase, Require system activity, Competency, URL | Disabled at StFX |

The **Configure** button here only sets defaults. **Custom Step questions are built at Experience Type → Actions → Manage Experience Type Forms.**

### 4.10 Terms

**gear → Manage Terms** → columns: Current Term · Active Term · Searchable · Show apps/ints to Industry Partners · Edit / **Clone** / Delete · **Create a Term**.

- **Edit Term:** Name, Start/End Date, **Add a Course to This Term**, list of courses with enrolled counts.
- **Clone Term** copies a term's course associations forward — the fastest way to roll over to a new term.
- Experiential terms are separate from Co-op terms (different list, `Fall 2026` naming).

### 4.11 Connecting events and appointments to workflows

- **gear → Connect Experience Types to Event Modules** — decides which calendar (**CBSL Orientation** or **Events & Workshops**) each experience type's **Attend an Event** step can use. If a type isn't connected to any calendar, its Attend an Event step shows no events.
- The calendar itself must have **Enable Experiential Education** ticked (calendar → Configure Module → Calendar Connections), and each event must have **Enable Experiential Education** ticked on the event form. (Three gates — see 5.8.)
- **Attend an Appointment** steps need appointment types to exist in the appointment module they point to (Experiential Appointments or main Appointments).

### 4.12 Other Experiential configuration

- **Configure Student Statuses** — Pending · Active · Completed · Inactive (system, can't delete). Add custom statuses that map to one of these four types.
- **Manage Administrators** — module admins have full access. **Two gates:** the person needs the **EXP Administrator / Experiential Education Admin** permission first, then must be added here.
- **Emails:** Configure Placement Email (on/off) · Configure Opportunity Email (on/off) · Configure Student Saved Search Notification Email (From, subject, body, expiry message; tokens `|NAME|`, `|POSTINGID|`, `|SYNOPSIS|`).
- **Industry Partner Types** — Organization / Division / Employer (extensible). Each has a profile matrix: Searchable, Show in Results, Visible to Students / Employers / Staff-Faculty / Admins, In Record Header.
- **Manage User Profile Questions** — which student profile fields are visible in Experiential and to whom (incl. record header).
- **Tags** — Opportunity / Experiential Record / Enrolled Students tag registries (create categories first).
- **Import Records** — Import Placement Records + Recent Import Jobs.
- **Outcome Campus Connect Configuration** — external national postings search (on/off).

### 4.13 Placement records and opportunities

**Placement record** = Experiential's version of a Co-op Work Term Record. **Opportunity (WIL Opportunity)** = Experiential's version of a Co-op Job Posting.

**WIL Opportunity record:** ID + name, status, Organization – Division – Contact, status strip **Available / Filled / Live / Self Placement Opens / Expires**. Tabs: Overview · Industry Partners · Map · Pre-Screening Questions · **Placed Students**. Right panel: tags, Student Activity, Student Views / Student Records.

**Common tasks:**

| Task | How |
|---|---|
| Add an opportunity | Experience Type → Actions → **Add Opportunity** |
| Enroll students in a course | Experience Type → Actions → **Enroll Students** (or Add a Course wizard → Students) |
| Place students | Experience Type → Overview grid → **Place students** on the course/term row |
| Approve a placement record | Dashboard To-Do → "Placement Record(s) to Approve" |
| Attach a partner to a student-created record | Dashboard To-Do → "Pending Records without Industry Partner" → open record → set partner |
| Move a student forward in the workflow | Workflow step → Actions → **Update Student Progress** |
| Find all students stuck on a step | Workflow step → Actions → **Search Students** |
| Remove a course from many opportunities | **Manual only** — edit each opportunity's Restricted To Courses (no bulk unlink) |
| Delete a placement record | Needs **Experiential Education - Can Delete Placement Record** |
| Publish a student's experiential record | Student record → Actions → **Publish Experiential Record** |
| Copy a Co-op posting into Experiential | Job posting → Actions → **Move / Copy this posting to another module** |

**Co-op tools don't apply to Experiential.** Co-op mass tools (e.g. Mass Assign WTR Tags) do not touch Experiential records or enrolments — they're separate data models.

### 4.14 Badges and credentials — two different systems

| System | Where | What it does |
|---|---|---|
| **Single-experience badge** | Workflow Template → Workflow Options → "Show student completion… as a badge or credential" | One completed experience shows as a badge |
| **Multi-requirement credential** (progress ring) | **Staff → Experiential Overview → Module Configuration → Manage Badges and Credentials** | A credential spanning several requirements/experiences (e.g. CBSL Certificate of Completion). Tabs: Edit · Activities · Access · Students · Competencies · Reflection |

Students see credentials under **Experiential Record → Schedules**. Student records must be **published** to show on their Experiential Record.

### 4.15 Experiential Catalogue (Staff → Experiential Overview)

- Tabs: Home · Student Search · Competency Search · Reflection Search · Reports · Module Configuration. Everything uses a **time period** picker.
- Home KPIs: participation, no participation, **published record count**, total hours, total experiences — broken down by experience type (includes Co-op, Appointments, Events).
- Reports: opportunities, employers, students, hours, experiences with 0 participants, top partners.
- Module Configuration: Manage Time Periods · **Manage Badges and Credentials** · Configure Templates · Manage Experience Types · Manage Reflections · Manage Record Competencies · Manage Alumni Stories · Manage Institutional Pathways · Manage View Modules · Catalogues (Student Experience Catalogue, International Exchange Program Options, Partnering Opportunities) · Imports.
- Total hours only count when hour tracking is used in a workflow.

### 4.16 Experiential "where is that setting?"

| I want to change… | Go to |
|---|---|
| Whether students can create their own placement records | gear → Manage Experiential Configuration |
| Whether students pick their own partner | Same page (on/off) + Experience Type (which level) |
| What partner info students see on opportunities | Manage Experiential Configuration |
| How partners receive applications | Manage Experiential Configuration → Opportunity Posting Configuration |
| Which step types exist / their names | gear → Manage Experiential Steps |
| Questions on Custom Step 1–6 | Experience Type → Actions → Manage Experience Type Forms |
| Self-placement on opportunities | Experience Type → Edit → Allow students to self-place |
| Whether a type uses opportunities | Experience Type → Edit → Use opportunities |
| The steps students complete | Experience Type → Manage Workflow Templates → Edit → Workflow Steps |
| Required vs optional step | Step → Actions → Configure → Optional Step |
| Student rankings | Workflow Options → Enable Student Rankings |
| Hour logging and approver | Workflow Options → Use Hour Tracking Widget |
| Step order | Workflow Options → Allow steps to be completed in any order |
| Single-experience badge | Workflow Options → badge setting |
| Multi-experience credential | Staff → Experiential Overview → Manage Badges and Credentials |
| Courses in a term | gear → Manage Terms → Edit Term → Add a Course |
| Which course/term uses a workflow | Experience Type → Actions → Associate Term Courses |
| Which calendar an Attend an Event step uses | gear → Connect Experience Types to Event Modules |
| Module administrators | gear → Manage Administrators |
| Experiential appointment providers | Experiential Appointments → Manage Member Providers |
| Student profile fields in Experiential | gear → Manage User Profile Questions |
| Partner profile fields | gear → Industry Partner Types |
| Student status labels | gear → Configure Student Statuses |

### 4.17 Experiential troubleshooting

**A student can't see any opportunities:**

1. Experience Type → **Use opportunities** ticked?
2. **Enable Opportunity Postings** on (Manage Experiential Configuration)?
3. Is "Restrict searching until Create a Record step is started" on — and has the student started it?
4. Is the opportunity live and its term **Searchable**?
5. Is the opportunity **Restricted To Courses** the student isn't in?
6. Does the student still have earlier required steps (e.g. T&C, profile questionnaire) to finish?

**An Attend an Event step shows no events** — check (1) Connect Experience Types to Event Modules, (2) the calendar's Enable Experiential Education, (3) the event's own Enable Experiential Education, (4) that the event is upcoming and open for registration.

**An Attend an Appointment step shows nothing to book** — the appointment module it uses has no appointment types (or no provider availability). Create types under that module's **Manage Appointment Types**.

**Record stuck "Pending without Industry Partner"** — expected; staff must attach the partner.

**Student stuck on a step** — Search Students on that step; use **Update Student Progress** to advance them if appropriate; check whether a Wait for Admin Approval step needs staff action.

**Badges not showing** — check which badge system was configured (4.14) and that the record is published.

**Competencies never appear** — competencies are turned off in the module (1.9).

**Hours show zero** — no workflow is using hour tracking.

**Tag filters are empty** — create tag categories first.

**Someone can't administer Experiential** — they need the admin permission **and** to be added under Manage Administrators.

### 4.18 Co-op vs Experiential — equivalents

| Concept | Co-op | Experiential |
|---|---|---|
| What students are placed in | Job Posting | Opportunity (WIL Opportunity) |
| Placement record | Work Term Record | Placement Record |
| Who they work for | Organization / Division / Contact | Industry Partner (Organization / Division / Employer) |
| Process stages | Application statuses | Workflow template steps |
| Reusable process | Sequence Template | Workflow Template |
| Forms | WTR forms | Custom Steps 1–6 + evaluation steps |
| Staff owners | Coordinator Members | Experience Type Coordinators + Module Administrators |
| Terms | Manage Co-op Terms (`2026 Fall`) | Manage Terms (`Fall 2026`) — separate |
| Terms & Conditions | One module-wide contract | A T&C step per workflow template |
| Reporting | COOP → Reports | Staff → Experiential Overview (covers both) |
| Badges | None | Workflow badge + Catalogue credentials |

---

## 5. Events & Workshops (and CBSL Orientation)

### 5.1 Two calendars

| Calendar | URL | Sidebar |
|---|---|---|
| **Events & Workshops** | `/myAccount/events.htm` | Top level |
| **CBSL Orientation** | `/myAccount/exp/cbsl-sessions.htm` | Under Experiential |

Separate settings, events and registrations. "I can't find my orientation session" = it's probably in the other calendar.

Differences (StFX): Events & Workshops has Calendar + List view, event tags, advanced (multi-session) events, tax override tags. CBSL Orientation has Calendar view only and pre-requisites enabled, and no tag/tax pages.

### 5.2 Layout

**Tabs:** Calendar View · List View · Saved Searches · Reports · Module Configuration
**Buttons: Add an Event ▾** (Add a Simple Event / Add an Advanced Event) · **Pending Approval (n)**
**⋮ Actions:** Add an Event · Pending Approval · **Search Events** · **Search Registrations**

- Calendar View: Today / Month / Week / Day / Toggle Filters. Click a day to add an event on that date.
- List View: Category · Title · Status · Date/Time · Registration Required · Register By · View.

Event statuses: Pending · Approved · Expired · Cancelled.

### 5.3 Create an event

1. **Add an Event → Add a Simple Event** (single event) or **Add an Advanced Event** (multi-session).
2. Core fields:
   - **Calendar\*** (confirms which calendar you're in) · **Status** · **Category\*** · **Title\***
   - **Location**: On-Campus / Off-Campus / Online / Hybrid + a saved location or free text
   - Presenter · All Day Event · **Start Date/Time\*** · **End Date/Time\***
   - **Make Live On** (scheduled publish) · **Expire On** · Hide Times · Hide Category from Calendar
   - **Event Accepts Registration** (opens the registration block) · Invitation Only
   - **Enable Event Reminders** (reminder to all registrants the day before)
   - **Enable Experiential Education** (makes it selectable in Experiential "Attend an Event" steps)
   - Enable Program Tracking · Description
3. **Registration block** (when registration is on):
   - Send Registration Confirmation Email · Send Registration Confirmation to Admin
   - **Enable Waiting List** · Wait List Confirmation Email · Wait List to Registration Email · Waiting List Cut Off · Waiting List Only
   - Swipe – Enforce Registration Rules · Only allow registered users
   - Send Registration Cancelled / Restored Email
   - Include Registrant Satisfaction Survey
   - **Max # of Registrations\*** · Registration Open On · **Registration Closed On\***
   - External RSS Feed URL
4. Save. Each "Send … Email" box uses the matching template in **Module Email Options**.

StFX setting: **only admins can add events** in Events & Workshops ("Display Add Event for non-admins" is off). Students only browse and register.

### 5.4 Managing registrations and attendance

- **⋮ Actions → Search Registrations** to find registrants across events.
- Open an event → its registrations to view, add, cancel or mark attendance.
- Competencies (if turned on) only attach to registrations **marked as attended**.
- Students cannot double-book overlapping events (Allow users to skip registration conflicts is off).

### 5.5 Module Configuration

**Module Configurations:** Configure Module · Configure Terms · Calendar Categories · Module Permissions & Event Limits · Manage Event Letter Templates
**Manage Staff Owners:** Manage Module Staff Owners · Manage Event Staff Owners
**Other:** Module Email Options · Module Tag Options · Manage Event Registrant Satisfaction Survey · Manage Tax Override Tags · Competencies Configuration

| Page | What it controls |
|---|---|
| **Configure Module** | Event View Tabs (Calendar / List / both) · Enable Event Limits · Display "Add Event" for non-admins · Enable Event Tags · Enable Pre-requisites · Enable Advanced Events · Skip registration conflicts · Video chat · **Locations** list · calendar months back/forward · **Calendar Connections** (Co-op, Co-Curricular, **Enable Experiential Education**, Program Tracking, eCommerce link) |
| **Configure Terms** | Optional event terms (needed only to report by term) |
| **Calendar Categories** | Category list (required on every event) + sub-categories + colours (**Enable Color**) |
| **Module Permissions & Event Limits** | Audiences events can target/push to · **Event Limits** (max Late / No Show / Cancelled / future Attending + message; 0 = no limit) · minimum notice to cancel · **Limit access by Year/Level or Tags** · **Connect Calendar to a Program List** (None / Job Posting / Co-op) |
| **Manage Event Letter Templates** | Name badges and letters (Create a Template / Download Sample) |
| **Manage Module Staff Owners** | Staff owners for the module (needs **Manage Events** permission) |
| **Manage Event Staff Owners** | Owners of individual events (needs **Manage Individual Events**) |
| **Module Email Options** | 10 registration emails: Event Reminder · Wait List to Registration · Public Registration Confirmation · Registration Confirmation · Registration Confirmation To Admin · Registration Cancelled · Registration Restored · Wait List Confirmation · Failed Registration · Video Chat Link for Presenter. Tokens: `|EVENT_NAME|`, `|ONLINE_EVENT_MEETING_LINK|`, `|ONLINE_EVENT_MEETING_PASSWORD|`. Event details are added automatically |
| **Module Tag Options** | Event tag categories |
| **Manage Event Registrant Satisfaction Survey** | Master on/off — the per-event survey tick does nothing while this is off |
| **Manage Tax Override Tags** | Fee overrides for paid events (eCommerce) |
| **Competencies Configuration** | 1.9 |

### 5.6 Reports

Summary Report · Event Details Report · Event Registration Report · Event Student Registration Report. The Summary shows events by status, category, access restriction, staff owner, connections, and which options (waiting list, invitation-only, pre-requisites) are in use.

### 5.7 Events "where is that setting?"

| I want to change… | Go to |
|---|---|
| Calendar vs list view | Configure Module → Event View Tabs |
| Room/location options | Configure Module → Locations |
| Who can create events | Configure Module → Display "Add Event" for non-admins + permissions Events - Can add event / Manage Events |
| Multi-session events | Configure Module → Enable Advanced Events |
| Event categories / colours | Calendar Categories |
| Who events can target | Module Permissions & Event Limits → Permissions |
| No-show / late / cancel caps | Module Permissions & Event Limits → Event Limits |
| Restrict by year, tags or program | Module Permissions & Event Limits |
| Registration email text | Module Email Options |
| Day-before reminder | Per event → Enable Event Reminders |
| Name badges | Manage Event Letter Templates |
| Event owners | Manage Module / Event Staff Owners |
| Satisfaction survey | Manage Event Registrant Satisfaction Survey + per-event tick |
| Max registrations / registration window / waitlist | Per event → registration block |

### 5.8 Events troubleshooting

**Event not selectable in an Experiential workflow step** — all three must be on:

1. Calendar → Configure Module → **Enable Experiential Education**
2. Experiential → **Connect Experience Types to Event Modules** (type ticked against this calendar)
3. The event → **Enable Experiential Education**

**A student can't see or register for an event** — check, in order: access restrictions (**Limit access by Tags / Year / Program**), **Invitation Only**, the event's audience/group restriction, registration open/close dates, **Max # of Registrations** (full events show "No spaces remaining or registration is closed"), the event's status/Make Live date, and whether they're looking in the right calendar.

**"I can't find the event I created"** — check the other calendar (CBSL Orientation vs Events & Workshops) and the Pending Approval list.

**No-show limits aren't working** — limits set to 0 mean no limit.

**Satisfaction surveys not sent** — module-level survey switch is off.

**Name badges won't print** — check the template under Manage Event Letter Templates is valid.

**Tag filters empty** — create event tag categories first.

**Can't report by term** — no event terms exist; create them under Configure Terms.

---

## 6. Appointments (and Experiential Appointments)

### 6.1 Two modules

| Module | URL | Use |
|---|---|---|
| **Appointments** (Advising Appointments) | sidebar → Appointments | General advising (Co-op advising, job search, mock interview, resume review, service learning advising, exchange applications…) |
| **Experiential Appointments** | `/myAccount/exp/exp-appointments.htm` | Experiential advising, separate types/providers/settings |

### 6.2 Layout

**Tabs:** Calendar View · Saved Searches · Reports · Module Configuration. Month / Week / Day / Today.
**Show Filters** panel: Appointment Status (Open / Not Open / Not Bookable / Booked / Cancelled / No Show / Attended / Available) · Appointment Providers · Bookable Appointment Types · Appointment Mode (Email / In Person / Over Phone / None) · Drop-In (yes/no/any).

### 6.3 Module Configuration

- **Module Configurations:** Configure Module · Manage Student Profile Questions · Configure Body Rules & Limits (booking rules and limits) · Manage Module Permissions & Restrictions · Configure Emails · Manage Page Content · Deprecated Filters · Convert Student Profile Visibility Questions
- **System Configurations: Manage Appointment Types** · Manage Terms · Manage Service Log · Manage Satisfaction Survey · Fix Appointment Types and Modes
- **Staff Configurations: Manage Member Providers** · **Manage Member Clerks** · **Manage Member Admins** · Competencies Configuration

### 6.4 Setting up a new advisor (provider)

1. Give the person the **Appointment Provider** permission (their record → Permissions).
2. In the right appointment module → Module Configuration → **Manage Member Providers** → move them to Member Providers. (A user with the permission who isn't a member is a "Non-Member Provider" and can't take bookings in that module.)
3. Make sure the **appointment types** they offer exist (**Manage Appointment Types**).
4. Set their availability. ⚠️ **The availability setup only appears in the provider's own logged-in view.** An admin doing it for them must use **Login as this user** (needs **Database - Can log in as other user**).

Clerks (front-desk booking for others) → **Appointment Clerk** permission + **Manage Member Clerks**. Admins → **Appointment Admin** + **Manage Member Admins**.

### 6.5 How students book

Student → sidebar **Appointments** → "Please select a booking option":

- **View Calendar** — pick an open slot
- **Book by Appointment Type** — list of types with descriptions and **Book** buttons
- **Book by Appointment Mode** — Email / In Person / Over Phone
- **View Appointment History** — past appointments (time, type, location, provider, mode, View Appt)

Completed appointments can satisfy an Experiential **Attend an Appointment** workflow step.

### 6.6 Appointments troubleshooting

**Student sees nothing to book** — check: appointment types exist and are bookable; the provider is a **Member Provider** in that module; the provider has open availability; booking rules/limits or permissions/restrictions aren't blocking the student; the student is in the right module (main vs Experiential Appointments).

**Staff member doesn't appear as a provider** — needs the Appointment Provider permission **and** Member Provider in that module.

**Can't find where to set an advisor's availability** — log in as that user; it only shows in their own view.

---

## 7. What students see (to help students)

### 7.1 Student navigation

- **Top nav:** Home · Experiential Record · Co-op · Documents · Postings/Applications · Interviews · Rankings
- **My Account menu (top right):** Home · My Account (profile) · My Messages · My Security (MFA on/off)
- **Left sidebar:** Dashboard · Co-op · Experiential · Appointments · Events & Workshops
- Students only see their own data. To see exactly what a student sees, use **Login as this user**.

### 7.2 Co-op (student)

- **Co-op Home:** current term + program, Date Created, Start Term, Program, **Co-ordinator** card, status (e.g. Application Approved).
- **Work Terms card: Term Intention** dropdown + submit · T&C Accepted check · **+ Add Work Term Record** (self-report a placement) · **View Forms** (their submitted admission application).
- **Co-op Sequence** panel: study (cap icon) and work (briefcase icon) terms.
- **Job Postings:** Filter by Cluster, Job Search (advanced), Quick Searches, My Saved Searches (expire after 60 days), Search by Job ID.
- **Documents:** Upload Document; Cover Letter / Resume / Unofficial Transcript / Other / Application Packages; Archives. **Create Application Package** needs at least one document (Resume required).
- **Applications:** count of applications submitted, with View.
- **+ Add Work Term Record form:** dates, organization\*, division, job title\*, description\*, supervisor name\* and email\*, address, salary (paid, amount, frequency, hours/week), **offer letter upload\***, work email/phone, returning to previous employer\*, emergency contact\*.

### 7.3 Experiential (student)

- **Experiential home:** My Experience tiles (Current / Past / Pending / Inactive) · My Opportunities tiles (Available / Applied / Interested / Previously Viewed / Expiring Today) · **Find Courses and Programs** search · **All To Do** list.
- Clicking a current experience opens the **workflow tracker**: a Placement box ("You haven't been matched" until placed), steps in order with ✓ / step number, **Current Step** and **Optional** pills, staff-written instructions, and an action button per step (e.g. **Book Appointment**, **Search Opportunities**).
- **Rankings** (top nav): rank opportunities, when the workflow has rankings enabled.
- **Experiential Record: Transcript** (all activity types, Total Work Experience, Achieved Competencies) and **Schedules** (credentials with progress ring). Only published records show.
- CBSL Orientation Sessions and Experiential Appointments: browse/register and book (students can't create events).

### 7.4 Other student pages

- **Documents (top nav):** cross-module documents dashboard (Dashboard Documents / Co-op Documents tabs).
- **Postings/Applications:** applications across modules.
- **Interviews:** scheduled interviews (Today/Upcoming, last 30–120 days, All).
- **Events & Workshops:** calendar/list, event detail, Register button (hidden when full or closed).
- **My Account:** profile form — fields and what students can edit are controlled by Student **Form Fields** (2.6).

### 7.5 Staff setting → student effect

| Staff configures… | Student sees… |
|---|---|
| Job Postings → User Search | Job search page, quick searches, result columns |
| Application Status Configuration | Status labels on their applications |
| Co-op / posting terms toggles | Which terms' postings they can see/apply to |
| Students can create Record | + Add Work Term Record |
| Document types | Upload categories; resume requirement for packages |
| Manage Experiential Steps + Workflow Steps | The step-by-step experiential tracker |
| Workflow Options | Rankings page, hour logging, badges |
| Manage Badges and Credentials | Schedules tab credentials |
| Student Form Fields / Tab Visibility | My Account profile fields; which tabs exist |
| Appointment Types / modes | Booking options and descriptions |
| Event capacity / registration dates | Register button or "No spaces remaining…" banner |

---

## 8. Glossary

| Term | Meaning |
|---|---|
| **Admission** | A student's application to join co-op |
| **Advanced Event** | Multi-session event |
| **Application package** | Bundle of a student's documents (resume required) attached to a job application |
| **Application bundle** | All applications for a posting, sent to the employer by email link (expires after 30 days at StFX) |
| **Associate Term Courses** | Linking an experience type's workflow to course + term offerings |
| **CBSL** | Course-Based Service Learning |
| **Cluster** | Group of co-op programs used to target postings (e.g. Undergraduate Co-op, Post-Bacc Diploma Co-op, MACS Co-op) |
| **Coordinator Member** | Staff member assignable as a co-op coordinator |
| **Experience Type** | An experiential program type (e.g. SL: Direct Service, ISL, IEP) holding workflows and settings |
| **Experiential Catalogue / Experiential Overview** | Staff reporting + badges module across all experience types |
| **Hide From / View Permissions** | Two separate page-visibility controls in Site Structure |
| **IEP / IESP** | International Exchange Program |
| **Industry Partner** | The organization/division/employer a student is placed with in Experiential |
| **ISL** | Immersion Service Learning |
| **Login as this user** | View the portal as another user (impersonation) |
| **OCC** | Outcome Campus Connect — external national postings feed |
| **Opportunity / WIL Opportunity** | Experiential's version of a job posting |
| **Placement record** | Experiential's version of a work term record |
| **Portal Staff / Portal User** | Full staff account / lighter staff-type account |
| **Primary group** | An account's user type, which controls which permissions are assignable |
| **Program Lock Down** | Students only see postings targeted to their program/cluster |
| **Release** | Making a co-op student eligible for the job search term |
| **Sequence** | A co-op student's study (S) / work (W) term pattern |
| **Staff owner** | Staff member responsible for a record/event |
| **Student Intention** | Student's declaration of whether they'll compete in the job search |
| **T&C** | Terms and Conditions |
| **VSC** | Vulnerable Sector Check |
| **Workflow template** | The ordered steps students complete for an experience type |
| **WTR** | Work Term Record (co-op placement record) |

---

## 9. Out of scope — always reply with the out-of-scope message

- StFX academic policy, co-op eligibility rules, fees, grading, deadlines set by departments
- Decisions about who should get which access (the bot can say which permission does what, not approve access)
- Fixing a specific person's account, data errors, or Banner/SIS sync problems
- Portal outages, error pages, bugs, or anything that needs an Orbis support ticket
- Privacy, legal, insurance or contract questions
- Integrations setup (SSO/OAuth, payment vendors, API keys, OCC credentials)
- Anything not in this file
