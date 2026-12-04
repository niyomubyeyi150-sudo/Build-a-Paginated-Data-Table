
# Abanyamuryango – Paginated Members Directory

## Project Overview

Abanyamuryango is a responsive members directory built as part of the Advanced Frontend Web Development Week 9 workshop on Data Fetching in React. The project demonstrates how to retrieve data from an external API and display it in a paginated, searchable, sortable, and filterable table. The application uses the DummyJSON Users API to retrieve member information and provides an interface for browsing the displayed data.

## Technologies Used

- **React** – Building reusable UI components.
- **Vite** – Development environment and build tool.
- **Tailwind CSS v4** – Styling and responsive layouts.
- **Axios** – Communicating with the external API.
- **TanStack Query** – Managing server data, caching, and prefetching.
- **JavaScript** – Application logic.
- **DummyJSON Users API** – Providing member data.

## How the Project Was Implemented

### 1. API Connection

We started by configuring an Axios instance in `src/api/client.js`.

```javascript
import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 8000,
});
```

We then created `src/api/users.js` to handle requests to the Users API.

The service retrieves selected user information, including names, email addresses, phone numbers, ages, gender, company, address, and profile images.

### 2. Data Fetching with TanStack Query

We used TanStack Query to manage API requests and server data.

In `src/features/users/queries.js`, we created query keys and a reusable `useUsers` hook.

This allows the application to:

- Fetch member data.
- Cache API responses.
- Keep previous results visible while new data loads.
- Prefetch the next page to improve navigation.

### 3. Server-Side Pagination

We implemented pagination using the API's `limit` and `skip` parameters.

The skip value is calculated using:

```javascript
const skip = (page - 1) * pageSize;
```

Users can select 10, 20, or 50 members per page.

The total number of pages is calculated from the total number of records returned by the API.

### 4. Server-Side Sorting

We implemented sortable table headings using the API parameters `sortBy` and `order`.

Users can sort supported columns, including member name, email, phone, age, and gender.

Clicking a column heading changes its sorting direction between ascending and descending.

### 5. Debounced Search

We created a reusable `useDebounce` hook in `src/hooks/useDebounce.js`.

The hook delays the search update by 400 milliseconds after the user stops typing.

This prevents unnecessary API requests for every keystroke.

The search functionality uses the DummyJSON `/users/search` endpoint.

### 6. Gender Filtering

We implemented a gender filter with three options:

- All genders
- Female
- Male

The filter uses the DummyJSON `/users/filter` endpoint.

Selecting a gender clears the current search query and resets pagination to the first page.

### 7. URL-Synchronized Table State

We created a custom `useTableParams` hook to manage table state through URL query parameters.

The URL stores:

- Current page
- Page size
- Sorting column
- Sorting direction
- Search query
- Gender filter

For example:

```text
/members?page=3&pageSize=10&sortBy=age&order=desc
```

This makes table views shareable and allows the browser Back and Forward buttons to restore previous table states.

## Responsive Table Design Choice

We chose to keep the traditional table structure on smaller screens and use horizontal scrolling instead of converting the table rows into cards.

This decision was made because the directory contains several related columns, including member name, email, phone number, age, gender, and company.

Keeping the information in a table makes it easier to compare members across the same columns and preserves the structure expected of a data table.

On smaller screens, displaying every column at once would make the text too small and the layout difficult to use.

Horizontal scrolling allows users to access all columns without hiding important information or changing the table structure.

We also made the search and filter controls responsive by stacking them vertically on smaller screens.

This approach maintains the functionality of the table on desktop and mobile devices.

## Loading, Updating, Empty and Error States

We implemented different states to provide feedback while working with API data.

- **Loading state:** Skeleton rows appear while the initial data is being fetched.
- **Updating state:** Previous results remain visible with a faded appearance while new data is loading.
- **Empty state:** A message appears when a search or filter returns no matching members.
- **Error state:** An error message is displayed when an API request fails, with an option to retry.

These states help users understand what is happening instead of seeing a blank or unresponsive table.

## Screenshots

The following screenshots demonstrate the different application layouts and data states.
### 1. Desktop View

The desktop screenshot shows the members directory, search and filter controls, table columns, and pagination.

![Desktop Members Directory](/src/assets/desktop%20screen.png)

### 2. Mobile View

The mobile screenshot demonstrates the responsive layout at a 360px viewport width, including the vertically arranged controls and horizontally scrollable table.

![Mobile Members Directory](/src/assets/mobile%20responsive.png)

### 3. Empty State

This screenshot demonstrates the interface when a search returns no matching members.

![Empty State](/src/assets/image.png)

### 4. Error State

This screenshot demonstrates how the application responds when the API cannot be reached.

![Error State](/src/assets/error-state.png)

## Testing

The following functionality was tested during development:

- Changing page sizes between 10, 20, and 50 members.
- Navigating between pages.
- Sorting columns in ascending and descending order.
- Searching with a 400ms debounce.
- Filtering members by gender.
- Displaying loading and updating states.
- Displaying empty and error states.
- Restoring table settings from URL parameters.
- Using browser Back and Forward navigation.
- Navigating interactive controls using the keyboard.

## Conclusion

This project demonstrates practical React data-fetching techniques and the implementation of a responsive paginated data table.

It combines API integration, reusable components, custom hooks, server-side table operations, caching, URL synchronization, and responsive design to create a functional members directory.
