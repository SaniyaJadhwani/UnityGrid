# API Testing with Postman

## Steps to Test RESTful APIs

1. **Open Postman**: Launch the Postman application installed on your system.

2. **Import Collection**: 
   - Click on "Import" in Postman.
   - Select "File" and choose `postman_collection.json` from the project root.
   - The collection "Local Resolve Board API" will be imported.

3. **Set Environment Variables**:
   - Create a new environment in Postman (e.g., "Local API").
   - Add variables:
     - `token`: Leave empty initially.
     - `admin_token`: Leave empty initially.
     - `issue_id`: Leave empty initially.
     - `feedback_id`: Leave empty initially.

4. **Test Health Check**:
   - Select "Health Check" request.
   - Click "Send".
   - Expected: 200 OK with status and timestamp.

5. **Test Registration**:
   - Select "Register" request.
   - Click "Send".
   - Expected: 201 Created with user data and token.
   - Copy the token from response and set it as `token` in environment.

6. **Test Login**:
   - Select "Login" request.
   - Click "Send".
   - Expected: 200 OK with user data and token.
   - Update `token` if needed.

7. **Test Admin Login**:
   - Select "Admin Login" request.
   - Click "Send".
   - Expected: 200 OK with admin user data and token.
   - Set the token as `admin_token` in environment.

8. **Test Profile**:
   - Select "Profile" request.
   - Ensure `token` is set.
   - Click "Send".
   - Expected: 200 OK with user profile data.

9. **Test Get All Issues**:
   - Select "Get All Issues" request.
   - Click "Send".
   - Expected: 200 OK with array of issues.

10. **Test Create Issue**:
    - Select "Create Issue" request.
    - Ensure `token` is set.
    - Click "Send".
    - Expected: 201 Created with issue data.
    - Copy the `_id` from response and set as `issue_id`.

11. **Test Delete Issue**:
    - Select "Delete Issue" request.
    - Ensure `admin_token` is set and `issue_id` is set.
    - Click "Send".
    - Expected: 200 OK with deleted issue data.

12. **Test Get All Feedback**:
    - Select "Get All Feedback" request.
    - Click "Send".
    - Expected: 200 OK with array of feedback.

13. **Test Create Feedback**:
    - Select "Create Feedback" request.
    - Click "Send".
    - Expected: 201 Created with feedback data.
    - Copy the `_id` and set as `feedback_id`.

14. **Test Delete Feedback**:
    - Select "Delete Feedback" request.
    - Ensure `admin_token` is set and `feedback_id` is set.
    - Click "Send".
    - Expected: 200 OK with deleted feedback data.

## Notes
- Server is running on http://localhost:5000
- Frontend is running on http://localhost:8081
- Default admin credentials: admin@unitygrid.com / admin123
- Ensure MongoDB is running.
- For protected routes, use the appropriate token in Authorization header.
