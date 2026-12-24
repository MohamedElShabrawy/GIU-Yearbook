# Lab 10B: answers

## Questions in the steps

**Question 1. `data` and `meta`**
`data` holds the students of the current page. `meta` describes the paging: `last_page` says how many pages exist, `current_page` which one this is, and `total` how many students match across all pages.

**Question 2. Headers the browser sends and Postman does not**
The important one is `Origin: http://localhost:4200`. The browser adds it because the page (port 4200) calls a different origin (port 8000), and it only lets the page read the answer if Laravel allows that origin with `Access-Control-Allow-Origin`. The browser also adds `Referer`, `Sec-Fetch-Site`, `Sec-Fetch-Mode`, `Sec-Fetch-Dest` and `Accept-Language`, and its own `User-Agent`. Postman is not a web page, so it has no origin and CORS does not apply to it.

**Question 3. Why `debounceTime` and `switchMap`**
- Without `debounceTime`, every key press sends a request: typing "maya" quickly shows four (`m`, `ma`, `may`, `maya`). With it there is one, 300 ms after the last key. Typing slowly, with more than 300 ms between keys, still sends one per key.
- Without `switchMap` (for example with `mergeMap`), older requests are not cancelled. They all finish, in any order, so a slow answer for "ma" can arrive last and replace the results for "maya". With `switchMap`, an unfinished older request shows as "(canceled)" in the Network tab.

**Question 4. The faculty dropdown**
The page now holds only one page of at most 6 students. A dropdown built from them would miss every faculty that appears only on other pages, and after choosing "Design" it would offer nothing but Design. So it loops over the fixed list `FACULTIES`.

**Step 5.4. Page 3, then a new faculty**
The next request has `page=1`.

## Reflection questions

1. **`debounceTime` and `switchMap`.** `debounceTime` solves too many requests: it waits until typing stops. `switchMap` solves answers in the wrong order: a new query cancels the previous request, so an old answer cannot overwrite a newer one.
2. **`catchError` inside `switchMap`.** An error ends the stream it happens in. Inside, only that one request ends, and the outer stream keeps listening for the next query. Outside, the first error would end the whole stream, and no later filter or page click would load anything.
3. **Back to page 1.** A new filter gives a new, often shorter list. Page 5 of the old list may not exist in the new one, so the user would see an empty page although there are matches.
4. **The fixed faculty list.** The page never has all students, so it cannot know all faculties from its data. The list must stay in sync with `Student::FACULTIES` in Laravel.
5. **Unit test or Postman.** The unit test uses a fake service and checks the page alone: which query it asks for, and what it shows for results, no results and an error. The Postman collection checks the real API: status codes, validation, filtering, sorting and the JSON. Neither one checks that the two fit together.
