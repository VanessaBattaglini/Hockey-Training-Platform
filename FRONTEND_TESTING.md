# Frontend Testing Guide
## Hockey Training Platform - Manual Testing Checklist

---

## 🏃 Quick Start

### Prerequisites
- Backend running on `http://localhost:3000`
- Node.js 18+
- npm or yarn

### Setup
```bash
cd frontend
npm install
npm run dev
```

Open: `http://localhost:5173`

---

## ✅ Component Testing

### Button Component
**File:** `src/components/Button.tsx`

**Tests:**
- [ ] Primary button renders and clickable
- [ ] Secondary button styling correct
- [ ] Danger button color applied
- [ ] Success button visible
- [ ] Small, medium, large sizes apply padding correctly
- [ ] Full-width button spans container
- [ ] Disabled button not clickable
- [ ] Hover effects work smoothly
- [ ] Submit type works in forms

**Test Code:**
```tsx
import { Button } from '@/components/Button';

<Button variant="primary" size="md">Click Me</Button>
<Button variant="secondary" size="sm">Small</Button>
<Button disabled>Disabled</Button>
```

---

### Card Component
**File:** `src/components/Card.tsx`

**Tests:**
- [ ] Default variant renders
- [ ] Outlined variant shows border
- [ ] Elevated variant has shadow
- [ ] Title displays correctly
- [ ] Subtitle displays in lighter color
- [ ] Header section renders if provided
- [ ] Content area shows main content
- [ ] Footer area shows action buttons
- [ ] Hoverable state triggers on mouse over
- [ ] Responsive on mobile

---

### Input Component
**File:** `src/components/Input.tsx`

**Tests:**
- [ ] Text input works
- [ ] Email input validates format (browser)
- [ ] Password input masks characters
- [ ] Label displays above input
- [ ] Required indicator shows asterisk
- [ ] Helper text displays below input
- [ ] Error state shows in red
- [ ] Warning state shows in yellow
- [ ] Success state shows in green
- [ ] Disabled input not editable
- [ ] onChange callback fires
- [ ] onFocus/onBlur callbacks work

**Test Code:**
```tsx
import { Input } from '@/components/Input';

const [email, setEmail] = useState('');

<Input
  label="Email"
  type="email"
  value={email}
  onChange={setEmail}
  error={email ? '' : 'Required'}
/>
```

---

### Navbar Component
**File:** `src/components/Navbar.tsx`

**Tests:**
- [ ] Brand name displays
- [ ] Brand icon visible
- [ ] Navigation items render with correct labels
- [ ] Active nav item highlighted
- [ ] User profile dropdown shows name/role
- [ ] Dropdown menu appears on hover
- [ ] Logout option in dropdown
- [ ] Mobile menu toggle button works (< 768px)
- [ ] Mobile menu opens/closes
- [ ] Theme toggle button works
- [ ] Sticky positioning at top

**Desktop (> 768px):**
- [ ] All nav items visible horizontally
- [ ] Dropdown menu positioned correctly
- [ ] Smooth hover transitions

**Mobile (< 768px):**
- [ ] Hamburger menu visible
- [ ] Menu expands vertically when toggled
- [ ] Nav items stack vertically
- [ ] Touch-friendly sizing

---

### ThemeSwitcher Component
**File:** `src/components/ThemeSwitcher.tsx`

**Tests:**
- [ ] Light mode button visible
- [ ] Dark mode button visible
- [ ] Clicking light button activates light mode
- [ ] Clicking dark button activates dark mode
- [ ] Active button highlighted
- [ ] Inactive button lighter
- [ ] Smooth transition between modes

---

## 🎨 Layout Testing

### AppLayout Component
**File:** `src/components/AppLayout.tsx`

**Desktop (> 768px):**
- [ ] Navbar at top
- [ ] Sidebar on left (250px wide)
- [ ] Main content on right with flex: 1
- [ ] Sidebar items clickable
- [ ] Smooth sidebar transitions

**Mobile (< 768px):**
- [ ] Navbar at top
- [ ] Sidebar hidden by default
- [ ] Sidebar toggle button visible (bottom-right)
- [ ] Toggle button circular and sticky
- [ ] Clicking toggle shows/hides sidebar
- [ ] Sidebar overlays content
- [ ] Sidebar has shadow

---

## 📄 Page Testing

### LoginPage
**File:** `src/pages/LoginPage.tsx`

**Visual:**
- [ ] Split layout (left branding, right form)
- [ ] Logo emoji visible (🏒)
- [ ] Title displays
- [ ] Description text shows
- [ ] Palette buttons show all 3 options

**Form:**
- [ ] Email input visible and focused by default
- [ ] Password input visible
- [ ] "Sign Up" button available
- [ ] Demo credentials message shows

**Functionality:**
- [ ] Typing in email updates value
- [ ] Typing in password shows dots
- [ ] Palette buttons change theme
  - [ ] ⚡ Alto Rendimiento - Red/Coral colors
  - [ ] 📊 Analítica - Blue colors
  - [ ] 🌿 Wellness - Green colors
- [ ] Theme toggle (☀️/🌙) switches mode
- [ ] Form submit attempts login
- [ ] Error message displays if login fails
- [ ] Loading state shows during request
- [ ] Success redirects to dashboard (or stores token)

**Responsive:**
- [ ] Tablet: Layout stacks vertically
- [ ] Mobile: Logo smaller, form takes full width
- [ ] Theme switcher positioned top-right
- [ ] Touch targets >= 44px

---

### DashboardPage
**File:** `src/pages/DashboardPage.tsx`

**Structure:**
- [ ] Navbar visible with user name
- [ ] Sidebar visible with nav items
- [ ] Dashboard content scrollable

**Welcome Section:**
- [ ] "Welcome, [Name]! 🏒" displays
- [ ] Subtitle text shows

**Stats Grid:**
- [ ] 4 cards visible (Teams, Workouts, Progress, Analytics)
- [ ] Each card shows number and label
- [ ] Action buttons present

**Teams Section:**
- [ ] Teams list displays if teams exist
- [ ] Each team shows name and description
- [ ] View and Edit buttons present

**Recent Workouts:**
- [ ] Recent workouts display if data exists
- [ ] Shows date, duration, notes
- [ ] Formatted dates in local language

**Empty State:**
- [ ] If no teams: "Comienza Ahora" card displays
- [ ] Create button available

**Quick Actions:**
- [ ] 4 action buttons display
- [ ] Buttons properly spaced

**Responsive:**
- [ ] Desktop: 4-column grid
- [ ] Tablet: 2-column grid
- [ ] Mobile: 1-column stack
- [ ] Sidebar collapses on mobile

---

## 🎨 Theme Testing

### Light/Dark Mode
**All Pages/Components:**
- [ ] Light mode: White/light backgrounds, dark text
- [ ] Dark mode: Dark backgrounds, light text
- [ ] Smooth transition between modes
- [ ] All text readable in both modes
- [ ] Buttons visible in both modes
- [ ] Borders visible in both modes

### Palette Switching
**Test each palette (HIIT, Analytics, Wellness):**
- [ ] Color accent changes
- [ ] All components use new color
- [ ] Buttons themed correctly
- [ ] Links/active states use accent color
- [ ] Hover effects use accent color

**Combinations:**
- [ ] Light + HIIT (Red theme)
- [ ] Dark + HIIT (Coral theme)
- [ ] Light + Analytics (Blue theme)
- [ ] Dark + Analytics (Cyan theme)
- [ ] Light + Wellness (Green theme)
- [ ] Dark + Wellness (Lime theme)

---

## 📱 Responsive Testing

### Breakpoints
Test at these widths:

**Mobile: 320px - 480px**
- [ ] LoginPage responsive
- [ ] DashboardPage single column
- [ ] Sidebar hidden/toggle works
- [ ] Navbar items fit
- [ ] Buttons clickable (44px min)

**Tablet: 481px - 1024px**
- [ ] Layout flows well
- [ ] 2-column grids
- [ ] Sidebar visible or toggle works
- [ ] Touch targets appropriate

**Desktop: 1025px+**
- [ ] Full layout
- [ ] Sidebar always visible
- [ ] Multi-column layouts
- [ ] Hover states work

---

## 🔌 API Integration Testing

### Setup Mock Data
If backend not available, use mock data:

**Mock Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"demo"}'
```

Expected response:
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "1",
      "email": "demo@example.com",
      "firstName": "Demo",
      "lastName": "User",
      "role": "coach"
    },
    "token": "eyJ0eXAi..."
  }
}
```

### Test Flows
- [ ] Login with valid credentials
- [ ] Attempt login with invalid credentials
- [ ] Token stored in localStorage
- [ ] Dashboard loads with user data
- [ ] Fetch teams works
- [ ] Error handling shows user-friendly message
- [ ] Loading state displays during requests

---

## 🖨️ Browser Compatibility

**Required:**
- [ ] Chrome/Chromium (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

**Test:**
- [ ] Styles render correctly
- [ ] All functionality works
- [ ] No console errors
- [ ] No CSS warnings

---

## ♿ Accessibility

- [ ] Keyboard navigation works
  - [ ] Tab through form inputs
  - [ ] Enter submits forms
  - [ ] Escape closes modals
- [ ] Focus visible on all interactive elements
- [ ] Form labels associated with inputs
- [ ] Error messages announced
- [ ] Button text clear and descriptive
- [ ] Color not only indicator (also text/icons)

---

## 📊 Performance

- [ ] Page loads in < 2 seconds
- [ ] Build size reasonable (~200KB)
- [ ] No layout shifts (CLS = 0)
- [ ] Transitions smooth (60fps)
- [ ] No memory leaks in browser

---

## 🐛 Bug Reporting

If issues found, report with:
1. **What:** Describe the issue
2. **Where:** Component/page name
3. **Steps:** How to reproduce
4. **Expected:** What should happen
5. **Actual:** What actually happens
6. **Browser:** Chrome v123, etc.
7. **Device:** Desktop/Tablet/Mobile

---

## ✅ Final Verification

- [ ] All components render without errors
- [ ] No TypeScript errors in console
- [ ] No CSS errors in console
- [ ] Build completes successfully
- [ ] All tests pass
- [ ] Responsive on all breakpoints
- [ ] Theme switching works
- [ ] API integration working
- [ ] Forms submit correctly
- [ ] Errors display gracefully

---

## 📝 Sign-Off

**Tested By:** ________________________  
**Date:** ________________________  
**Status:** ☐ PASS ☐ FAIL  

**Notes:**
```
[Add any notes here]
```

---

**Test Guide Version:** 1.0  
**Last Updated:** July 10, 2026
