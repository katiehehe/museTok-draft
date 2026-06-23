# musetok PRD (revised 6/22)

## Purpose

- Allow singers who perform with accompaniment (not production-grade music yet) to share their content, and allow new singers to learn how to play songs quickly and from a variety of creators.
- Singing with guitar and keyboard will likely be popular.
- Creators should also be able to share tips, struggles, and the overall experience of learning how to create music.

## MVP scope at a glance

A **mobile-responsive web app** (vertical, phone-width layout that works in mobile browsers), launching **13+**, where creators **upload** tagged performance videos, viewers discover them by **faceted search**, and people **follow, like, and comment**. Native mobile app and in-app recording come later.

**Definition of done:** A creator can sign up, upload a video, tag it (instrument / vocal range / difficulty / song), and have it appear in the feed and in search; a viewer can find it by instrument, watch it, like/comment, and follow the creator.

## To consume content

- Watch videos in a scrollable, mobile-first feed
    - Like, comment, share
- Search / discovery
    - Faceted search by instrument, vocal range, difficulty level, creator, and song
    - Browse by tag (e.g. "all beginner guitar")

## To create content

- Creators **upload a pre-recorded video file** (in-app recording deferred to the native app)
- At upload, the creator adds metadata that powers search:
    - Instrument(s) — e.g. guitar, keyboard, voice-only
    - Vocal range — e.g. soprano, alto, tenor, bass
    - Difficulty level — e.g. beginner / intermediate / advanced
    - Song title and key (optional)
    - Title + description, where they can share tips and struggles
- Upload pipeline: file goes to the video service, which transcodes it and returns a streaming URL + auto-generated thumbnail; metadata is written to the database and synced to the search index.

## To connect with creators they like

- People have profiles
    - Log in / sign up
    - Follow and unfollow each other
    - Profile shows the creator's videos and follower count

## Rough data model

- **users**: id, displayName, bio, avatarUrl, followerCount, createdAt
- **videos**: id, creatorId, videoUrl, thumbnailUrl, title, description, instrument[], vocalRange, difficulty, song, key, likeCount, commentCount, createdAt
- **comments**: id, videoId, authorId, text, createdAt
- **likes**: id, videoId, userId, createdAt
- **follows**: id, followerId, followedId, createdAt

## Features to NOT include yet

- AI recommendation features
- Direct messaging
- Live streaming
- Monetization tools
- In-app video recording (web)
- Under-13 accounts (see audience note below)

## Audience & safety

- **Launch is 13+.** The younger personas below are part of the long-term vision, not launch-day users.
- Reason: allowing under-13s to post videos of themselves and follow strangers triggers significant legal and safety obligations (COPPA, parental consent, age-appropriate design rules) that an MVP with no moderation can't meet.
- Build the basics of a **report-and-review queue** and **age-gating** while the user base is small, before opening up to younger users.

## User personas

- As a middle school music enthusiast (13+), I want to learn different songs to sing to the piano so that I can create my own content.
- As a person in my late 20s, I want to pick up a new hobby and learn an instrument so that I can fill my free time.
- As an experienced creator, I want to share my journey with music so that I can inspire others and make learning easier.
- *(Future)* As a young elementary schooler, I want to listen to music I like so that I'm not bored.

## Tech stack

**Front end**
- React scaffold via Vite (mobile-responsive layout)
- TanStack Query (React Query) for data fetching/caching

**Backend / platform (Firebase)**
- Firebase Authentication — login + ownership of the follow graph
- Firestore — social graph and all metadata (users, videos, comments, likes, follows)
- Firebase Storage — staging bucket for raw uploads
- Firebase Cloud Functions — server logic (e.g. sync new videos to search, update counts)
- Firebase Hosting + Firebase CLI
- Node runtime

**Video layer (new — Firebase is not a video pipeline)**
- Mux *or* Cloudflare Stream — handles transcoding, adaptive streaming, and auto thumbnails

**Search (new — Firestore can't do faceted search)**
- Algolia (easy Firebase sync, fits the instrument/range/difficulty facets) — or self-hosted Typesense/Meilisearch for lower cost at scale

**Analytics (new — to tell if the MVP works)**
- PostHog or Firebase Analytics

## Later (post-MVP)

- Native mobile app via React Native / Expo
- In-app recording (reliable camera APIs on native)
- Moderation tooling and onboarding younger users
- AI recommendations, DMs, live streaming, monetization
