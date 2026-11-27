// ============================================================================
// DATA MODEL: Rich Root-to-Leaf Problem -> Solution + Code + Cost Architecture
// ============================================================================

export const NODES_DATA = {
  root: {
    id: 'root',
    parentId: null,
    level: 0,
    phase: 'Core Vision',
    estCost: '₹45,000 – ₹85,000 (College MVP)',
    title: 'Autonomous Drone E-Commerce',
    subtitle: 'Root Startup Vision',
    category: 'root',
    icon: 'Rocket',
    problem:
      'Traditional e-commerce delivery takes 1–3 days, depends heavily on human riders, suffers from traffic jams, and has high last-mile cost per parcel.',
    solution:
      'An end-to-end automated pipeline: Customer orders online -> Automated warehouse picks & packs -> Drone autonomously flies & delivers within 15–30 minutes.',
    understanding:
      'This is your central startup architecture. It connects 4 synchronized pillars: (1) E-Commerce & Order Brain, (2) Warehouse Auto-Collection, (3) Autonomous Drone Hardware & AI, and (4) Cloud Fleet & DGCA Compliance. Every child bubble solves a specific bottleneck of this root goal.',
    dataFlow: 'Customer Checkout (HTTPS) → Dispatch Engine (Redis) → Warehouse Bots (MQTT) → Drone Autopilot (MAVLink) → Live Map (WebSocket)',
    mistakeToAvoid:
      'Do NOT buy expensive drone hardware on Day 1. First build the software + Gazebo SITL simulator pipeline on your laptop so you can test 100 autonomous flights at zero crash cost.',
    techStack: ['React / Next.js', 'FastAPI (Python)', 'ROS 2 Humble', 'PX4 / ArduPilot', 'MQTT + WebSockets', 'PostgreSQL + PostGIS'],
    codeTitle: 'End-to-End Event Architecture (JSON)',
    codeSnippet: `{
  "event": "ORDER_CONFIRMED",
  "order_id": "ORD_9042",
  "payload_grams": 1250,
  "drop_zone": { "lat": 22.3039, "lng": 70.8022, "apriltag_id": 42 },
  "pipeline": [
    "1. PostGIS checks 5km Green Zone",
    "2. Redis assigns Drone #D-04 (94% SoC)",
    "3. MQTT triggers Warehouse Bin B-12",
    "4. MAVSDK uploads mission to Pixhawk"
  ]
}`,
    actions: [
      'Lock your MVP limits first: Max payload 1.5–2 kg, max delivery radius 3–5 km, single-warehouse pilot.',
      'Split your CSE project into 3 tracks: Web/Backend, Warehouse IoT/Robotics, and Drone Autopilot (PX4/ROS2).',
      'Set up Ubuntu 22.04 + ROS 2 + PX4 SITL Gazebo simulator before touching real motors.'
    ],
    children: ['ecom', 'warehouse', 'drone', 'cloud']
  },

  // ---------------- PILLAR 1: E-COMMERCE ----------------
  ecom: {
    id: 'ecom',
    parentId: 'root',
    level: 1,
    phase: 'MVP • Week 1–3',
    estCost: '₹0 – ₹1,500 (Cloud Free Tier)',
    title: 'E-Commerce & Order Brain',
    subtitle: 'Pillar 1 • Software & Dispatch',
    category: 'ecom',
    icon: 'ShoppingCart',
    problem:
      'Normal e-commerce websites accept any weight, any address, and rely on humans to manually assign delivery riders.',
    solution:
      'A smart storefront + automated dispatch engine that validates drone-deliverability at checkout and assigns the nearest charged drone automatically.',
    understanding:
      'Before a drone spins a single propeller, your backend must decide: Can a drone lift this cart? Is the drop pin safe & legal? Which drone has enough battery? This pillar turns a regular shopping app into a robotic mission trigger.',
    dataFlow: 'React Cart → FastAPI Validation → PostGIS Geofence → Redis Job Queue → MQTT Dispatch',
    mistakeToAvoid:
      'Never let users type only a text street address. Drones need exact GPS coordinates (Lat/Lng) + a pin dropped on an open terrace or yard.',
    techStack: ['Next.js / React', 'FastAPI (Python)', 'PostgreSQL + PostGIS', 'Redis Queue'],
    codeTitle: 'FastAPI Order Webhook Trigger',
    codeSnippet: `@app.post("/api/orders/confirm")
async def confirm_order(order: OrderSchema):
    if order.total_weight_g > 2000:
        raise HTTPException(400, "Exceeds 2kg drone limit")
    drone = await assign_best_drone(order.drop_lat, order.drop_lng)
    await mqtt_client.publish(f"warehouse/pick/{order.id}", order.json())
    return {"status": "DISPATCHED", "drone_id": drone.id}`,
    actions: [
      'Build a product catalog storing exact weight (grams) and box dimensions (L×W×H) on every SKU.',
      'Add an interactive Leaflet/Mapbox pin-dropper at checkout for open terrace/yard selection.',
      'Create a payment-success webhook that immediately pushes a picking job to Redis/MQTT.'
    ],
    children: ['ecom_filter', 'ecom_dispatch']
  },
  ecom_filter: {
    id: 'ecom_filter',
    parentId: 'ecom',
    level: 2,
    phase: 'MVP • Week 2',
    estCost: '₹0 (Open-Source PostGIS)',
    title: 'Weight & Geo-Zone Filter',
    subtitle: 'Checkout Validation',
    category: 'ecom',
    icon: 'MapPin',
    problem:
      'If a customer orders a 5 kg item or lives inside a Red No-Fly Zone (near an airport), the drone mission will fail or violate aviation law.',
    solution:
      'Real-time cart weight calculator + PostGIS geofence check at checkout. Blocks or routes heavy/restricted orders to standard ground delivery.',
    understanding:
      'Your checkout API runs two sub-50ms spatial & math checks: totalCartWeight <= droneMaxPayload (2000g) AND ST_Contains(green_zone_polygon, customer_point) is TRUE within 5 km of your hub.',
    dataFlow: 'Cart Items + Pin (Lat, Lng) → PostGIS ST_DWithin & ST_Contains → Eligible / Fallback',
    mistakeToAvoid:
      'Forgetting the weight of the cardboard box itself! Always reserve 200–250g in your calculation for packaging.',
    techStack: ['PostGIS / GeoJSON', 'Turf.js', 'REST API Validation'],
    codeTitle: 'PostGIS 5km Green-Zone Check (SQL)',
    codeSnippet: `SELECT hub_id, ST_Distance(hub_geom, ST_Point(:lng, :lat)::geography) AS dist_m
FROM warehouse_hubs
WHERE ST_DWithin(hub_geom, ST_Point(:lng, :lat)::geography, 5000)
  AND NOT EXISTS (
    SELECT 1 FROM no_fly_zones
    WHERE ST_Contains(zone_geom, ST_Point(:lng, :lat))
  );`,
    actions: [
      'Store warehouse hub coordinates and a 5 km service polygon in PostGIS.',
      'Show a live "Drone Delivery Eligible (18 min)" badge in the React cart UI.',
      'Cross-check customer pin against DGCA Red/Yellow airspace polygons.'
    ],
    children: []
  },
  ecom_dispatch: {
    id: 'ecom_dispatch',
    parentId: 'ecom',
    level: 2,
    phase: 'MVP • Week 3',
    estCost: '₹0 (Redis + Python)',
    title: 'Auto-Dispatch & Queue Engine',
    subtitle: 'Mission Scheduler',
    category: 'ecom',
    icon: 'Cpu',
    problem:
      'Multiple orders arriving simultaneously can overload drones or assign a drone that only has 20% battery remaining.',
    solution:
      'A priority job queue (Redis/BullMQ) that matches each paid order to an IDLE drone with >= 80% battery and generates a flight mission.',
    understanding:
      "Think of this like Uber's driver matching, but for drones. It maintains a strict State Machine for every drone (IDLE → ASSIGNED → LOADING → IN_FLIGHT → DELIVERED → RTH → CHARGING) so two orders never collide.",
    dataFlow: 'Paid Order → Redis Priority Queue → Drone Matcher → State Lock → Warehouse Trigger',
    mistakeToAvoid:
      'Allowing race conditions where two concurrent orders grab the same IDLE drone. Always use an atomic Redis lock (`SETNX`) or DB transaction.',
    techStack: ['Redis / Celery', 'Finite State Machine', 'PostgreSQL Row Locks'],
    codeTitle: 'Drone Matching & Atomic Lock (Python)',
    codeSnippet: `def assign_drone(order_id, required_battery=80):
    drone = db.query(Drone).filter(
        Drone.status == "IDLE",
        Drone.battery_pct >= required_battery
    ).order_by(Drone.battery_pct.desc()).with_for_update().first()
    if drone:
        drone.status = "ASSIGNED"
        drone.current_order_id = order_id
        db.commit()
    return drone`,
    actions: [
      'Design a strict Drone State Machine (IDLE -> ASSIGNED -> LOADING -> TAKEOFF -> DELIVERED -> RTH).',
      'Write a scheduler worker that picks the highest-battery idle drone and locks it atomically.',
      'Emit a `START_PICKING` event to the Warehouse Automation system.'
    ],
    children: ['ecom_api']
  },
  ecom_api: {
    id: 'ecom_api',
    parentId: 'ecom_dispatch',
    level: 3,
    phase: 'MVP • Week 3',
    estCost: '₹0 (Docker + Mosquitto)',
    title: 'Order-to-Drone API Gateway',
    subtitle: 'Protocol Translator',
    category: 'ecom',
    icon: 'Layers',
    problem:
      'Web browsers speak HTTP/WebSocket, warehouse ESP32 bots speak MQTT, and Pixhawk drones speak MAVLink.',
    solution:
      'A central FastAPI gateway that bridges HTTP checkout events into MQTT commands for warehouse bots and MAVLink missions for drones.',
    understanding:
      'This microservice is the universal translator of your startup. React talks REST/WebSocket to FastAPI; FastAPI publishes lightweight JSON messages over an MQTT broker (Mosquitto/EMQX) to physical hardware.',
    dataFlow: 'React (HTTPS/WS) ↔ FastAPI Gateway ↔ EMQX MQTT Broker ↔ ESP32 / RPi',
    mistakeToAvoid:
      'Exposing an unauthenticated MQTT broker to the internet. Always enable username/password + TLS on port 8883.',
    techStack: ['FastAPI', 'EMQX / Mosquitto MQTT', 'WebSockets', 'Docker Compose'],
    codeTitle: 'MQTT Topic Schema (Pub/Sub)',
    codeSnippet: `# Warehouse Commands
warehouse/pick/{order_id}      -> {"sku": "MED_01", "bin": "B12", "qty": 1}
warehouse/status/{order_id}    -> {"state": "PACKED_VERIFIED", "grams": 1240}

# Drone Commands & Telemetry
drone/{drone_id}/mission       -> {"cmd": "START", "lat": 22.30, "lng": 70.80}
drone/{drone_id}/telemetry     -> {"lat": 22.301, "alt": 35.2, "bat": 88}`,
    actions: [
      'Run Mosquitto MQTT broker locally using Docker Compose.',
      'Standardize JSON topic schemas for `warehouse/+` and `drone/+`.',
      'Forward live MQTT telemetry to connected React browsers over WebSockets.'
    ],
    children: []
  },

  // ---------------- PILLAR 2: WAREHOUSE AUTOMATION ----------------
  warehouse: {
    id: 'warehouse',
    parentId: 'root',
    level: 1,
    phase: 'MVP • Week 4–7',
    estCost: '₹8,000 – ₹18,000 (Prototype)',
    title: 'Warehouse Auto-Collection',
    subtitle: 'Pillar 2 • Smart Fulfillment',
    category: 'warehouse',
    icon: 'Warehouse',
    problem:
      'Even if a drone flies at 50 km/h, manual item searching, packing, and strapping boxes onto drones wastes 20–30 minutes per order.',
    solution:
      'Automated inventory tracking, robotic/AGV picking, camera verification, and a motorized drone loading pad.',
    understanding:
      'To truly "automatically collect products", your warehouse needs 3 synchronized steps: (1) Know exact bin coordinates, (2) Move the item via AGV/Conveyor to the packing zone, and (3) Verify & latch it onto the drone pad.',
    dataFlow: 'MQTT Pick Job → Smart Rack LED/Sensor → AGV/Conveyor → Vision Scale → Drone Pad Latch',
    mistakeToAvoid:
      'Trying to build a complex 6-axis humanoid robotic arm for your first prototype. Use gravity-fed chutes, motorized pushers, or a simple 4-wheel AGV cart instead—10x more reliable!',
    techStack: ['ESP32 / Arduino', 'ROS 2 Navigation', 'OpenCV + YOLO', 'Stepper/Servo Motors'],
    codeTitle: 'ESP32 MQTT Bin Listener (C++)',
    codeSnippet: `void callback(char* topic, byte* payload, unsigned int length) {
  StaticJsonDocument<200> doc;
  deserializeJson(doc, payload, length);
  String targetBin = doc["bin"]; // e.g. "B12"
  if (targetBin == MY_BIN_ID) {
    digitalWrite(LED_PIN, HIGH);   // Light up bin
    releaseServoChute();           // Drop item onto conveyor/AGV
  }
}`,
    actions: [
      'Build a compact 3×3 prototype rack with LEDs, QR labels, and servo-flap dispensers.',
      'Standardize on one lightweight corrugated box size that fits your drone\'s bottom cradle.',
      'Wire all rack & conveyor ESP32 nodes to your local Wi-Fi + MQTT broker.'
    ],
    children: ['wh_inventory', 'wh_picking', 'wh_dock']
  },
  wh_inventory: {
    id: 'wh_inventory',
    parentId: 'warehouse',
    level: 2,
    phase: 'MVP • Week 4',
    estCost: '₹1,500 – ₹3,000',
    title: 'Smart Racks & QR/RFID Sync',
    subtitle: 'Inventory Brain',
    category: 'warehouse',
    icon: 'Package',
    problem:
      'Automated pickers fail if the database thinks an item is in Bin A2 when the bin is actually empty.',
    solution:
      'Every bin has a QR/RFID tag and an HX711 load-cell or IR break-beam sensor that updates stock count in real time.',
    understanding:
      'Each product SKU maps to a `(rack, row, col)` coordinate. When the dispenser drops an item, an IR sensor or weight sensor confirms the physical drop and decrements PostgreSQL stock automatically.',
    dataFlow: 'Bin IR/Load Sensor → ESP32 → MQTT `inventory/update` → PostgreSQL Stock Sync',
    mistakeToAvoid:
      'Assuming a motor command means the item actually dropped. Always use a feedback sensor (IR beam) to confirm physical release.',
    techStack: ['HX711 Load Cell', 'ESP32 Wi-Fi', 'IR Break-Beam Sensor', 'MQTT'],
    codeTitle: 'Bin Stock Telemetry (Python/JSON)',
    codeSnippet: `# Published by ESP32 whenever IR beam triggers
{
  "bin_id": "RACK_A_B12",
  "sku": "FIRST_AID_KIT",
  "delta": -1,
  "remaining_grams": 1800,
  "verified_drop": true
}`,
    actions: [
      'Map every SKU in PostgreSQL to a physical bin coordinate `(rack, row, col)`.',
      'Install an ESP32 + IR break-beam sensor on prototype bins to detect item drops.',
      'Trigger low-stock alerts in your React Admin dashboard when bin count <= 2.'
    ],
    children: []
  },
  wh_picking: {
    id: 'wh_picking',
    parentId: 'warehouse',
    level: 2,
    phase: 'MVP • Week 5–6',
    estCost: '₹4,000 – ₹9,000',
    title: 'Automated Picking & Sorting',
    subtitle: 'AGV Rover / Conveyor',
    category: 'warehouse',
    icon: 'Wrench',
    problem:
      'Collecting products from multiple racks manually is slow, expensive, and prone to human mix-ups.',
    solution:
      'Use a Line-Following / AprilTag AGV Rover (or Conveyor + Servo Diverter) that travels to the target bin, collects the item, and delivers it to the Drone Pad.',
    understanding:
      'For a CSE student startup MVP, a 4-wheel differential-drive AGV rover following floor tape/AprilTags OR a DC-motor conveyor belt under gravity-chute bins is super clean, cheap, and visually impressive.',
    dataFlow: 'MQTT `pick_job` → AGV Path Planner → Bin Chute Drop → Transport to Packing Zone',
    mistakeToAvoid:
      'Overcomplicating indoor SLAM on Day 1. Floor AprilTags or high-contrast line-following gives 99% reliability in a structured warehouse.',
    techStack: ['Raspberry Pi / ESP32', 'Cytron Motor Driver', 'Conveyor / AGV', 'ROS 2 Nav2'],
    codeTitle: 'AGV Mission State Loop (Pseudocode)',
    codeSnippet: `while job := mqtt.wait_for("warehouse/pick"):
    agv.navigate_to_marker(job.bin_marker_id)
    mqtt.publish(f"bin/{job.bin_id}/dispense", {"order": job.order_id})
    agv.wait_for_load_sensor_confirm()
    agv.navigate_to_marker(PACKING_STATION_ID)`,
    actions: [
      'Pick your MVP mechanism: Line-follower AGV cart or modular conveyor belt.',
      'Program the bot to subscribe to `warehouse/pick` over MQTT and move to the target bin.',
      'Add a tray/tipper mechanism to slide the collected item into the drone box.'
    ],
    children: ['wh_vision']
  },
  wh_vision: {
    id: 'wh_vision',
    parentId: 'wh_picking',
    level: 3,
    phase: 'MVP • Week 6',
    estCost: '₹1,200 (USB Cam + Load Cell)',
    title: 'Vision & Weight Verification',
    subtitle: 'Quality Check AI',
    category: 'warehouse',
    icon: 'Eye',
    problem:
      'What if the wrong product fell into the box, or the box weighs more than the drone can safely lift?',
    solution:
      'An overhead camera running OpenCV/YOLO + QR scan + digital load cell verifies item identity and exact grams before drone loading.',
    understanding:
      'Before the drone is allowed to arm, the packed box stops under a webcam. Python OpenCV scans the QR/item class with YOLOv8-nano, while an HX711 scale confirms `measuredWeight <= 2000g`.',
    dataFlow: 'Overhead Cam + HX711 Scale → OpenCV/YOLO Check → `READY_FOR_DRONE` / Reject',
    mistakeToAvoid:
      'Poor warehouse lighting causing YOLO/QR misses. Always mount a cheap 5V LED ring light above the inspection station.',
    techStack: ['OpenCV', 'YOLOv8-nano', 'PyZbar (QR)', 'HX711 Digital Scale'],
    codeTitle: 'OpenCV + Weight Verification (Python)',
    codeSnippet: `def verify_package(frame, measured_grams, expected_sku):
    decoded = pyzbar.decode(frame)
    scanned_sku = decoded[0].data.decode() if decoded else None
    if scanned_sku == expected_sku and 50 <= measured_grams <= 2000:
        return True, "VERIFIED"
    return False, f"MISMATCH: sku={scanned_sku}, g={measured_grams}"`,
    actions: [
      'Mount a USB webcam + LED ring light above your packing station.',
      'Run a Python script combining `pyzbar` / YOLOv8-nano with serial weight readings.',
      'Block takeoff (`READY_FOR_DRONE = false`) if weight or SKU fails.'
    ],
    children: []
  },
  wh_dock: {
    id: 'wh_dock',
    parentId: 'warehouse',
    level: 2,
    phase: 'Phase 2 • Week 7',
    estCost: '₹2,500 – ₹5,000',
    title: 'Auto-Loading & Drone Dock',
    subtitle: 'Takeoff Pad & Latch',
    category: 'warehouse',
    icon: 'BatteryCharging',
    problem:
      'Even after packing, a human still has to physically clip the box under the drone and plug in chargers.',
    solution:
      'A precision landing/takeoff pad with V-shaped alignment rails, a motorized servo payload latch, and spring-loaded pogo-pin charging contacts.',
    understanding:
      "The conveyor slides the closed box into a recessed slot on the takeoff pad. When the drone centers itself over the pad, a bottom servo-pin locks through the box's top loop/handle.",
    dataFlow: 'Verified Box → Pad Slot → Drone Centers → Servo Latch Lock → Takeoff Clearance',
    mistakeToAvoid:
      'Hanging the box on a long loose string—it swings like a pendulum and crashes the drone! Keep the box rigidly snug against the belly.',
    techStack: ['MG996R High-Torque Servo', '3D-Printed V-Rails', 'Pogo-Pin Contacts'],
    codeTitle: 'Servo Latch Control via MAVLink',
    codeSnippet: `# Lock payload (PWM 1900us) or Release (PWM 1100us) on AUX1 (Channel 9)
await drone.action.set_actuator(index=1, value=1.0)  # LOCK
# ... fly to customer ...
await drone.action.set_actuator(index=1, value=-1.0) # RELEASE`,
    actions: [
      '3D-print a rigid belly cradle with a single sliding servo-pin lock.',
      'Build a flat launchpad with a large AprilTag and a cutout slot for the box.',
      'Stress-test the latch with 2 kg shaking tests before any flight.'
    ],
    children: []
  },

  // ---------------- PILLAR 3: AUTONOMOUS DRONE ----------------
  drone: {
    id: 'drone',
    parentId: 'root',
    level: 1,
    phase: 'MVP • Week 4–10',
    estCost: '₹28,000 – ₹55,000 (Hardware)',
    title: 'Autonomous Drone System',
    subtitle: 'Pillar 3 • Flight & AI',
    category: 'drone',
    icon: 'Plane',
    problem:
      'Standard hobby drones require a human pilot with an RC transmitter and cannot navigate cities, avoid obstacles, or land accurately on their own.',
    solution:
      'A dual-brain architecture: Pixhawk Flight Controller (400Hz stability & GPS) + Raspberry Pi/Jetson Companion Computer (AI, obstacles, 4G & precision landing).',
    understanding:
      'Golden Rule: Never run AI or internet code on the flight controller! Split the brain: Pixhawk keeps the drone stable in the air, while your Raspberry Pi/Jetson runs Linux + ROS 2 + MAVSDK and tells Pixhawk where to fly.',
    dataFlow: 'Cloud Mission (4G) → RPi Companion (ROS 2) → UART MAVLink → Pixhawk → 4x ESCs/Motors',
    mistakeToAvoid:
      'Flying real hardware before testing your code in PX4/ArduPilot Gazebo SITL simulation. 90% of software bugs can be caught safely on your laptop.',
    techStack: ['Pixhawk 6C / Cube', 'PX4 or ArduPilot', 'Raspberry Pi 5 / Jetson', 'ROS 2 + MAVSDK'],
    codeTitle: 'MAVSDK Autonomous Delivery Script (Python)',
    codeSnippet: `from mavsdk import System
drone = System()
await drone.connect(system_address="serial:///dev/ttyAMA0:921600")
await drone.action.arm()
await drone.action.takeoff()
await drone.action.goto_location(22.3039, 70.8022, 35.0, 0)
# Trigger precision landing & drop, then:
await drone.action.return_to_launch()`,
    actions: [
      'Install Ubuntu + PX4 SITL + Gazebo on your laptop to simulate autonomous missions first.',
      'Write a MAVSDK-Python script that arms, climbs to 30m, flies to GPS, lands, and RTHs.',
      'Assemble a 500–550mm quadcopter testbed once simulation passes 100%.'
    ],
    children: ['drone_airframe', 'drone_fc', 'drone_companion', 'drone_drop']
  },
  drone_airframe: {
    id: 'drone_airframe',
    parentId: 'drone',
    level: 2,
    phase: 'Hardware • Week 5',
    estCost: '₹14,000 – ₹24,000',
    title: 'Airframe, Motors & Power',
    subtitle: 'Hardware Foundation',
    category: 'drone',
    icon: 'Wrench',
    problem:
      'Underpowered motors or mismatched propellers cause ESC overheating, 5-minute flight times, or failure to lift the parcel.',
    solution:
      'Carbon-fiber 550mm+ frame, low-KV brushless motors (700–920KV), 10–15" props, and a 4S/6S LiPo battery sized for a >= 2:1 thrust-to-weight ratio.',
    understanding:
      'If your drone + battery + 1.5 kg parcel weighs 3.0 kg total, your 4 motors combined must produce at least 6.0 kg of maximum thrust so the drone hovers comfortably at ~50% throttle.',
    dataFlow: '6S LiPo Battery → Power Module (V/A Sensor) → 40A 4-in-1 ESC → BLDC Motors',
    mistakeToAvoid:
      'Mounting propellers backwards or forgetting thread-locker (Loctite Blue) on motor screws—vibrations can loosen bolts mid-air.',
    techStack: ['550mm Carbon Frame', '920KV/700KV BLDC', '40A ESCs', '4S/6S 5200mAh LiPo'],
    codeTitle: 'Thrust-to-Weight Sizing Formula',
    codeSnippet: `All-Up Weight (AUW) = Frame(900g) + Battery(650g) + Payload(1500g) = 3050g
Required Total Thrust >= 2.0 * AUW = 6100g
Per-Motor Thrust (Quad) >= 6100g / 4 = 1525g at 100% throttle
Hover Throttle ~ 45-55% -> Safe Flight Time ~ 15-22 mins`,
    actions: [
      'Verify motor + prop + battery combination on eCalc before ordering parts.',
      'Use an XT60/XT90 power module that feeds real-time voltage & current to Pixhawk.',
      'Mount Pixhawk on anti-vibration foam or rubber damper balls.'
    ],
    children: []
  },
  drone_fc: {
    id: 'drone_fc',
    parentId: 'drone',
    level: 2,
    phase: 'Hardware • Week 6',
    estCost: '₹7,000 – ₹15,000',
    title: 'Flight Controller (Pixhawk)',
    subtitle: 'Low-Level Autopilot',
    category: 'drone',
    icon: 'Cpu',
    problem:
      'Without high-speed sensor fusion (gyro + accelerometer + barometer + GPS), a multirotor flips over in milliseconds.',
    solution:
      'Pixhawk running ArduPilot (ArduCopter) or PX4 firmware, paired with a u-blox M10 GPS + Compass module.',
    understanding:
      'Pixhawk runs a real-time OS (NuttX) at 400+ Hz. In `GUIDED` (ArduPilot) or `OFFBOARD` (PX4) mode, it accepts velocity and GPS waypoint commands from your Companion Computer while handling wind stabilization automatically.',
    dataFlow: 'IMU + Baro + M10 GPS → EKF3 Sensor Fusion → PID Attitude Loop → PWM/DShot to ESCs',
    mistakeToAvoid:
      'Mounting the GPS/Compass puck close to high-current battery wires—magnetic fields will cause "Toilet Bowling" (circling crashes).',
    techStack: ['Pixhawk 6C / Cube', 'ArduPilot / PX4', 'u-blox M10 GPS', 'QGroundControl'],
    codeTitle: 'Key ArduPilot Parameters for Companion',
    codeSnippet: `SERIAL2_PROTOCOL = 2      # MAVLink2 on TELEM2
SERIAL2_BAUD     = 921    # 921600 baud for RPi
PLND_ENABLED     = 1      # Enable Precision Landing
PLND_TYPE        = 1      # MAVLink LANDING_TARGET
FENCE_ENABLE     = 1      # Hard Geofence Safety`,
    actions: [
      'Flash ArduCopter or PX4 firmware using QGroundControl.',
      'Calibrate Accelerometer, Compass, Radio, and ESCs carefully.',
      'Mount GPS mast at least 10 cm above power distribution wires.'
    ],
    children: []
  },
  drone_companion: {
    id: 'drone_companion',
    parentId: 'drone',
    level: 2,
    phase: 'MVP • Week 7–8',
    estCost: '₹5,500 – ₹9,000 (RPi 5)',
    title: 'Companion Computer (RPi / Jetson)',
    subtitle: 'High-Level AI Brain',
    category: 'drone',
    icon: 'Cpu',
    problem:
      'Pixhawk has limited RAM/CPU—it cannot run OpenCV, YOLO, 4G cloud APIs, or LiDAR obstacle avoidance.',
    solution:
      'An onboard Raspberry Pi 5 or Jetson Orin Nano wired to Pixhawk TELEM2 via UART, running Ubuntu + ROS 2 + MAVSDK.',
    understanding:
      'This is your CSE software playground in the sky. It connects to your cloud over 4G, receives new delivery orders, commands Pixhawk to fly, runs obstacle avoidance, and guides precision landing.',
    dataFlow: 'Cloud 4G ↔ RPi 5 (Ubuntu + ROS 2 + MAVSDK) ↔ UART 921600bps ↔ Pixhawk',
    mistakeToAvoid:
      "Powering Raspberry Pi directly from Pixhawk's TELEM port—it will brownout and reboot mid-flight! Always use a dedicated 5V 5A UBEC.",
    techStack: ['Raspberry Pi 5 / Jetson', 'Ubuntu 22.04', 'ROS 2 Humble', 'MAVSDK-Python'],
    codeTitle: 'UART Wiring & MAVSDK Heartbeat',
    codeSnippet: `# Wiring: Pixhawk TELEM2 -> RPi GPIO
# TX -> GPIO15 (RX) | RX -> GPIO14 (TX) | GND -> GND
# Power RPi via dedicated 5V 5A BEC!

async for state in drone.telemetry.in_air():
    mqtt_client.publish("drone/D04/status", {"in_air": state})`,
    actions: [
      'Wire RPi to Pixhawk TELEM2 (TX-RX crossed) + dedicated 5V 5A BEC.',
      'Disable Linux serial console on `/dev/ttyAMA0` so MAVLink owns the port.',
      'Run a systemd service that auto-starts your MAVSDK mission agent on boot.'
    ],
    children: ['drone_obstacle', 'drone_landing']
  },
  drone_obstacle: {
    id: 'drone_obstacle',
    parentId: 'drone_companion',
    level: 3,
    phase: 'Phase 2 • Week 9',
    estCost: '₹3,500 – ₹12,000',
    title: 'Obstacle Avoidance (LiDAR / Depth)',
    subtitle: 'Collision Prevention',
    category: 'drone',
    icon: 'ShieldAlert',
    problem:
      'Trees, water tanks, or overhead cables along the route can destroy an autonomous drone.',
    solution:
      'Cruise high above buildings (35–45m AGL) + mount a downward TFmini-S LiDAR for exact ground height and a forward Depth Camera (OAK-D / RealSense) for descent safety.',
    understanding:
      'At 40m altitude, sky is mostly clear. The highest crash risk is during takeoff and landing—where a forward depth sensor + downward LiDAR detects walls/trees and pauses or shifts the descent path.',
    dataFlow: 'Depth Cam / LiDAR → ROS 2 Obstacle Map → MAVLink OBSTACLE_DISTANCE → Pixhawk Stop/Reroute',
    mistakeToAvoid:
      'Relying only on cheap ultrasonic HC-SR04 sensors—propeller wind noise and grass give false readings! Use optical/laser LiDAR (TFmini-S).',
    techStack: ['TFmini-S LiDAR', 'OAK-D Lite / RealSense', 'PX4 Collision Prevention', 'ROS 2'],
    codeTitle: 'PX4/ArduPilot Rangefinder Config',
    codeSnippet: `# Downward TFmini-S LiDAR for accurate AGL altitude
RNGFND1_TYPE   = 20    # Benewake TFmini-S
RNGFND1_MIN_CM = 20
RNGFND1_MAX_CM = 1200  # 12 meters range
CP_DIST        = 2.5   # Stop 2.5m before obstacle`,
    actions: [
      'Mount a downward TFmini-S LiDAR for exact landing altitude.',
      'Add a forward stereo depth camera (OAK-D) for low-altitude obstacle detection.',
      'Test obstacle stop behavior in Gazebo with virtual walls first.'
    ],
    children: []
  },
  drone_landing: {
    id: 'drone_landing',
    parentId: 'drone_companion',
    level: 3,
    phase: 'MVP • Week 8–9',
    estCost: '₹1,200 (Pi Camera)',
    title: 'Precision Landing (AprilTag)',
    subtitle: '<10cm Target Accuracy',
    category: 'drone',
    icon: 'Navigation',
    problem:
      'Standard GPS has 2–3 meters of drift—meaning the drone could land on a parked bike, railing, or flower pot instead of the drop mat.',
    solution:
      'A downward camera on the RPi detects an AprilTag/ArUco marker on the customer mat or warehouse dock and guides Pixhawk to <10 cm accuracy.',
    understanding:
      'Once GPS brings the drone within 2m of the target at 12m height, OpenCV locks onto the printed AprilTag (e.g. `tag36h11` ID 42). It computes `(angle_x, angle_y)` offsets and streams `LANDING_TARGET` MAVLink packets at 20 Hz.',
    dataFlow: 'Downward Cam → OpenCV AprilTag Pose → MAVLink `LANDING_TARGET` → Pixhawk Centering',
    mistakeToAvoid:
      "Using a tiny 10cm marker—from 15m up, the camera won't see it! Print a 45×45 cm nested AprilTag (big outer tag + tiny inner tag for close-up).",
    techStack: ['Downward Pi Cam v3', 'OpenCV + pupil-apriltags', 'MAVLink LANDING_TARGET'],
    codeTitle: 'AprilTag Offset Calculation (Python)',
    codeSnippet: `tags = detector.detect(gray_frame, estimate_tag_pose=True,
                       camera_params=[fx, fy, cx, cy], tag_size=0.45)
if tags:
    tx, ty, tz = tags[0].pose_t.flatten()
    angle_x = math.atan2(tx, tz)
    angle_y = math.atan2(ty, tz)
    send_landing_target_mavlink(angle_x, angle_y, tz)`,
    actions: [
      'Print a 45×45 cm nested AprilTag mat for your test ground.',
      'Run `pupil-apriltags` at 20 FPS on your RPi/Jetson to compute `(angle_x, angle_y)`.',
      'Enable `PLND_ENABLED=1` in ArduPilot and verify centering in SITL.'
    ],
    children: []
  },
  drone_drop: {
    id: 'drone_drop',
    parentId: 'drone',
    level: 2,
    phase: 'MVP • Week 9',
    estCost: '₹600 – ₹2,500',
    title: 'Payload Drop Mechanism',
    subtitle: 'Safe Parcel Release',
    category: 'drone',
    icon: 'Package',
    problem:
      'Landing fully on the ground risks curious bystanders or pets touching spinning propellers.',
    solution:
      'Either a fast land -> servo-unlatch -> instant climb sequence, OR a motorized tether winch that lowers the box from a safe 3m hover.',
    understanding:
      'For your college MVP, a bottom servo-pin unlatch after landing on the AprilTag mat is lightest and simplest. Require the customer to tap "Zone Clear — Release Parcel" in the React app before the servo opens!',
    dataFlow: 'AprilTag Lock → Customer App "Confirm Clear" → `DO_SET_SERVO` → Unlatch → Auto-Takeoff',
    mistakeToAvoid:
      'Releasing the parcel from 5 meters up without a winch—fragile items will break! Either touch down softly or use a slow winch.',
    techStack: ['MG90S / MG996R Servo', 'Pixhawk AUX1 PWM', 'Customer App OTP'],
    codeTitle: 'Customer-Confirmed Safe Drop Flow',
    codeSnippet: `if drone.at_drop_zone() and customer_app.confirmed_clear(order_id):
    await drone.action.land()
    await drone.action.set_actuator(index=1, value=-1.0) # Open latch
    await asyncio.sleep(2.0)
    await drone.action.return_to_launch()`,
    actions: [
      'Wire the release servo to Pixhawk AUX1 (powered by external 5V BEC, NOT Pixhawk rail).',
      'Add a "Confirm Safe Zone" button in the React customer tracking screen.',
      'Add a micro-switch sensor to confirm the box actually detached before RTH.'
    ],
    children: []
  },

  // ---------------- PILLAR 4: CLOUD, TELEMETRY & COMPLIANCE ----------------
  cloud: {
    id: 'cloud',
    parentId: 'root',
    level: 1,
    phase: 'MVP + Scale • Week 8–12',
    estCost: '₹1,500 – ₹4,000',
    title: 'Cloud Fleet, Safety & Law',
    subtitle: 'Pillar 4 • Operations & Legal',
    category: 'cloud',
    icon: 'Radio',
    problem:
      'Normal RC transmitters lose range after 1 km, blind flights risk mid-air crashes, and flying without legal approval is punishable.',
    solution:
      '4G/LTE cellular telemetry, a live React fleet dashboard, multi-layer hardware failsafes, and DGCA Digital Sky compliance (India).',
    understanding:
      'A real startup cannot operate with a handheld joystick. The drone connects to the cloud over 4G/LTE, streams live GPS & battery to your admin & customer screens, and obeys strict automatic safety rules.',
    dataFlow: '4G LTE Modem ↔ Cloud MQTT/VPN ↔ React Fleet Dashboard + Failsafe Monitor',
    mistakeToAvoid:
      'Never fly outdoors without a human safety pilot holding a bound RC transmitter ready to flip to `LOITER` / `STABILIZE` override.',
    techStack: ['4G/LTE USB Modem', 'MQTT over TLS', 'React + Leaflet Map', 'DGCA Digital Sky'],
    codeTitle: 'WebSocket Live Telemetry Stream',
    codeSnippet: `// React Frontend subscribing to live drone position
try {
  const res = await fetch("https://api.dronedrop.in/track/ORD_9042");
  const { lat, lng, alt_m, battery_pct } = await res.json();
  updateDroneMarkerOnMap([lat, lng], alt_m, battery_pct);
} catch (err) { showFallbackOfflineState(err); }`,
    actions: [
      'Build a live React Fleet & Customer Tracking Map using Leaflet + WebSockets.',
      'Configure battery, GPS, and link-loss failsafes inside Pixhawk.',
      'Verify your test location on DGCA Digital Sky airspace map before outdoor flights.'
    ],
    children: ['cloud_telemetry', 'cloud_failsafe', 'cloud_legal']
  },
  cloud_telemetry: {
    id: 'cloud_telemetry',
    parentId: 'cloud',
    level: 2,
    phase: 'MVP • Week 8',
    estCost: '₹1,500 – ₹2,500 (4G Dongle)',
    title: '4G/LTE Telemetry & Live Map',
    subtitle: 'Long-Range Cloud Link',
    category: 'cloud',
    icon: 'Radio',
    problem:
      'Wi-Fi and 2.4GHz telemetry radios drop behind concrete buildings after a few hundred meters.',
    solution:
      'Plug a 4G/LTE SIM dongle (or SIM7600 HAT) into the Raspberry Pi to stream MAVLink telemetry over MQTT/WebSocket to your React dashboard.',
    understanding:
      'Just like Zomato/Swiggy shows a rider moving on a map, your RPi publishes `{lat, lng, alt, speed, battery}` every 500ms over 4G to your cloud MQTT broker, which updates the customer\'s browser live.',
    dataFlow: 'RPi MAVSDK → 4G LTE Dongle → Cloud MQTT → FastAPI WebSocket → React Leaflet Map',
    mistakeToAvoid:
      'Using a single SIM carrier in a dead zone. Test 4G signal strength along your planned test route first, and keep a 915/433MHz telemetry radio as backup.',
    techStack: ['4G LTE USB Dongle', 'Tailscale / WireGuard', 'MQTT TLS', 'Leaflet Map'],
    codeTitle: '2Hz Telemetry Publisher (Python)',
    codeSnippet: `async for pos in drone.telemetry.position():
    payload = {
        "lat": round(pos.latitude_deg, 6),
        "lng": round(pos.longitude_deg, 6),
        "alt": round(pos.relative_altitude_m, 1)
    }
    mqtt.publish(f"drone/{DRONE_ID}/telemetry", json.dumps(payload))
    await asyncio.sleep(0.5)`,
    actions: [
      'Plug a 4G LTE USB modem into your Raspberry Pi and configure auto-reconnect.',
      'Stream position + battery telemetry at 2 Hz to your cloud MQTT broker.',
      'Render a smooth animated drone marker + ETA countdown in React.'
    ],
    children: []
  },
  cloud_failsafe: {
    id: 'cloud_failsafe',
    parentId: 'cloud',
    level: 2,
    phase: 'Mandatory • Week 7',
    estCost: '₹0 (Firmware Config)',
    title: 'Failsafes & Battery RTH',
    subtitle: 'Zero-Crash Protection',
    category: 'cloud',
    icon: 'ShieldAlert',
    problem:
      'If 4G drops, GPS glitches, or battery drops below 25% mid-flight, the drone could fall out of the sky.',
    solution:
      'Multi-layer hardware failsafes inside Pixhawk: Low-Battery Return-To-Launch (RTL), Heartbeat-Loss RTL, and a hard Geofence cylinder.',
    understanding:
      'Never depend on your cloud server for emergency survival! Pixhawk itself must autonomously trigger Return-To-Launch (RTL) if battery voltage drops or if the Companion Computer stops sending heartbeats for >5 seconds.',
    dataFlow: 'Battery < 25% OR Heartbeat Lost > 5s → Pixhawk Hardware Interrupt → Auto RTL',
    mistakeToAvoid:
      'Setting RTL altitude too low (e.g., 10m)—the drone might fly straight into a building on its way home! Always set `RTL_ALT` >= 35–40 meters.',
    techStack: ['ArduPilot/PX4 Failsafe Params', 'Smart Voltage/Current Sensor', 'Geofence'],
    codeTitle: 'Critical Pixhawk Failsafe Parameters',
    codeSnippet: `BATT_FS_LOW_ACT  = 2     # Return To Launch (RTL) on low battery
BATT_LOW_VOLT    = 21.6  # For 6S LiPo (3.6V per cell)
FS_GCS_ENABLE    = 1     # RTL if Companion/GCS heartbeat lost
RTL_ALT          = 4000  # 40 meters safe return altitude (in cm)
FENCE_ALT_MAX    = 60    # 60 meters ceiling`,
    actions: [
      'Set `BATT_LOW_VOLT` (3.6V/cell under load) and `RTL_ALT` (40m) in Pixhawk.',
      'Test Failsafe RTL in Gazebo by killing your Python script mid-flight.',
      'Set a hard Geofence cylinder (60m max height, 5 km max radius).'
    ],
    children: []
  },
  cloud_legal: {
    id: 'cloud_legal',
    parentId: 'cloud',
    level: 2,
    phase: 'Legal • Ongoing',
    estCost: '₹100 (UIN Fee on Digital Sky)',
    title: 'DGCA & NPNT Compliance (India)',
    subtitle: 'Legal Airspace Rules',
    category: 'cloud',
    icon: 'AlertTriangle',
    problem:
      'Flying autonomous delivery drones in Indian airspace without UIN, Remote Pilot Certificate, or BVLOS approval is illegal.',
    solution:
      "Follow India's Drone Rules 2021: Test in Green Zones / college grounds, register for a UIN on Digital Sky, and apply for BVLOS sandbox for commercial trials.",
    understanding:
      'As an Indian student startup: (1) Check Digital Sky\'s Green/Yellow/Red airspace map before every flight, (2) Register your prototype (>250g) for a Unique Identification Number (UIN), and (3) Fly within Visual Line of Sight (VLOS) during R&D before applying for commercial BVLOS.',
    dataFlow: 'Digital Sky Airspace Map → Green Zone Check → UIN + Pilot Cert → Legal Flight Log',
    mistakeToAvoid:
      'Testing near airports, military bases, or crowded public roads without permission. Always start in an open college ground or private farm in a Green Zone.',
    techStack: ['DGCA Digital Sky Portal', 'Green Zone Map', 'UIN Registration', 'Flight Logs'],
    codeTitle: 'India Drone Rules 2021 Checklist',
    codeSnippet: `1. Weight Category: Nano (<=250g) | Micro (250g–2kg) | Small (2kg–25kg)
2. Airspace: Green Zone (up to 400ft / 120m AGL allowed)
3. Required for >250g: UIN on digitalsky.dgca.gov.in + Third-party Insurance
4. Commercial Delivery: Requires BVLOS (Beyond Visual Line of Sight) approval`,
    actions: [
      'Open DGCA Digital Sky map and verify your city/campus test ground is in a Green Zone.',
      'Always keep a licensed/trained safety pilot with an RC override during college tests.',
      'Save automated flight telemetry logs—they help win startup grants & DGCA approvals.'
    ],
    children: []
  }
};
