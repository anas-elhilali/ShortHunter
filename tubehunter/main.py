from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from script.scrap_channel import get_channel_stats
from script.scrap_videos import get_videos
from script.validate_scraping import validate_channels, validate_videos
from script.add_to_database import add_channels_to_database, add_videos_to_database
from exploration.insights import  channels_insight
app = FastAPI()

# Allow your frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"], # This is the default Vite port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "TubeHunter Backend is running!"}

@app.get("/api/get_top_channels_per_avg_video")
def get_top_channels():
    top_channels = channels_insight.get_top_channels_per_avg_video()
    
    return {"results": top_channels}