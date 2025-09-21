from fastapi import FastAPI, WebSocket
import uvicorn
import asyncio
import pybbiogears

app = FastAPI()

# Start BioGears engine
bg = pybbiogears.BioGearsEngine("crew_log.txt")
bg.InitializeEngine("StandardMale.xml")

@app.websocket("/ws/vitals")
async def vitals_socket(websocket: WebSocket):
    await websocket.accept()
    while True:
        # Advance simulation by 1 minute
        bg.AdvanceModelTime(60, "s")
        stats = bg.GetPatientAssessment()

        data = {
            "heart_rate": stats.HeartRate,
            "oxygen_saturation": stats.OxygenSaturation,
            "temperature": stats.CoreTemperature,
            "blood_pressure": f"{stats.SystolicPressure}/{stats.DiastolicPressure}",
            "stress": 7  # placeholder (can add stress model later)
        }

        await websocket.send_json(data)
        await asyncio.sleep(1)  # send every second
