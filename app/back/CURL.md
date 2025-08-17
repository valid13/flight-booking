### FLIGHT

- curl http://localhost:4000/api/v1/flights/mock-1
- curl http://localhost:4000/api/v1/flights/
- curl -X POST http://localhost:4000/api/v1/flights/search \
  -H "Content-Type: application/json" \
  -d '{
  "source": "JFK",
  "destination": "LHR",
  "departureDate": "2025-02-01",
  "sortBy": "price",
  "sortOrder": "asc",
  "limit": 10,
  "page": 1
  }'
- curl -X POST http://localhost:4000/api/v1/flights/search \
  -H "Content-Type: application/json" \
  -d '{
  "source": "JFK",
  "destination": "LHR",
  "departureDate": "2025-02-01",
  "arrivalDate": "2025-02-01",
  "sortBy": "price",
  "sortOrder": "asc",
  "limit": 10,
  "page": 1
  }'

### BOOKING

- curl -X POST http://localhost:4000/api/v1/bookings \
  -H "Content-Type: application/json" \
  -d '{
  "flightId": "mock-1",
  "passenger": {
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "1234567890"
  }
  }'
