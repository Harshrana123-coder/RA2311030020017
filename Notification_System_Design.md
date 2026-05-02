# Stage 1 - Notification Priority System

## Approach

Notifications are fetched from the provided API.

Each notification is assigned a priority based on its type:
- Placement = Highest priority
- Result = Medium priority
- Event = Lowest priority

Sorting is performed based on:
1. Priority (higher first)
2. Timestamp (latest first)

## Efficiency

Sorting is done using JavaScript's built-in sort (O(n log n)).

To handle continuous incoming notifications efficiently:
- A Min Heap of size N (Top 10) can be used
- This ensures O(log N) insertion

## Conclusion

The system efficiently identifies and displays the top N notifications based on importance and recency.