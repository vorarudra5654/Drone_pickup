// ============================================================================
// SIMULATION STEPS: Order-to-Delivery Flow
// ============================================================================

export const SIM_STEPS = [
  { nodeId: 'root',           label: 'Customer places order on Drone E-Commerce App' },
  { nodeId: 'ecom',           label: 'E-Commerce Brain validates order & triggers workflow' },
  { nodeId: 'ecom_filter',    label: 'PostGIS verifies <2kg payload & 5km Green Zone' },
  { nodeId: 'ecom_dispatch',  label: 'Redis locks idle Drone #D-04 (94% battery)' },
  { nodeId: 'ecom_api',       label: 'FastAPI translates order into MQTT pick command' },
  { nodeId: 'warehouse',      label: 'Warehouse Auto-Collection starts fulfillment' },
  { nodeId: 'wh_inventory',   label: 'Smart Rack locates SKU in Bin B-12 via IR/RFID' },
  { nodeId: 'wh_picking',     label: 'AGV Rover collects item & moves to packing' },
  { nodeId: 'wh_vision',      label: 'YOLOv8 + HX711 Scale verifies item & 1.25 kg' },
  { nodeId: 'wh_dock',        label: 'Drone Dock locks parcel onto servo cradle' },
  { nodeId: 'drone',          label: 'Autonomous Drone System arms & takes off!' },
  { nodeId: 'drone_companion',label: 'RPi 5 executes ROS 2 mission via MAVLink' },
  { nodeId: 'cloud_telemetry',label: '4G/LTE streams live GPS map to customer' },
  { nodeId: 'drone_obstacle', label: 'TFmini LiDAR + Depth Cam clears obstacles' },
  { nodeId: 'drone_landing',  label: 'AprilTag vision locks <10cm landing spot' },
  { nodeId: 'drone_drop',     label: 'Customer taps Confirm Clear -> Parcel released!' },
  { nodeId: 'cloud_failsafe', label: 'Drone ascends to 40m & executes Auto-RTL' }
];
