

import html


def validate_videos(videos):
    cleaned_videos = []

    for v in videos:
        # 1. Required fields
        if not v.get("video_id"):
            continue
        if not v.get("channel_id"):
            continue

        # 2. Normalize types (safe defaults)
        try:
            v["views"] = int(v.get("views", 0))
            v["likes"] = int(v.get("likes", 0))
            v["duration"] = int(v.get("duration", 0))
        except (ValueError, TypeError):
            continue  # corrupted numeric data

        # 3. Normalize strings
        v["title"] = html.unescape(v["title"])
        v["published_at"] = v.get("published_at") or None

        cleaned_videos.append(v)

    return cleaned_videos

def validate_channels(channels):
    cleaned_channels = []
    
    for c in channels:
        if not c.get("channel_id"):
            continue
        try:
            c["subscribers"] = int(c.get("subscribers", 0))
            c["totalVideos"] = int(c.get("totalVideos", 0))
        except (ValueError, TypeError):
            continue
        c["channel_name"] = str(c.get("channel_name", "")).strip()
        c["first_video_date"] = c.get("first_video_date") or None
        
        cleaned_channels.append(c)
            
    return cleaned_channels
