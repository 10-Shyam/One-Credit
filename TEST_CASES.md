# Portfolio Website - Test Cases

## 📋 Test Case Documentation

**Project**: Shyam L K - Professional Portfolio  
**Test Date**: March 27, 2026  
**Environment**: Chrome, Firefox, Safari, Edge  
**Platform**: Windows, macOS, Linux, Mobile (iOS/Android)

---

## Table of Contents
1. [Functional Test Cases](#functional-test-cases)
2. [UI/UX Test Cases](#uiux-test-cases)
3. [Responsiveness Test Cases](#responsiveness-test-cases)
4. [Performance Test Cases](#performance-test-cases)
5. [Cross-Browser Test Cases](#cross-browser-test-cases)
6. [Accessibility Test Cases](#accessibility-test-cases)
7. [Security Test Cases](#security-test-cases)

---

## Functional Test Cases

### TC-F001: Page Load
**Objective**: Verify the portfolio loads correctly  
**Steps**:
1. Open browser
2. Navigate to `http://localhost:8000`
3. Wait for page to load

**Expected Result**:
- ✅ Page loads within 2 seconds
- ✅ All content is visible
- ✅ No console errors (F12 DevTools)
- ✅ React app renders successfully

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F002: Header Navigation
**Objective**: Verify navigation header works  
**Steps**:
1. Load portfolio
2. Check header is sticky (scroll page)
3. Click each nav link: Home, Skills, Projects, Education, Contact

**Expected Result**:
- ✅ Header stays at top when scrolling
- ✅ All nav links are clickable
- ✅ Links have hover effects
- ✅ Logo is visible and clickable

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F003: Hero Section Display
**Objective**: Verify hero section content  
**Steps**:
1. Load portfolio
2. View hero section (top of page)
3. Verify all elements display

**Expected Result**:
- ✅ Title "Shyam L K" is visible
- ✅ Subtitle "Backend Engineer & AI/ML Enthusiast" displays
- ✅ Description text is readable
- ✅ "View My Work" button is clickable
- ✅ "Get In Touch" button is clickable
- ✅ Animated box is visible with animation

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F004: Skills Section
**Objective**: Verify skills section content  
**Steps**:
1. Scroll to Skills section
2. View all skill cards
3. Verify content in each card

**Expected Result**:
- ✅ Section title "Technical Skills" displays
- ✅ 4 skill cards visible: Languages, Backend, Frontend, Tools
- ✅ Each card has category title
- ✅ Each card lists correct items
- ✅ Cards have hover effects (scale & shadow)
- ✅ Skill items have bullet points

**Expected Skills**:
- Languages: Python, Java, HTML
- Backend: REST APIs, Data Processing, File Automation
- Frontend: HTML5, CSS3, React.js
- Tools: Git, VS Code, Linux Terminal

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F005: Projects Section
**Objective**: Verify projects section content  
**Steps**:
1. Scroll to Projects section
2. View all project cards
3. Verify project details

**Expected Result**:
- ✅ Section title "Featured Projects" displays
- ✅ 4 project cards visible
- ✅ Each project has title, description, tags
- ✅ Cards have hover animations
- ✅ "View Project" links are present

**Expected Projects**:
1. Web Scraper with Python
   - Tags: Python, BeautifulSoup, Data
   
2. Student Management System
   - Tags: Java, OOP, Database
   
3. Personal Portfolio Website
   - Tags: HTML, CSS, Responsive
   
4. Python Automation Script
   - Tags: Python, Automation, Scripts

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F006: Education Section
**Objective**: Verify education section content  
**Steps**:
1. Scroll to Education section
2. View education timeline
3. Verify all details

**Expected Result**:
- ✅ Section title "Education" displays
- ✅ Education item shows:
  - Degree: BE in Artificial Intelligence & Machine Learning
  - Institution: Engineering Institute
  - Period: 2022 - Present
  - Description visible
- ✅ Timeline styling applied
- ✅ Hover effects work

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F007: Contact Section
**Objective**: Verify contact section functionality  
**Steps**:
1. Scroll to Contact section
2. Verify contact information
3. Test contact form fields

**Expected Result**:
- ✅ Section title "Get In Touch" displays
- ✅ Contact information visible:
  - Email: shyam@example.com (with icon 📧)
  - LinkedIn: linkedin.com/in/shyam (with icon 🔗)
  - GitHub: github.com/shyam (with icon 💻)
- ✅ Contact links are clickable
- ✅ Form has 3 input fields:
  1. Name (text input)
  2. Email (email input)
  3. Message (textarea)
- ✅ "Send Message" button is present and clickable
- ✅ Name field required
- ✅ Email field required
- ✅ Message field required

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F008: Footer Section
**Objective**: Verify footer content  
**Steps**:
1. Scroll to bottom of page
2. View footer section

**Expected Result**:
- ✅ Footer displays at bottom
- ✅ Copyright text shows: "© 2026 Shyam L K. All rights reserved."
- ✅ Social media links present: GitHub, LinkedIn, Twitter
- ✅ Social links are clickable
- ✅ Social links open in new tab
- ✅ Credit text: "Crafted with React.js & Modern Web Technologies"

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F009: Form Validation
**Objective**: Verify form input validation  
**Steps**:
1. Go to Contact section
2. Try submitting empty form
3. Try submitting with invalid email
4. Fill form correctly and submit

**Expected Result**:
- ✅ Form prevents submission when empty
- ✅ Name field shows required validation
- ✅ Email field shows required validation
- ✅ Message field shows required validation
- ✅ Invalid email shows error
- ✅ Form accepts valid inputs

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-F010: Scroll Smooth Behavior
**Objective**: Verify smooth scrolling  
**Steps**:
1. Click "View My Work" button in Hero
2. Observe scrolling behavior
3. Click "Get In Touch" button
4. Observe scrolling behavior

**Expected Result**:
- ✅ Clicking "View My Work" smoothly scrolls to Projects
- ✅ Clicking "Get In Touch" smoothly scrolls to Contact
- ✅ Scrolling is animated, not instant

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

## UI/UX Test Cases

### TC-U001: Color Scheme
**Objective**: Verify correct color implementation  
**Steps**:
1. Open DevTools (F12)
2. Inspect elements
3. Verify computed styles

**Expected Results**:
- ✅ Primary color (Cyan #00d8ff) used in accents
- ✅ Secondary color (Purple #7c3aed) in gradients
- ✅ Background (Dark #0f1419) correct
- ✅ Text color (Light #f5f8ff) for readability
- ✅ Proper contrast ratio (WCAG AA minimum)

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-U002: Typography
**Objective**: Verify font rendering  
**Steps**:
1. Check font family in page
2. Verify font sizes
3. Check font weights

**Expected Result**:
- ✅ Font family: Poppins (Google Fonts)
- ✅ Headings are bold (weight 700-800)
- ✅ Body text is regular (weight 400)
- ✅ Links are visible and distinguishable
- ✅ Text is readable at all sizes

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-U003: Button Styling
**Objective**: Verify button visual design  
**Steps**:
1. Locate all buttons on page
2. Hover over buttons
3. Verify visual feedback

**Expected Result**:
- ✅ Primary buttons have gradient background
- ✅ Secondary buttons have outline style
- ✅ Buttons have hover effects (scale/shadow)
- ✅ Button text is centered
- ✅ Button padding is consistent
- ✅ Button border radius is rounded

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-U004: Card Styling
**Objective**: Verify card visual design  
**Steps**:
1. Inspect skill cards
2. Inspect project cards
3. Hover over cards

**Expected Result**:
- ✅ Cards have gradient backgrounds
- ✅ Cards have border styling
- ✅ Cards have rounded corners
- ✅ Cards have shadow effects
- ✅ Hover effect scales card up
- ✅ Border color changes on hover

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-U005: Animations
**Objective**: Verify animation effects  
**Steps**:
1. Load page (check fade-in)
2. Hover over elements (check hover animations)
3. Check animated box (check float animation)

**Expected Result**:
- ✅ Elements fade in on page load
- ✅ Elements scale on hover
- ✅ Animated box floats smoothly
- ✅ Animations are smooth (60fps)
- ✅ No stuttering or lag

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-U006: Spacing & Layout
**Objective**: Verify consistent spacing  
**Steps**:
1. Check section padding
2. Check element margins
3. Check alignment

**Expected Result**:
- ✅ Sections have 80px padding (60px mobile)
- ✅ Container has 20px horizontal padding
- ✅ Elements are properly aligned
- ✅ Grid gaps are consistent
- ✅ No overlapping elements

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

## Responsiveness Test Cases

### TC-R001: Mobile View (480px)
**Objective**: Verify layout on mobile devices  
**Steps**:
1. Open DevTools (F12)
2. Toggle Device Toolbar
3. Select iPhone SE (375px)
4. Test all sections

**Expected Result**:
- ✅ Header navigation is responsive
- ✅ Hero section stacks vertically
- ✅ Animated box is sized for mobile
- ✅ Skill cards stack in 1 column
- ✅ Project cards stack in 1 column
- ✅ Contact form is readable
- ✅ All text is readable without zoom
- ✅ Buttons are touch-friendly (44px minimum)
- ✅ No horizontal scroll

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-R002: Tablet View (768px)
**Objective**: Verify layout on tablets  
**Steps**:
1. Device Toolbar → iPad (768px)
2. Test all sections
3. Check layout changes

**Expected Result**:
- ✅ Layout adjusts for medium screens
- ✅ Grid displays appropriately
- ✅ Text remains readable
- ✅ Navigation is accessible
- ✅ Images/boxes scale correctly
- ✅ No unused whitespace

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-R003: Desktop View (1200px+)
**Objective**: Verify layout on desktop  
**Steps**:
1. Full browser window
2. Resize to 1920px width
3. Check responsive behavior

**Expected Result**:
- ✅ Hero section displays 2-column grid
- ✅ Container max-width respected (1200px)
- ✅ Skill cards display in grid
- ✅ Project cards display in grid
- ✅ Contact cards display side-by-side
- ✅ Proper spacing maintained

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-R004: Orientation Change
**Objective**: Verify layout on orientation change  
**Steps**:
1. Open on mobile device
2. Portrait orientation
3. Rotate to landscape
4. Verify layout adjusts

**Expected Result**:
- ✅ Layout adjusts smoothly
- ✅ No broken layout on rotation
- ✅ All content remains visible
- ✅ Text is readable
- ✅ Buttons are accessible

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-R005: Window Resize
**Objective**: Verify fluid responsive design  
**Steps**:
1. Open on desktop
2. Slowly resize browser window
3. From 1920px down to 320px

**Expected Result**:
- ✅ Layout adapts smoothly to all widths
- ✅ No layout jumps or shifts
- ✅ Elements scale proportionally
- ✅ Text wraps appropriately
- ✅ No horizontal scrollbar appears

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

## Performance Test Cases

### TC-P001: Page Load Speed
**Objective**: Measure page load performance  
**Steps**:
1. Open Chrome DevTools (F12)
2. Network tab
3. Clear cache (Cmd+Shift+Delete)
4. Reload page
5. Measure load time

**Expected Result**:
- ✅ HTML loads in < 0.5s
- ✅ CSS loads in < 0.5s
- ✅ React library loads in < 1.0s
- ✅ Page interactive in < 2s
- ✅ Total page size < 500KB

**Metrics**:
- HTML: __ ms
- CSS: __ ms
- JS: __ ms
- Total: __ ms

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-P002: Lighthouse Score
**Objective**: Check Google Lighthouse performance  
**Steps**:
1. Open Chrome DevTools (F12)
2. Lighthouse tab
3. Run audit
4. Check all metrics

**Expected Result**:
- ✅ Performance: ≥ 90
- ✅ Accessibility: ≥ 90
- ✅ Best Practices: ≥ 85
- ✅ SEO: ≥ 90

**Scores**:
- Performance: __/100
- Accessibility: __/100
- Best Practices: __/100
- SEO: __/100

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-P003: Time to Interactive (TTI)
**Objective**: Measure time before page is interactive  
**Steps**:
1. Open DevTools (F12)
2. Performance tab
3. Record page load
4. Check TTI metric

**Expected Result**:
- ✅ First Contentful Paint (FCP): < 1.5s
- ✅ Largest Contentful Paint (LCP): < 2.5s
- ✅ Cumulative Layout Shift (CLS): < 0.1
- ✅ Time to Interactive: < 3s

**Metrics**:
- FCP: __ ms
- LCP: __ ms
- CLS: __
- TTI: __ ms

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-P004: Memory Usage
**Objective**: Check memory consumption  
**Steps**:
1. Open DevTools (F12)
2. Memory tab
3. Record heap snapshot
4. Analyze memory

**Expected Result**:
- ✅ Initial heap size < 5MB
- ✅ No memory leaks detected
- ✅ Smooth memory usage over time
- ✅ No exponential growth

**Memory Usage**: __ MB

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-P005: Animation Performance
**Objective**: Verify animations run smoothly  
**Steps**:
1. Open DevTools (F12)
2. Rendering tab
3. Enable frame rate meter
4. Interact with animations

**Expected Result**:
- ✅ Animations maintain 60 FPS
- ✅ No frame drops
- ✅ Smooth scrolling maintained
- ✅ No jank or stuttering

**FPS**: __ (should be 60)

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

## Cross-Browser Test Cases

### TC-B001: Chrome Browser
**Objective**: Test on Chrome  
**Steps**:
1. Open Chrome browser
2. Navigate to portfolio
3. Test all functionality
4. Check DevTools console

**Browser Version**: ______________

**Expected Result**:
- ✅ Page loads correctly
- ✅ All features work
- ✅ No console errors
- ✅ Styling correct
- ✅ Animations smooth

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-B002: Firefox Browser
**Objective**: Test on Firefox  
**Steps**:
1. Open Firefox browser
2. Navigate to portfolio
3. Test all functionality
4. Check Developer Tools console

**Browser Version**: ______________

**Expected Result**:
- ✅ Page loads correctly
- ✅ All features work
- ✅ No console errors
- ✅ Styling correct
- ✅ Animations smooth

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-B003: Safari Browser
**Objective**: Test on Safari  
**Steps**:
1. Open Safari browser (macOS)
2. Navigate to portfolio
3. Test all functionality
4. Check Developer Tools console

**Browser Version**: ______________

**Expected Result**:
- ✅ Page loads correctly
- ✅ All features work
- ✅ No console errors
- ✅ Styling correct
- ✅ Animations smooth

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-B004: Edge Browser
**Objective**: Test on Microsoft Edge  
**Steps**:
1. Open Edge browser (Windows)
2. Navigate to portfolio
3. Test all functionality
4. Check DevTools console

**Browser Version**: ______________

**Expected Result**:
- ✅ Page loads correctly
- ✅ All features work
- ✅ No console errors
- ✅ Styling correct
- ✅ Animations smooth

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-B005: Mobile Safari (iOS)
**Objective**: Test on iPhone/iPad Safari  
**Steps**:
1. Open Safari on iOS device
2. Navigate to portfolio
3. Test all functionality
4. Check responsiveness

**Device & iOS Version**: ______________

**Expected Result**:
- ✅ Page loads correctly
- ✅ Touch interactions work
- ✅ Responsive layout correct
- ✅ No horizontal scroll
- ✅ Forms are usable

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-B006: Chrome Mobile (Android)
**Objective**: Test on Android Chrome  
**Steps**:
1. Open Chrome on Android device
2. Navigate to portfolio
3. Test all functionality
4. Check responsiveness

**Device & Android Version**: ______________

**Expected Result**:
- ✅ Page loads correctly
- ✅ Touch interactions work
- ✅ Responsive layout correct
- ✅ No horizontal scroll
- ✅ Forms are usable

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

## Accessibility Test Cases

### TC-A001: Keyboard Navigation
**Objective**: Test navigation using keyboard only  
**Steps**:
1. Open portfolio
2. Press Tab key repeatedly
3. Navigate through all interactive elements
4. Press Shift+Tab to go backwards

**Expected Result**:
- ✅ All links are keyboard accessible
- ✅ All buttons are keyboard accessible
- ✅ Form fields are keyboard navigable
- ✅ Focus indicator is visible
- ✅ Tab order is logical
- ✅ Can interact with all elements via keyboard

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-A002: Screen Reader Support
**Objective**: Test with screen reader  
**Steps**:
1. Enable screen reader (NVDA on Windows, VoiceOver on Mac)
2. Navigate page
3. Read all content
4. Interact with form

**Expected Result**:
- ✅ All headings are announced correctly
- ✅ Links are announced with proper labels
- ✅ Buttons are announced correctly
- ✅ Form labels are associated with inputs
- ✅ Images have alt text (if any)
- ✅ Navigation is announced

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-A003: Color Contrast
**Objective**: Verify adequate color contrast  
**Steps**:
1. Use WebAIM Contrast Checker
2. Check all text colors
3. Verify against WCAG standards

**Expected Result**:
- ✅ All text meets WCAG AA standard (4.5:1)
- ✅ Large text meets WCAG AA standard (3:1)
- ✅ Links are distinguishable
- ✅ No color-only indicators

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-A004: Form Accessibility
**Objective**: Verify form is accessible  
**Steps**:
1. Check form structure
2. Verify labels are present
3. Test with keyboard
4. Test with screen reader

**Expected Result**:
- ✅ All form inputs have labels
- ✅ Labels are associated with inputs
- ✅ Required fields are marked
- ✅ Error messages are clear
- ✅ Inputs are keyboard accessible
- ✅ Placeholder text is not sole label

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-A005: Focus Indicators
**Objective**: Verify focus states are visible  
**Steps**:
1. Open portfolio
2. Press Tab to focus elements
3. Check if focus is visible

**Expected Result**:
- ✅ All fokus states have visible indicator
- ✅ Focus indicator is high contrast
- ✅ Focus indicator surrounds element
- ✅ Focus is not removed via CSS

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

## Security Test Cases

### TC-S001: XSS Prevention
**Objective**: Verify protection against XSS attacks  
**Steps**:
1. Open DevTools Console
2. Try injecting script: `<script>alert('XSS')</script>`
3. Check if it executes

**Expected Result**:
- ✅ Script does not execute
- ✅ React escapes content properly
- ✅ No dangerous HTML injection possible

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-S002: HTTPS Configuration
**Objective**: Verify HTTPS is enabled (when deployed)  
**Steps**:
1. Check URL bar
2. Look for lock icon
3. Check certificate

**Expected Result**:
- ✅ URL starts with https://
- ✅ Lock icon present
- ✅ Valid SSL certificate
- ✅ No mixed content warnings

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-S003: Form Input Validation
**Objective**: Verify form sanitization  
**Steps**:
1. Try entering special characters in form
2. Try SQL injection attempts
3. Try JavaScript in inputs

**Expected Result**:
- ✅ Form accepts normal input
- ✅ Special characters are escaped
- ✅ No code is executed
- ✅ Data is properly handled

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

### TC-S004: Content Security Policy
**Objective**: Verify CSP headers (when deployed)  
**Steps**:
1. Open DevTools
2. Network tab
3. Check response headers
4. Look for Content-Security-Policy header

**Expected Result**:
- ✅ CSP header is present
- ✅ Restricts unsafe inline scripts
- ✅ Restricts external scripts
- ✅ Prevents clickjacking

**Status**: ☐ Pass ☐ Fail  
**Notes**: _________________

---

## Test Execution Summary

### Overall Results
- **Total Test Cases**: 50+
- **Passed**: __
- **Failed**: __
- **Blocked**: __
- **Pass Rate**: ___%

### Critical Issues Found
1. ___________________________
2. ___________________________
3. ___________________________

### Minor Issues Found
1. ___________________________
2. ___________________________

### Recommendations
1. ___________________________
2. ___________________________

### Sign-Off
- **Tester Name**: _______________
- **Test Date**: _______________
- **Status**: ☐ Ready for Deployment ☐ More Testing Needed

---

## Appendix: Test Environment

### Hardware Specifications
- **Processor**: _____________
- **RAM**: ______ GB
- **Storage**: ______ GB
- **Network**: ______ Mbps

### Software Specifications
- **Operating System**: _____________
- **Browser Versions**: _____________
- **DevTools Used**: Chrome DevTools, Lighthouse
- **Testing Tools**: WebAIM, NVDA/VoiceOver

### Test Data
- **Sample Email**: test@example.com
- **Sample Name**: Test User
- **Sample Message**: This is a test message

---

**Test Case Document v1.0**  
**Created**: March 27, 2026  
**Last Updated**: March 27, 2026
