# Golden Hour
Cloud platform prototype that turns vehicle telematics crash signals into hospital pre-alerts.

## Flow
Telematics (accelerometer, gyroscope, airbag, GPS) -> severity -> false-alert check -> hospital ranking -> route and pre-alert

## Run
    npm install
    npm run dev      # web demo, http://localhost:5173
    npm run server   # API, http://localhost:3000

## Test the API
    curl -X POST http://localhost:3000/api/incidents -H "Content-Type: application/json" \
      -d '{"lat":8.1833,"lng":77.4119,"impactG":11,"angularVelocity":260,"airbag":true,"bloodGroup":"O+"}'

## Limits
Rule-based (no trained AI yet), fictional hospitals, in-memory storage, no authentication, no real notifications.

## Next
1. Verified hospital feed for emergency beds and blood stock
2. Operator verification and hospital notification
3. Road travel time using a maps routing API
4. Train a model on labelled crash data
5. Encryption and consent for location and medical data
