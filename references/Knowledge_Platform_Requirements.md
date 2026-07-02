# Knowledge Platform — Information Architecture & Requirements

## 1. Overview

This document defines the information architecture (IA), page-level requirements, and access-control model for the SharePoint-based knowledge platform. It is derived from the proposed IA diagram (`Propose_IA.svg`), the SharePoint permission-level reference, and the page-by-page research/requirements comparison table (Homepage, Document, Document Detail, SME Finder, Insight, Search).

**Goal:** Move the platform from a static document repository to a "living network" that users trust, can navigate quickly, and can use to find both content and the people behind it.

---

## 2. Information Architecture

### 2.1 Primary Navigation

| # | Section | Type |
|---|---------|------|
| 1.0 | Home | Primary navigation |
| 2.0 | Document | Primary navigation |
| 3.0 | SME Finder | Primary navigation |
| 4.0 | Insight | Primary navigation |
| — | Search | Native SharePoint |
| — | Notification | Native SharePoint |
| — | Profile | Native SharePoint |

### 2.2 Site Map

**1.0 Home**
- Recent global update
- Browse all the document
- Launch Plans Resources
- Best Practices
- Strategic Guides
- SME finders

**2.0 Document**
- Filters: Content type, Market, Category, Date
- Recent upload
- Document search library
- Document listing *(page)*
- Document detail *(page)*, containing:
  - Document name
  - Overview (abstract, key objective)
  - Document detail (Market, Capability, Version, Publisher)
  - Version history
  - Related document
  - Feedback

**3.0 SME Finder**
- Filters: Role, Expertise, Market, Capability, DR&SU, Category
- SME search library
- SME listing *(page)*
- SME Profile detail *(page)*, containing:
  - Name
  - Role
  - Expertise
  - Market
  - Capability
  - Category
  - Teams/Email

**4.0 Insight**
- Live activity
- Platform engagement
- Top download document
- Top contributors
- Insight dashboard *(page)*

**Native SharePoint (grey block)**
- Search → Search result listdown → Search result *(page)*
- Notification
- Profile

### 2.3 Legend
- **Grey arrow:** Main connector
- **Dark blue box:** Primary navigation
- **Light blue box:** Information Architecture (IA) node
- **Purple box:** Page
- **Yellow diamond:** Filter

---

## 3. Access Control — SharePoint Permission Levels

### 3.1 Predefined Permission Levels

| Level | Description |
|---|---|
| **View Only** | Users can view pages and list items only. |
| **Read** | Users can view SharePoint pages, list items, and download documents. They cannot modify, add, upload, or delete content. |
| **Contribute** | Full access to lists and documents — users can add and update items — but cannot change site pages or site look/structure. |
| **Edit** | Includes Contribute rights plus the ability to add, edit, and delete lists and list items. |
| **Design** | Allows customization of site appearance, content layout, and other predefined site settings. |
| **Full Control** | Complete control over the site: create, delete, modify, and manage permissions and settings. |

### 3.2 Roles Used in This Platform

| Role | Maps to Permission Level | Focus |
|---|---|---|
| **Site Owner** | Full Control | Governance, structure, security |
| **Site Member** | Contribute | Productivity and collaboration |
| **Site Visitor** | Read | Information consumption |

### 3.3 Capability Matrix

| Capability | Full Control (Owner) | Contribute (Member) | Read (Visitor) |
|---|:---:|:---:|:---:|
| Manage Site Permissions | ✅ | ❌ | ❌ |
| Apply Site Templates | ✅ | ❌ | ❌ |
| Change Site Branding & Themes | ✅ | ❌ | ❌ |
| Create/Delete Lists & Libraries | ✅ | ⚠️ (limited) | ❌ |
| Add, Edit & Delete Documents | ✅ | ✅ | ❌ |
| Delete Versions of Items | ✅ | ✅ | ❌ |
| View Pages & List Items | ✅ | ✅ | ✅ |
| Download Documents | ✅ | ✅ | ✅ |

### 3.4 Role Actions

**Full Control (Site Owner)**
- Sets up the site template, branding (colors/logo), and navigation menu.
- Adds users to appropriate groups (Visitors, Members, Owners).
- Reviews site usage analytics, approves access requests, manages the recycle bin.

**Contribute (Site Member)**
- Uploads working files to document libraries; creates new list items (e.g. tasks, trackers).
- Co-authors Word/Excel files simultaneously with others; replies to comments.
- Deletes old drafts or moves finalized files into specific folders.

**Read (Site Visitor)**
- Visits the site to find a specific policy, announcement, or published report.
- Browses the homepage and uses the search bar to locate files.
- Opens documents in web view or downloads a PDF copy for offline reference.

### 3.5 Page/Feature Visibility & Capability by Role

| Area | Full Control (Owner) | Contribute (Member) | Read (Visitor) |
|---|---|---|---|
| **Home** | Events (approve/add/edit/remove); Quick Links (edit/remove); Document Listing (sort); Trending Document (edit/remove); Popular Tags (edit/remove); Top Expert List (edit/remove); SME Finder (edit/remove) | Events (add/edit/remove); Quick Links (view only); Document Listing (sort); Trending Document (view only); Popular Tags (view only); Top Expert List (view only); SME Finder (view only) | Events (view only); Quick Links (view only); Document Listing (sort); Trending Document (view only); Popular Tags (view only); Top Expert List (view only); SME Finder (view only) |
| **Document Listing** | Create folder, upload file/folder, edit/remove, filter/sort, search, pin, share, download, feedback, rate | Upload file, edit/remove, filter/sort, search, pin, share, download, feedback, rate | Filter/sort, search, pin, share, download, feedback, rate |
| **SME Finder** | SME Listing (approve, add/edit/remove, filter, search, email, chat) | SME Listing (add, filter, search, email, chat) | SME Listing (filter, search, email, chat) |
| **Insight** | Live Activity, Platform Engagement, Top Download Document, Top Contributors, Insight Dashboard | No access | No access |

---

## 4. Page-Level Requirements

### 4.1 Homepage

**Positioning**
- Acts as a control layer, not a content repository.
- Entry point that guides users without overwhelming them.

**Problem it solves**
- Users need a quick understanding of "what's new" and "where to go."
- The homepage should not duplicate document browsing functionality.

**Role of the page**
- Answer "What's new? Where do I go? What do others value?"
- Prove platform value and form habits of platform usage.

**Why it matters**
- Live demonstration that the platform is active, maintained, and trustworthy.
- Social proof (what colleagues find valuable) is the strongest adoption driver found in research.

**Key features**
- Quarterly orientation video
- Document category entry points with live counts
- Live activity feed
- Most popular documents
- SME Finder prompt
- Pinned resources for returning users

---

### 4.2 Document (Listing)

**Positioning**
- Primary place where users find and access content; the engine of the platform — everything leads back here.

**Problem it solves**
- Users don't browse hierarchies, they filter — since they arrive with high intent.
- Navigation-based structures may create friction.

**Role of the page**
- Deliver the platform's primary value: helping users build confidence in what they find.

**Why it matters**
- Research shows users are not short of content, they are short of trust — they don't know if what they're looking at is the right version, the approved version, or still relevant.
- Platforms that solve for trust consistently outperform those that solve only for access.

**Key features**
- Featured "Latest Release" banner
- Filterable document library
- Full metadata panel per document (Status, Market, Capability, Version, Author)
- Tabbed detail view: Overview, Version History, Related Documents

---

### 4.3 Document Detail

**Positioning**
- Where users understand and validate content — focused on clarity and trust, not feature complexity.

**Problem it solves**
- Finding a document is only half the job; trusting it is the other half.
- The Document Detail page transforms a file into a fully contextualized knowledge asset.

**Role of the page**
- Answer the back-channel questions that slow teams down: Is this document current? Who approved it? Does this apply to my market?

**Why it matters**
- The built-in feedback loop eliminates second-guessing: users can rate content and flag improvement requests directly, giving content owners a live quality signal without waiting for a formal review cycle.

**Key features**
- Version History with named contributors and change comments
- Star ratings and feedback mechanism
- Suggested reading
- Native SharePoint preview

---

### 4.4 SME Finder

**Positioning**
- Transforms the platform from static knowledge into a living network; connects users to the people behind the knowledge.

**Problem it solves**
- Users often need context beyond what SharePoint's native preview can offer.
- There is currently no clear way to discover internal experts across markets.
- Building a separate profile system creates duplication and maintenance overhead.

**Role of the page**
- In distributed organizations, identifying the right person to speak to is one of the most persistent productivity losses.
- Embedding expert discovery alongside document discovery makes the platform the single starting point for any knowledge need — structured or human.

**Why it matters**
- Profiles connect directly to each person's Microsoft 365 data, meaning the directory stays current automatically with zero governance overhead.

**Key features**
- Searchable expert directory
- Filter by Capability and Market
- Expert cards with expertise tags
- One-click Email and Teams contact
- M365 profile integration

---

### 4.5 Insight

**Positioning**
- Shows what content is actually being used and supports continuous improvement.

**Problem it solves**
- Native SharePoint analytics are limited.
- Advanced dashboards require Power BI and additional setup.
- Insights are valuable, but not critical to core usage.

**Role of the page**
- Every platform generates data; most of it sits idle. Insight closes that loop, giving content owners and administrators a clear view of what's working, what's stale, and where attention is needed.

**Why it matters**
- Platforms that sustain long-term adoption almost always have an internal owner with visibility to act on it. Without that, content goes stale, high-value documents get buried, and the trust the platform built at launch gradually erodes. Insight is what prevents that.

**Key features**
- KPI headline tiles: Views, Downloads, Active Users, Total Documents
- Seven-day engagement trend line
- Documents-by-category chart
- Top-performing documents table
- Admin-scoped access
- Power BI integration path for richer analytics

---

### 4.6 Search (Nice to Have)

**Problem it solves**
- Users need to quickly find specific documents.
- Users want to browse recent search history.

**Why it matters**
- Platforms that sustain long-term adoption need users to be able to find documents through intelligent search.

**Key features**
- Allow users to find documents through intelligent search
- Native SharePoint search result listdown → search result page

---

## 5. Cross-Cutting / Non-Functional Requirements

1. **Trust over volume:** every content page must expose status, version, owner/author, and approval state — trust signals are prioritized over feature richness.
2. **Governance without overhead:** wherever possible (e.g., SME Finder), data should sync automatically from Microsoft 365 rather than requiring manual profile maintenance.
3. **Role-based visibility:** every feature listed in section 3.5 must respect the Owner / Member / Visitor permission boundaries; Insight is restricted to Owners only.
4. **Feedback loops:** Document Detail and other content pages should support ratings/feedback so quality issues surface without a formal review cycle.
5. **Native SharePoint reuse:** Search, Notification, and Profile should leverage native SharePoint capability rather than being rebuilt, to reduce maintenance burden.
6. **Homepage restraint:** the homepage must not duplicate the Document listing/browsing experience; it is a discovery and trust-building surface only.

---

## 6. Open Items

- Search is marked "nice to have" — scope, priority, and timeline to be confirmed.
- Confirm whether "Contribute" role's limited Create/Delete Lists & Libraries capability (marked with an asterisk in source material) needs further definition.
- Confirm Power BI integration scope for the Insight dashboard (native vs. embedded vs. linked).
