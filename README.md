# 🚕 TaxiBy: Hybrid Minibus Taxi Transit Engine

**TaxiBy** is an event-driven, local-first mobility platform specifically designed to digitize and optimize the South African minibus taxi industry without disrupting its highly efficient existing operational structures. 

Unlike standard door-to-door ride-hailing services (like Uber or Bolt), TaxiBy is built completely around fixed commuter corridors, informal roadside boarding patterns, and rank-based operations governed by local taxi associations.

## 🚀 Core Features & Architectural Breakthroughs

* **📡 Roadside Radar Streams:** Allows commuters to safely view live oncoming vehicle ETAs and real-time empty seat counts along their travel corridor from indoors using high-performance WebSockets.
* **⏱️ Geofenced Auto-Expiry Engine:** A low-latency tracking pipeline powered by Redis and PostGIS that automatically purges digital locks if a vehicle moves 100 meters past a waiting commuter without boarding confirmation, completely protecting driver income from "ghost bookings."
* **🪑 Dynamic Offloading Inventory ("Short Left"):** Features massive, distraction-free tap targets for drivers to instantly update seating vacancy (`+1` / `-1`) on the move when a commuter shouts physical transit commands.
* **📋 Marshal Queue Management:** Empowers rank marshals to log physical queues and trigger dynamic "Pre-Fill Dispatches," sending taxis onto routes partially empty when roadside radar demand guarantees they will fill up within minutes.

## 🛠️ Technology Stack Preview

* **Backend Environment:** Node.js / TypeScript (Event-driven Micro-architecture)
* **Real-Time Pub/Sub Layer:** WebSockets (MQTT-compatible for ultra-low mobile data consumption)
* **High-Frequency Telemetry Cache:** Redis Enterprise (In-Memory Geospatial `GEOADD` mapping)
* **Persistent Relational Database:** PostgreSQL with PostGIS extension for spatial corridor analytics
