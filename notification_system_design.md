# Campus Notification System Design

## 1. How Priority is Calculated
The system calculates a priority score for each notification to decide which ones are most important. 
The score is made of two parts:
- **Type Weight**: Placement notifications are the most important, so they get the highest score (like 3). Event notifications get a medium score (2), and Result notifications get the lowest score (1). Any other type gets a 0.
- **Recency Score**: We also look at the timestamp. Newer notifications get a slight boost compared to older ones. We sort them by date and give higher index values to the newer ones.

`Total Priority Score = Type Weight + Recency Score`
Then we just sort the notifications based on this total score in descending order to get the top N notifications.

## 2. Handling New Incoming Notifications
Since this is a frontend-only app and we are not using a database, whenever a user wants to see new notifications or refreshes the page, the app fetches the latest data from the API.
In a real-world scalable system, we could use WebSockets or Server-Sent Events (SSE) to push new notifications to the frontend instantly without refreshing. But for now, pulling from the API works fine for this assignment.

## 3. Time Complexity
- **Fetching from API**: O(1) from our side, depends on network.
- **Calculating Priority & Sorting**: 
  - First, we loop through all notifications to assign scores: O(N) where N is number of notifications.
  - Then we sort the array based on the score: O(N log N) because of the JavaScript native sort function.
  - Overall time complexity is O(N log N). Since N is usually small (like 100-200 notifications), this is very fast.

## 4. Trade-offs
- **No Database**: By not using a database, we save time and complexity, but it means if the user marks a notification as "read", it will reset when they refresh the page.
- **Client-Side Sorting**: We are downloading all notifications and then sorting them in the browser. This is okay for a few hundred items, but if there were 10,000+ notifications, it would make the browser slow. In a bigger app, the backend should do the sorting and just send the top N to the frontend.
- **Simple React State**: I used simple React hooks instead of Redux. It's much easier to read and maintain for a small assignment like this, but might get messy if the app grows bigger.
