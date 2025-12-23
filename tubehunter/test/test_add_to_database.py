from script import add_channels_to_database, add_videos_to_database
if __name__ == "__main__":
    
    videos = [
    {
        "video_id": "j8Xfmd6ZSRc",
        "channel_id": "UC-VNJ2JBOkyUdx5xGcAIKOA",
        "title": "THE REASON YOU FEEL TEMPTATION #MOTIVATION #MINDSET #MOTIVATIONALSPEECH",
        "views": 9370,
        "likes": 0,
        "duration": 55,
        "published_at": "2025-12-20T08:51:35Z"
    },
    {
        "video_id": "dTCAcczo3cs",
        "channel_id": "UCX1xCT0cvnrMQW2tF73xBoQ",
        "title": "The Reason Why Ukraine 🇺🇦 Didn’t Get Frozen Russian Money 💰🇷🇺 But EU Tax Money 💸",
        "views": 11633,
        "likes": 0,
        "duration": 9,
        "published_at": "2025-12-20T19:08:49Z"
    },
    {
        "video_id": "DtAZINc27wg",
        "channel_id": "UCjlY8T3Nb6Fdhe-Ha1dTfOg",
        "title": "Show me the reason you have no money #cat #funny",
        "views": 1025,
        "likes": 0,
        "duration": 6,
        "published_at": "2025-12-20T19:32:39Z"
    },
    {
        "video_id": "g1F0K_4S39Y",
        "channel_id": "UCcbPQtclBJp_8se9a2t8AoA",
        "title": "The REAL Reason You're Depressed!!",
        "views": 25187,
        "likes": 0,
        "duration": 39,
        "published_at": "2025-12-19T22:30:22Z"
    }
]
    channels = [
    {
        "channel_id": "UC-VNJ2JBOkyUdx5xGcAIKOA",
        "channel_name": "Motivation Hub",
        "subscribers": 120000,
        "first_video_date": "2022-04-10T12:00:00Z",
        "totalVideos": 340
    },
    {
        "channel_id": "UCX1xCT0cvnrMQW2tF73xBoQ",
        "channel_name": "Global Politics Explained",
        "subscribers": 85000,
        "first_video_date": "2021-09-18T08:30:00Z",
        "totalVideos": 210
    },
    {
        "channel_id": "UCjlY8T3Nb6Fdhe-Ha1dTfOg",
        "channel_name": "Funny Cat Shorts",
        "subscribers": 4200,
        "first_video_date": "2024-01-05T16:45:00Z",
        "totalVideos": 27
    },
    {
        "channel_id": "UCcbPQtclBJp_8se9a2t8AoA",
        "channel_name": "Mental Health Talks",
        "subscribers": 9800,
        "first_video_date": "2023-06-22T19:10:00Z",
        "totalVideos": 64
    }
]
    add_channels_to_database(channels)
    add_videos_to_database(videos)