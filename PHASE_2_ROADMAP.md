# BioVax Frontend - Phase 2 Implementation Roadmap

## Overview
Phase 2 focuses on creating module-specific views and integrating real data from backend APIs. This roadmap provides detailed specifications for each module's UI components.

---

## 🎯 Module-Specific Views to Create

### 1. AI Intelligence Module
**Files to Create**:
- `src/views/ai/ClassificationCenter.vue`
- `src/views/ai/MisinformationTrends.vue`
- `src/views/ai/AIGovernance.vue`

**ClassificationCenter.vue** - Vaccine-related content classification
```vue
Features:
- Upload/paste text or image for classification
- Display classification results (percentage confidence)
- Show misinformation flags
- Display recommended actions
- Classification history table
- Filter by date range
- Export results button

API Integration:
- POST /ai/classify - Submit content
- GET /ai/classify/history - Get past classifications
```

**MisinformationTrends.vue** - Misinformation tracking dashboard
```vue
Components:
- Trending misinformation topics (chart)
- Most flagged content (table)
- Misinformation severity levels (donut chart)
- Geographic distribution (regional map)
- Timeline of misinformation spread
- Detection accuracy metrics

API Integration:
- GET /ai/misinformation/trends
- GET /ai/misinformation/by-region
- GET /ai/classification/metrics
```

**AIGovernance.vue** - AI model governance and compliance
```vue
Features:
- Model performance metrics
- Fairness & bias reporting
- Model version history
- Classification thresholds configuration
- Audit logs
- Compliance checklist

API Integration:
- GET /ai/governance/metrics
- GET /ai/governance/audit-log
- PUT /ai/governance/thresholds
```

### 2. Public Health Analytics Module
**Files to Create**:
- `src/views/publichealth/CoverageAnalytics.vue`
- `src/views/publichealth/GeographicIntelligence.vue`
- `src/views/publichealth/VaccinePerformance.vue`

**CoverageAnalytics.vue** - Vaccination coverage metrics
```vue
Components:
- Coverage percentage by region (map)
- Coverage by demographic (stacked bar chart)
- Coverage trend over time (line chart)
- Target vs actual comparison
- Coverage by vaccine type
- Age group breakdown table
- Coverage gaps alert list

API Integration:
- GET /public-health/coverage/summary
- GET /public-health/coverage/by-region
- GET /public-health/coverage/by-demographic
- GET /public-health/coverage/trends
```

**GeographicIntelligence.vue** - Regional health intelligence
```vue
Features:
- Regional map with coverage overlay
- Region detail panel on map click
- Regional comparison table
- Health facility density map
- Population density map
- Regional trend comparison
- Regional alerts and issues

API Integration:
- GET /public-health/geographic/regions
- GET /public-health/geographic/facilities
- GET /public-health/geographic/population
```

**VaccinePerformance.vue** - Individual vaccine analytics
```vue
Features:
- Vaccine effectiveness metrics
- Adverse event monitoring
- Vaccine uptake by type
- Side effect distribution
- Vaccine lot tracking
- Effectiveness over time
- Comparative analysis table

API Integration:
- GET /public-health/vaccines
- GET /public-health/vaccines/{id}/performance
- GET /public-health/adverse-events
```

### 3. Knowledge Hub Module
**Files to Create**:
- `src/views/knowledge/ArticlesIndex.vue`
- `src/views/knowledge/ArticleDetail.vue`
- `src/views/knowledge/CreateArticle.vue`
- `src/views/knowledge/ArticleReview.vue`

**ArticlesIndex.vue** - Article listing and search
```vue
Features:
- Articles list with pagination
- Search by title/keywords
- Filter by category
- Filter by language (multilingual support)
- Sort by date/relevance
- Recent articles sidebar
- Featured articles section

API Integration:
- GET /knowledge/articles
- GET /knowledge/categories
- GET /knowledge/languages
```

**ArticleDetail.vue** - Article viewing
```vue
Features:
- Full article content with rich text
- Article metadata (author, date, views)
- Ratings and reviews section
- Related articles
- Share/print options
- Translation switcher
- Comments section

API Integration:
- GET /knowledge/articles/{id}
- GET /knowledge/articles/{id}/reviews
- POST /knowledge/articles/{id}/views (track view)
```

**CreateArticle.vue** - Article creation
```vue
Features:
- Rich text editor
- Category selection
- Language selection
- SEO metadata input
- File attachments
- Preview pane
- Save as draft option
- Publish request

API Integration:
- POST /knowledge/articles
- POST /knowledge/articles/draft
- PUT /knowledge/articles/{id}
```

**ArticleReview.vue** - Content review (admin)
```vue
Features:
- Pending articles list
- Side-by-side diff viewer for edits
- Approve/reject actions
- Comments for reviewer feedback
- Translation quality check
- Metadata validation
- Schedule publishing

API Integration:
- GET /knowledge/articles/pending
- PUT /knowledge/articles/{id}/review
- POST /knowledge/articles/{id}/publish
```

### 4. Operations Module
**Files to Create**:
- `src/views/operations/CHWOperations.vue`
- `src/views/operations/TasksManagement.vue`
- `src/views/operations/OperationalAlerts.vue`

**CHWOperations.vue** - Community Health Worker management
```vue
Features:
- CHW roster table (Name, Region, Status, Last Activity)
- CHW detail panels
- Active campaigns list
- Coverage metrics per CHW
- Performance metrics
- Contact information
- Assignment changes log

API Integration:
- GET /operations/chw
- GET /operations/chw/{id}
- PUT /operations/chw/{id}
- GET /operations/chw/{id}/performance
```

**TasksManagement.vue** - Task and activity management
```vue
Features:
- Task board with kanban columns (Pending, In Progress, Completed)
- Task filters (assigned to, priority, due date)
- Task detail modal
- Create task form
- Task assignment
- Progress tracking
- Task history

API Integration:
- GET /operations/tasks
- POST /operations/tasks
- PUT /operations/tasks/{id}
- PUT /operations/tasks/{id}/status
```

**OperationalAlerts.vue** - Real-time operational alerts
```vue
Features:
- Live alert feed
- Alert severity levels (Critical, High, Medium, Low)
- Alert timeline
- Impact assessment
- Action items
- Alert acknowledgment
- Alert history archive

API Integration:
- GET /operations/alerts
- POST /operations/alerts/{id}/acknowledge
- GET /operations/alerts/archive
```

### 5. Training Module
**Files to Create**:
- `src/views/training/CourseCatalog.vue`
- `src/views/training/CourseDetail.vue`
- `src/views/training/UserEnrollment.vue`
- `src/views/training/CertificateManagement.vue`

**CourseCatalog.vue** - Training course listing
```vue
Features:
- Course cards grid/list view
- Filter by category
- Filter by difficulty level
- Search courses
- Sort by date/popularity
- Enrollment status indicators
- Progress indicators for enrolled courses

API Integration:
- GET /training/courses
- GET /training/categories
```

**CourseDetail.vue** - Individual course view
```vue
Features:
- Course description and objectives
- Module breakdown with lessons
- Lesson content viewer
- Video player (if applicable)
- Progress bar
- Quiz questions (if applicable)
- Instructor information
- Discussion/forum section
- Enroll button

API Integration:
- GET /training/courses/{id}
- GET /training/courses/{id}/modules
- POST /training/courses/{id}/enroll
```

**UserEnrollment.vue** - My courses and enrollment
```vue
Features:
- Active courses list
- Completed courses list
- Course progress bar
- Next lesson recommendation
- Resume button
- Mark complete button
- Certification readiness

API Integration:
- GET /training/user-courses
- GET /training/user-courses/{id}/progress
- PUT /training/user-courses/{id}/progress
```

**CertificateManagement.vue** - Certificate tracking
```vue
Features:
- Earned certificates list
- Certificate detail view
- Download certificate (PDF)
- Share certificate
- Certificate verification
- Renewal status
- Archive old certificates

API Integration:
- GET /training/certificates
- GET /training/certificates/{id}
- POST /training/certificates/{id}/verify
```

### 6. Research Module
**Files to Create**:
- `src/views/research/ProjectsTable.vue`
- `src/views/research/ProjectDetail.vue`
- `src/views/research/PublicationsList.vue`

**ProjectsTable.vue** - Research projects listing
```vue
Features:
- Projects table with columns: Name, Status, Lead, Budget, Timeline
- Filter by status (Active, Planned, Completed, On Hold)
- Filter by category
- Search projects
- Sort by priority
- Project statistics
- Add new project button (admin)

API Integration:
- GET /research/projects
- GET /research/projects/categories
```

**ProjectDetail.vue** - Project detailed view
```vue
Features:
- Project overview and objectives
- Team members list
- Budget breakdown (chart)
- Timeline/milestones Gantt chart
- Publications list (if applicable)
- Documents and resources
- Project notes
- Status updates feed

API Integration:
- GET /research/projects/{id}
- GET /research/projects/{id}/team
- GET /research/projects/{id}/publications
- GET /research/projects/{id}/documents
```

**PublicationsList.vue** - Research publications
```vue
Features:
- Publications table with columns: Title, Authors, Date, Journal, Status
- Filter by status (Draft, Submitted, Published)
- Filter by project
- Search publications
- Publication detail modal
- DOI/Link display
- Citation export (BibTeX, APA, etc.)
- Download PDF

API Integration:
- GET /research/publications
- GET /research/publications/statuses
- GET /research/publications/{id}/citations
```

### 7. Interoperability Module
**Files to Create**:
- `src/views/interoperability/FHIRExplorer.vue`
- `src/views/interoperability/DHIS2Sync.vue`
- `src/views/interoperability/OpenHIMExchange.vue`

**FHIRExplorer.vue** - FHIR resource explorer
```vue
Features:
- FHIR resource type selector
- Resource list with key data
- Resource detail viewer (JSON format)
- Search FHIR resources
- Filter by date range
- Export resource
- Test query builder
- Recent queries

API Integration:
- GET /interoperability/fhir/resources
- GET /interoperability/fhir/resources/{type}
- GET /interoperability/fhir/resources/{id}
```

**DHIS2Sync.vue** - DHIS2 data synchronization
```vue
Features:
- Sync status indicators
- Last sync timestamp
- Data elements mapped
- Sync history log
- Manual sync trigger
- Sync configuration
- Error notifications
- Data validation report

API Integration:
- GET /interoperability/dhis2/status
- POST /interoperability/dhis2/sync
- GET /interoperability/dhis2/config
- GET /interoperability/dhis2/logs
```

**OpenHIMExchange.vue** - OpenHIM mediator management
```vue
Features:
- Mediator list (Name, Status, Traffic)
- Mediator transactions log
- Transaction details modal
- Channel configuration
- Traffic statistics
- Error/alert monitoring
- Mediator health status

API Integration:
- GET /interoperability/openHIM/mediators
- GET /interoperability/openHIM/transactions
- GET /interoperability/openHIM/stats
```

---

## 🧩 Reusable Components to Create

**Location**: `src/components/ui/`

### 1. BaseModal.vue
```vue
Props:
- title (String)
- isOpen (Boolean)
- size ('sm' | 'md' | 'lg' | 'xl')
- closeButton (Boolean)

Slots:
- header
- body (default)
- footer

Features:
- Backdrop click to close
- Escape key to close
- Focus trap
- Responsive sizing
```

### 2. BaseForm.vue
```vue
Props:
- fields (Array<{name, label, type, required, validation}>)
- onSubmit (Function)
- submitLabel (String)

Features:
- Form field rendering
- Validation error display
- Loading state for submit button
- Form reset capability
- Custom field types: text, email, password, select, textarea, date, checkbox
```

### 3. BaseTable.vue
```vue
Props:
- columns (Array<{key, label, sortable, width}>)
- rows (Array<Object>)
- loading (Boolean)
- pagination ({currentPage, totalPages, limit})
- onPageChange (Function)
- onSort (Function)

Slots:
- actions (for row action buttons)
- empty (when no data)

Features:
- Column sorting
- Pagination controls
- Loading skeleton
- Empty state
- Row hover effects
- Selection checkboxes (optional)
```

### 4. FilterComponent.vue
```vue
Props:
- filters (Array<{name, label, type, options}>)
- onChange (Function)

Features:
- Filter UI rendering
- Clear all button
- Active filter indicators
- Filter persistence to URL params
- Mobile responsive
```

### 5. DateRangePicker.vue
```vue
Props:
- startDate (Date)
- endDate (Date)
- onChange (Function)

Features:
- Calendar UI
- Preset ranges (Today, This Week, This Month, Last 30 Days, Custom)
- Date validation
- Mobile responsive
```

### 6. ChartBase.vue
```vue
Props:
- type ('line' | 'bar' | 'donut' | 'area')
- data (Array)
- options (Object)
- loading (Boolean)

Features:
- ApexCharts wrapper
- Responsive sizing
- Loading skeleton
- Empty state
- Legend configuration
```

---

## 📋 Implementation Checklist

### Week 1: AI & Public Health Modules
- [ ] Create AI Intelligence views (3 files)
- [ ] Create Public Health views (3 files)
- [ ] Create BaseModal, BaseForm, BaseTable components
- [ ] Integrate AI classification API
- [ ] Integrate Public Health coverage API
- [ ] Add module routes to router
- [ ] Add sidebar navigation items

### Week 2: Knowledge Hub & Operations Modules
- [ ] Create Knowledge Hub views (4 files)
- [ ] Create Operations views (3 files)
- [ ] Create DateRangePicker component
- [ ] Create FilterComponent component
- [ ] Integrate Knowledge Hub APIs
- [ ] Integrate Operations APIs
- [ ] Add module routes to router

### Week 3: Training, Research & Interoperability Modules
- [ ] Create Training views (4 files)
- [ ] Create Research views (3 files)
- [ ] Create Interoperability views (3 files)
- [ ] Create ChartBase component
- [ ] Integrate remaining APIs
- [ ] Add module routes to router
- [ ] Add sidebar navigation items

### Week 4: Polish & Testing
- [ ] Fix TypeScript type errors
- [ ] Add loading spinners everywhere
- [ ] Add error boundaries
- [ ] Comprehensive testing
- [ ] Performance optimization
- [ ] Documentation update

---

## 🚀 Quick Start Commands

```bash
# Create new view with template
npm run create:view -- --name=ModuleName --path=module-path

# Create new store
npm run create:store -- --name=ModuleName

# Create new service
npm run create:service -- --name=ModuleName

# Run tests
npm run test

# Build for production
npm run build
```

---

## 📊 Progress Tracking

| Module | Views | Status | API Integration | Testing |
|--------|-------|--------|-----------------|---------|
| AI Intelligence | 3 | ⏳ Pending | ⏳ Pending | ⏳ Pending |
| Public Health | 3 | ⏳ Pending | ⏳ Pending | ⏳ Pending |
| Knowledge Hub | 4 | ⏳ Pending | ⏳ Pending | ⏳ Pending |
| Operations | 3 | ⏳ Pending | ⏳ Pending | ⏳ Pending |
| Training | 4 | ⏳ Pending | ⏳ Pending | ⏳ Pending |
| Research | 3 | ⏳ Pending | ⏳ Pending | ⏳ Pending |
| Interoperability | 3 | ⏳ Pending | ⏳ Pending | ⏳ Pending |
| Components | 6 | ⏳ Pending | N/A | ⏳ Pending |

---

## 🎨 Design Consistency

All views should follow:
- Tailwind CSS utility-first design
- Blue color palette (from-blue-900 to-blue-700)
- Responsive grid layouts
- Consistent spacing (4px units)
- Icons from Heroicons or similar
- Max width container (max-w-7xl)
- Proper accessibility (ARIA labels, semantic HTML)

---

## 📚 References

- Backend API Documentation: (to be provided)
- Tailwind CSS: https://tailwindcss.com/docs
- Vue 3 Docs: https://vuejs.org/guide/
- Pinia: https://pinia.vuejs.org/
- Vue Router: https://router.vuejs.org/

---

**Generated**: 2026-06-20  
**Status**: Ready for Phase 2 Implementation  
**Estimated Duration**: 4 weeks for full implementation
