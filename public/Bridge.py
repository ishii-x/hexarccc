# save as simulator_bridge.py
import json
import time
import random
import asyncio
import websockets

# Fake mission data generator
def generate_data():
    return {
        "mission_id": "MARS-001",
        "crew": random.randint(4, 12),
        "duration_days": random.randint(100, 1000),
        "system_health": round(random.uniform(60, 100), 1),
        "fuel": round(random.uniform(30, 90), 1),
        "oxygen": round(random.uniform(70, 99), 1),
        "next_milestone": "System repair in 2 days"
    }

async def send_data(websocket, path):
    while True:
        data = generate_data()
        await websocket.send(json.dumps(data))
        print("Sent:", data)
        await asyncio.sleep(2)  # every 2 seconds

# Run WebSocket server
start_server = websockets.serve(send_data, "localhost", 5000)

asyncio.get_event_loop().run_until_complete(start_server)
asyncio.get_event_loop().run_forever()
