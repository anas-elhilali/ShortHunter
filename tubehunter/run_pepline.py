from script.scrap_channel import get_channel_stats
from script.scrap_videos import get_videos
from script.validate_scraping import validate_channels, validate_videos
from script.add_to_database import add_channels_to_database, add_videos_to_database

def run_pipeline(keyword, region, language, publish_time=30):
    
    videos = get_videos(keyword, region, language, publish_time)
    validated_videos = validate_videos(videos)

    
    channels_ids = list({video["channel_id"] for video in validated_videos})
    channels, channel_videos = get_channel_stats(channels_ids)
    
    
    validated_channels_videos = validate_videos(channel_videos)
    validated_channels = validate_channels(channels)
    
    add_videos_to_database(validated_videos)
    add_videos_to_database(validated_channels_videos)
    add_channels_to_database(validated_channels)
def run_for_keywords(keywords, region, language, publish_time=30):
    for kw in keywords:
        print(f"▶ Running pipeline for: {kw}")
        run_pipeline(
            keyword=kw,
            region=region,
            language=language,
            publish_time=publish_time
        )

if __name__ == "__main__":
    KEYWORDS = [
    # "cats",
    # "batman",
    # "did you know",
    # "why this",
    # "how to",
    # "should you",
    # "suprising",
    # "did   know",
    # "history",
    # "america",
    # "finance",
    # "forest"
    # "why you should",
    # "why you shouldn’t",
    # "how this works"
#     "how it really works",
#     "how they did it",
#     "how they failed",
#     "how they won",
#     "this problem",
#     "common mistake",
#     "most people do wrong",
#     "stop doing this",
#    " you should stop",
#    " you should start"
   

]
    Mystery_keywords = [
        "the dark side",
        "the scary truth",
        "the most dangerous",
        "the biggest lie",
        "the hidden truth",
        "this was a mistake",
        "this should be illegal",
        "why nobody warned you"
    ]
    Money_Keywords=[
        "money facts",
        "how money works",
        "economy explained",
        "rich people facts",
        "hidden economy",
        "why this failed",
        "business mistakes",
        "power facts"
    ]
    Psychology_keywords = [
        "psychology facts",
        "human behavior",
        "your brain",
        "why humans",
        "mind tricks",
        "mental habits",
        "why people do this",
        "brain facts"

    ]
    Science_keyword = [
        "science facts",
        "space facts",
        "physics explained",
        "this experiment",
        "science mistakes",
        "crazy science",
        "space mysteries",
        "astronomy facts",
        "how the universe",
        "this discovery"
    ]
    Geo_Keywords = [
        "geography facts",
        "country facts",
        "world facts",
        "borders explained",
        "maps explained",
        "why this country",
        "strange places",
        "hidden places",
        "cities you didn’t know",
        "why this place exists",
        "geopolitics explained"
    ]
    History_keyword = [
        "history facts",
        "untold history",
        "forgotten history",
        "ancient history",
        "this moment in history",
        "historical mistakes",
        "history explained",
        "lost civilizations",
        "ancient secrets",
        "dark history",
        "true history"

    ]
    # --- HIGH RETENTION & VIRAL STORYTELLING ---
# These niches rely on "The Reveal" to keep people watching 100% of the video.

    True_Crime_Macabre = [
        "case cracked",
        "last seen footage",
        "unsolved mystery explained",
        "disturbing 911 calls",
        "criminal psychology",
        "prison facts",
        "interrogation analysis",
        "solved cold cases",
        "dumbest criminals",
        "scary dashcam",
        "forensic secrets"
    ]

    Gaming_Lore_Secrets = [
        "gaming easter eggs",
        "deleted game content",
        "speedrun history",
        "video game logic",
        "scary gaming theories",
        "out of bounds secrets",
        "NPC behavior",
        "rare items gaming",
        "console wars history",
        "gaming creepypasta",
        "evolution of graphics"
    ]

    # --- HIGH CPM (MONEY & BUSINESS) ---
    # Advertisers pay 5x-10x more for these viewers. 
    # The focus here is on "Specific Actionable Advice" rather than generic "rich people" quotes.

    Productivity_Self_Improvement = [
        "monk mode",
        "dopamine detox",
        "stoic rules for life",
        "study hacks for students",
        "productivity apps",
        "morning routine success",
        "habits that changed my life",
        "journaling ideas",
        "how to stop procrastinating",
        "social skills tips",
        "body language tricks"
    ]

    # --- VISUAL & SATISFYING (GLOBAL APPEAL) ---
    # These require almost no language barrier and can go viral globally.

    Satisfying_Visuals = [
        "deep cleaning rugs",
        "laser cleaning",
        "pressure washing porn",
        "restoration videos",
        "woodworking joints",
        "cake decorating ideas",
        "calligraphy writing",
        "pottery making",
        "hydraulic press",
        "shredding machine",
        "macro photography"
    ]

    # --- "EDUTAINMENT" (SMART SHORTS) ---
    # These target the "I want to feel smart" demographic.

    Tech_AI_Tools = [
        "ai tools you need",
        "chatgpt prompts",
        "websites that feel illegal",
        "useful websites for students",
        "computer shortcuts",
        "excel tips and tricks",
        "iphone hidden features",
        "android customization",
        "future tech concepts",
        "robotics updates"
    ]

    Survival_Prepping = [
        "urban survival tips",
        "camping hacks",
        "prepping for beginners",
        "edc gear (every day carry)",
        "survival knots",
        "wild food foraging",
        "tiny home living",
        "off grid skills",
        "first aid hacks",
        "self defense tips"
    ]

    # --- BONUS: VIRAL HOOKS (SEARCH THESE TO FIND VIRAL FORMATS) ---
    # Searching these phrases often reveals the highest performing videos in ANY niche.
    Viral_Hooks_Search = [
        "i tried this so you dont have to",
        "what they dont tell you about",
        "stop doing this",
        "3 things i wish i knew",
        "why you are poor",
        "the dark truth about",
        "hidden meaning of",
        "banned in this country",
        "worth the hype",
        "cheapest vs most expensive"
    ]
    run_for_keywords(Viral_Hooks_Search, "US", "en", 30)