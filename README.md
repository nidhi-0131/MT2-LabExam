# MT2-LABEXAM: Neighbourhood Grocery Store

## Run
1. `npm install`
2. `node expressApp.js`
3. Open http://localhost:4000

## Endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | / | Welcome page |
| GET | /timings | Store timings |
| GET | /items | All items |
| GET | /items/low-stock | Items with stock below 10 |
| GET | /items/:id | One item |
| POST | /items | Add item (201, 400, 409) |
| PUT | /items/:id | Update item (200, 400, 404) |
| DELETE | /items/:id | Delete item (200, 404) |

## MongoDB
Queries are in `grocery.mongodb.js`. Run them in order in mongosh, Compass or the VS Code MongoDB playground.

## Screenshots
See the `screenshots/` folder.