from fastapi import FastAPI
import random

app = FastAPI(title="Lumina Smart Lighting API")

# Simulated street lights in a city grid
LIGHTS = [{"id": i, "status": "OFF", "intensity": 0, "energy_save": 0} for i in range(1, 21)]

@app.get("/lights")
async def get_lights():
    for light in LIGHTS:
        # Simulate AI logic: if it's "night" and no motion, dim the lights
        if random.random() > 0.3:
            light["status"] = "ON"
            light["intensity"] = random.choice([30, 50, 100])
            light["energy_save"] = 100 - light["intensity"]
        else:
            light["status"] = "OFF"
            light["intensity"] = 0
            light["energy_save"] = 100
            
    return {"city_grid": LIGHTS, "total_saving": sum(l["energy_save"] for l in LIGHTS) / len(LIGHTS)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8010)
