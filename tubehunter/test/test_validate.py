from script import validate_channels, validate_videos
from script import get_videos
if __name__ == "__main__":
    videos = get_videos("the reason you", "US", "en", 2)
    i = 1
    test_examples = 4
    print("before validating")
    for v in videos:
        print(f"video {v['title']}: \n")
        print(f"         views: {v['views']}")
        print(f"         date: {v['published_at']}")
        print(f"         duration: {v['duration']}")
        print(f"         channel_id: {v['channel_id']}")
        print(f"         video_id: {v['video_id']}")
        print(f"         url: https://www.youtube.com/watch?v={v['video_id']}")

        if i == test_examples:
            break
        i = i+1
    i = 1
    validated_videos = validate_videos(videos)
    print("after validating")
    for v in validated_videos:
        print(f"video {v['title']}: \n")
        print(f"         views: {v['views']}")
        print(f"         date: {v['published_at']}")
        print(f"         duration: {v['duration']}")
        print(f"         channel_id: {v['channel_id']}")
        print(f"         video_id: {v['video_id']}")
        print(f"         url: https://www.youtube.com/watch?v={v['video_id']}")

        if i == test_examples:
            break
        i = i+1
