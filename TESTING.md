# AgentZ Store - Testing Checklist

## 🧪 Pre-Launch Testing Checklist

### Functionality Tests
- [ ] **Form Validation**
  - [ ] Valid email formats accepted
  - [ ] Invalid email formats rejected
  - [ ] Empty fields show error messages
  - [ ] Required field validation works
  - [ ] Role selection works correctly

- [ ] **Form Submission**
  - [ ] Successful submission shows success message
  - [ ] Form resets after successful submission
  - [ ] Loading state displays during submission
  - [ ] Error handling works for failed submissions

- [ ] **Email Integration**
  - [ ] Welcome emails are sent successfully
  - [ ] Email templates render correctly
  - [ ] Admin notification emails work
  - [ ] Bounce handling is in place

- [ ] **Google Sheets Integration**
  - [ ] New submissions appear in Google Sheets
  - [ ] Data is formatted correctly (email, role, timestamp)
  - [ ] Duplicate entries are handled appropriately
  - [ ] API errors are handled gracefully

### Security Tests
- [ ] **Rate Limiting**
  - [ ] API endpoints are rate limited
  - [ ] Form submissions are rate limited
  - [ ] Rate limit headers are returned
  - [ ] Blocked requests return appropriate status

- [ ] **Input Validation**
  - [ ] XSS attempts are blocked
  - [ ] SQL injection attempts are handled
  - [ ] Large payloads are rejected
  - [ ] Invalid characters are sanitized

- [ ] **Security Headers**
  - [ ] HTTPS is enforced in production
  - [ ] CSP headers are present and correct
  - [ ] X-Frame-Options prevents embedding
  - [ ] HSTS headers are set

- [ ] **CORS Configuration**
  - [ ] Only allowed origins can access API
  - [ ] Preflight requests work correctly
  - [ ] Unauthorized origins are blocked

### Performance Tests
- [ ] **Load Testing**
  - [ ] Server handles concurrent requests
  - [ ] Response times are acceptable (< 2s)
  - [ ] Memory usage stays within limits
  - [ ] No memory leaks after load testing

- [ ] **Frontend Performance**
  - [ ] Page loads in under 3 seconds
  - [ ] Lighthouse score > 90
  - [ ] Images are optimized
  - [ ] CSS/JS is minified

- [ ] **API Performance**
  - [ ] Google Sheets API calls are optimized
  - [ ] Email sending is asynchronous
  - [ ] Error responses are fast
  - [ ] Health check endpoint responds quickly

### Browser Compatibility
- [ ] **Desktop Browsers**
  - [ ] Chrome (latest 2 versions)
  - [ ] Firefox (latest 2 versions)
  - [ ] Safari (latest 2 versions)
  - [ ] Edge (latest 2 versions)

- [ ] **Mobile Browsers**
  - [ ] Mobile Chrome (Android)
  - [ ] Mobile Safari (iOS)
  - [ ] Samsung Internet
  - [ ] Mobile Firefox

- [ ] **Responsive Design**
  - [ ] Mobile (320px - 768px)
  - [ ] Tablet (768px - 1024px)
  - [ ] Desktop (1024px+)
  - [ ] Ultra-wide (1920px+)

### Accessibility Tests
- [ ] **Screen Reader Compatibility**
  - [ ] Form fields have proper labels
  - [ ] Error messages are announced
  - [ ] Navigation is keyboard accessible
  - [ ] ARIA attributes are used correctly

- [ ] **Keyboard Navigation**
  - [ ] Tab order is logical
  - [ ] All interactive elements are focusable
  - [ ] Enter key submits form
  - [ ] Escape key clears modals/errors

- [ ] **Color Contrast**
  - [ ] Text meets WCAG AA standards
  - [ ] Links are distinguishable
  - [ ] Error states are clear
  - [ ] Focus indicators are visible

### SEO & Analytics Tests
- [ ] **Meta Tags**
  - [ ] Title tag is descriptive
  - [ ] Meta description is compelling
  - [ ] Open Graph tags are present
  - [ ] Twitter Card tags work

- [ ] **Structured Data**
  - [ ] Schema.org markup is valid
  - [ ] Google Rich Results test passes
  - [ ] Breadcrumbs are marked up

- [ ] **Analytics**
  - [ ] Google Analytics tracking works
  - [ ] Form submission events fire
  - [ ] Error events are tracked
  - [ ] Page views are recorded

### DevOps & Monitoring Tests
- [ ] **Deployment**
  - [ ] Production build completes successfully
  - [ ] Environment variables are loaded
  - [ ] Health check endpoint works
  - [ ] Logs are generated properly

- [ ] **Error Monitoring**
  - [ ] Sentry captures errors correctly
  - [ ] Error rates are within acceptable limits
  - [ ] Alert notifications work
  - [ ] Error details are sufficient for debugging

- [ ] **Backup & Recovery**
  - [ ] Google Sheets data is accessible
  - [ ] Environment variables are backed up
  - [ ] Deployment rollback works
  - [ ] Database/sheets can be restored

## 📋 Testing Procedures

### Manual Testing Steps

1. **Basic Functionality Test**
   ```bash
   # Start the application
   npm start
   
   # Navigate to http://localhost:3000
   # Fill out and submit the waitlist form
   # Verify success message and email
   # Check Google Sheets for new entry
   ```

2. **Security Testing**
   ```bash
   # Test rate limiting
   curl -X POST http://localhost:3000/api/waitlist \
     -H "Content-Type: application/json" \
     -d '{"email":"test@test.com","role":"developer"}' \
     --rate 10/sec
   
   # Check security headers
   curl -I https://yourdomain.com
   ```

3. **Performance Testing**
   ```bash
   # Install Apache Bench
   ab -n 1000 -c 10 http://localhost:3000/
   
   # Or use Artillery
   npm install -g artillery
   artillery quick --count 100 --num 10 http://localhost:3000/
   ```

### Automated Testing Setup

1. **Install Testing Dependencies**
   ```bash
   npm install --save-dev jest supertest puppeteer lighthouse
   ```

2. **Run Tests**
   ```bash
   npm test           # Unit tests
   npm run test:e2e   # End-to-end tests
   npm run test:perf  # Performance tests
   ```

### Testing Environments

- **Development**: `http://localhost:3000`
- **Staging**: `https://staging.yourdomain.com`
- **Production**: `https://yourdomain.com`

### Test Data

Use these test cases for comprehensive testing:

```json
{
  "validEmails": [
    "test@example.com",
    "user+tag@domain.co.uk",
    "firstname.lastname@company.com"
  ],
  "invalidEmails": [
    "invalid-email",
    "@domain.com",
    "user@",
    "user@.com"
  ],
  "roles": [
    "developer",
    "business-owner",
    "designer",
    "other"
  ]
}
```

## 🔍 Monitoring After Launch

### Daily Checks
- [ ] Check error logs for new issues
- [ ] Monitor server response times
- [ ] Verify email deliverability
- [ ] Check Google Sheets API quota

### Weekly Reviews
- [ ] Analyze user signup patterns
- [ ] Review security logs
- [ ] Check performance metrics
- [ ] Update dependencies if needed

### Monthly Audits
- [ ] Full security audit
- [ ] Performance optimization review
- [ ] SEO performance analysis
- [ ] User feedback analysis

---

**Testing completed? Ready for launch! 🚀**

## Quick Test Commands

```bash
# Health check
curl http://localhost:3000/health

# Test form submission
curl -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","role":"developer"}'

# Check security headers
curl -I https://yourdomain.com | grep -i "x-\|security\|strict"
```