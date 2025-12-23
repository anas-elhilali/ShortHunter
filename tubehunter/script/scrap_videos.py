import requests
import os
from dotenv import load_dotenv
from datetime import datetime, timedelta, timezone
import isodate

load_dotenv()

YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY")

# parsing iso formats to duration (seconds)
def iso_to_seconds(duration:str)-> int: 
    """turn iso formats into seconds format"""
    if not duration:
        return 0
    else:
        return int(isodate.parse_duration(duration).total_seconds())
    
# get videos
def get_videos(keyword:str, region:str, language:str, publish_time:int):
    """"get videos list based on kayword, region, publish time and language"""
    
    published_after = (datetime.now(timezone.utc) - timedelta(days=publish_time)).isoformat() # video that published after a given period
    
    url = "https://www.googleapis.com/youtube/v3/search" 
    params = {
        "part" : "snippet",
        "q" : f"{keyword}",
        "type" : "video",
        "publishedAfter" : published_after,
        "maxResults" : 50,
        "regionCode" : region,
        "relevanceLanguage": language,
        "videoDuration": "short",
        "key": YOUTUBE_API_KEY
    }
    
    res = requests.get(url, params=params, timeout=10)
    res.raise_for_status()
    data = res.json()
    
    videos = []
    for item in data['items']:
        video_id = item['id']['videoId']
        snippet = item['snippet']
        
        videos.append({
            "video_id": video_id,
            "channel_id": snippet["channelId"], 
            "title": snippet["title"],
            "published_at": snippet.get("publishedAt", "")
        })
    video_ids = [video["video_id"] for video in videos]
    id_str = ','.join(video_ids)
    
    url_videos = "https://www.googleapis.com/youtube/v3/videos"
    
    params_videos = {
        "part" : "statistics,contentDetails",
        "id" : id_str,
        "key" : YOUTUBE_API_KEY
    }
    
    res_search = requests.get(url_videos, params=params_videos, timeout=10)
    res_search.raise_for_status()
    
    videos_json = res_search.json()
    videos_stats = {}
    for item in videos_json['items']:
        videos_stats[item['id']] = {
            "views": int(item["statistics"].get("viewCount", 0)),
            "likes": int(item["statistics"].get("likeCount", 0)),
            "duration": item["contentDetails"]["duration"]
        }
    for v in videos:
        stats = videos_stats.get(v["video_id"], {})
        v["views"] = stats.get("views", 0)
        v["likes"] = stats.get("likes", 0)
        duration = stats.get("duration", 0)
        v["duration"] = (
        isodate.parse_duration(duration).total_seconds()
        if duration else None
        )
    
    return videos