import pandas as pd
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pickle
import uvicorn

app = FastAPI()

# Request schema
class ScoringItem(BaseModel):
    Crop: str
    Season: str
    Area: float
    Annual_Rainfall: float
    Fertilizer: float
    Pesticide: float

# Load model
with open('pipe_yieldprediction.pkl', 'rb') as f:
    model = pickle.load(f)

# Prediction endpoint
@app.post('/predict')
async def scoring_endpoint(item: ScoringItem):
    try:
        print("Incoming:", item)

        df = pd.DataFrame({
            'Crop': [item.Crop],
            'Season': [item.Season],
            'Area': [item.Area],
            'Annual_Rainfall': [item.Annual_Rainfall],
            'Fertilizer': [item.Fertilizer],
            'Pesticide': [item.Pesticide]
        })

        print(df)

        result = model.predict(df)

        return {"yield": result.tolist()[0]}

    except Exception as e:
        print("ERROR:", e)
        raise HTTPException(status_code=500, detail=str(e))

# Run server
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=5004)
