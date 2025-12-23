from datetime import datetime
import requests
import os
from dotenv import load_dotenv
import isodate

load_dotenv()
def chunk_list(lst, size=50):
    for i in range(0, len(lst), size):
        yield lst[i:i + size]
YOUTUBE_API_KEY = os.getenv("YOUTUBE_API_KEY")
# get channels with there videos
def get_channel_stats(channels_ids):
    """"get channels list based """
    url_channels = "https://www.googleapis.com/youtube/v3/channels"
    channels_params = {
        "part" : "snippet,statistics,contentDetails",
        "id" : channels_ids,
        "key" : YOUTUBE_API_KEY
    }
    channels_res = requests.get(url_channels, params=channels_params, timeout=10)
    channels_res.raise_for_status()
    
    channel_data = channels_res.json()
    
    channel_stats = []
    for item in channel_data['items']:
         channel_stats.append({
             "channel_id" : item['id'],
             "channel_name" : item['snippet']['title'],
             "subscribers": int(item["statistics"].get("subscriberCount", 0)),
             "totalVideos": int(item['statistics'].get("videoCount", 0)),
             "channelPlaylist": item['contentDetails']['relatedPlaylists'].get("uploads")
         })

    channels_videos = []
    for channel in channel_stats:
        channel_id = channel["channel_id"]
        channel_playlist_id = channel["channelPlaylist"]
        if not channel_playlist_id:
            continue
        channel_videos_url = "https://www.googleapis.com/youtube/v3/playlistItems"
        MAX_VIDEOS = 100
        videos_collected = 0
        next_page_token = None
        last_page_items = None

        while True:
            playlist_params = {
                "part" : "snippet,contentDetails",
                "playlistId": channel_playlist_id,
                "maxResults": 50,
                "pageToken": next_page_token,
                "key": YOUTUBE_API_KEY
            }
            res_palylist = requests.get(channel_videos_url, params=playlist_params, timeout=10 )
            res_palylist.raise_for_status()
            
            playlist_data = res_palylist.json()
            for item in playlist_data['items']:
                if "videoId" not in item["contentDetails"]:
                    continue
                video_id = item['contentDetails']['videoId']
                snippet = item['snippet']
                
                channels_videos.append({
                    "video_id" : video_id,
                    "channel_id" : channel_id,
                    "title": snippet["title"],
                    "published_at": snippet.get("publishedAt", "")  
                })
                videos_collected += 1
                if videos_collected >= MAX_VIDEOS:
                    break
            
            last_page_items = playlist_data["items"]        
            next_page_token = playlist_data.get("nextPageToken")
            if videos_collected >= MAX_VIDEOS:
                break
            if not next_page_token:
                 break
        if channel["totalVideos"] <= MAX_VIDEOS and last_page_items:
            first_video = last_page_items[-1]
            if "videoId" in first_video["contentDetails"]:
                first_video_date = first_video["snippet"]["publishedAt"]

                # store it on the channel
                channel["first_video_date"] = datetime.fromisoformat(
                                                first_video_date.replace("Z", "+00:00"))
        else:
            channel["first_video_date"] = None
    channel_videos_ids = list(
    {v["video_id"] for v in channels_videos}
    )
    channels_videos_stats = {}
    for batch in chunk_list(channel_videos_ids, 50):
        channels_videos_params = {
            "part": "statistics,contentDetails",
            "id": ",".join(batch),
            "key": YOUTUBE_API_KEY
        }

        res = requests.get(
            "https://www.googleapis.com/youtube/v3/videos",
            params=channels_videos_params,
            timeout=10
        )
        res.raise_for_status()
        data = res.json()

        for item in data["items"]:
            channels_videos_stats[item["id"]] = {
                "views": int(item["statistics"].get("viewCount", 0)),
                "likes": int(item["statistics"].get("likeCount", 0)),
                "duration": item.get("contentDetails", {}).get("duration")
            }
    for v in channels_videos:
        stats = channels_videos_stats.get(v["video_id"], {})
        v["views"] = stats.get("views", 0)
        v["likes"] = stats.get("likes", 0)
        duration = stats.get("duration")
        v["duration"] = (
        isodate.parse_duration(duration).total_seconds()
        if duration else None
        )
    return channel_stats, channels_videos