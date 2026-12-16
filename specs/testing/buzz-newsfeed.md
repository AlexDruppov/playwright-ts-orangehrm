# Buzz Newsfeed Test Plan

## Application Overview

Buzz currently displays a text composer, Post action, Share Photos/Video actions, sorting controls for most recent/liked/commented posts, and an empty-feed state. No Buzz tests exist. Create and clean up only posts owned by the test account and use a small fixture file for upload cases.

## Test Scenarios

### 1. Buzz Newsfeed

**Seed:** `tests/seed.spec.ts`

#### 1.1. Create and remove a text post

**File:** `tests/buzz/post-lifecycle.spec.ts`

**Steps:**
  1. Submit an empty post, then create a post with unique text.
    - expect: Empty content is rejected; the valid post appears in the feed with the signed-in author.
  2. Delete the test-owned post after confirming the action.
    - expect: The post is removed and unrelated feed items remain.

#### 1.2. Like and comment on a post

**File:** `tests/buzz/post-reactions.spec.ts`

**Steps:**
  1. Like a test-owned post and add a unique comment.
    - expect: The like state/count and comment are displayed.
  2. Remove the test comment or clean up the test post.
    - expect: The feed returns to its expected state.

#### 1.3. Switch feed sorting modes

**File:** `tests/buzz/feed-sorting.spec.ts`

**Steps:**
  1. Switch between Most Recent, Most Liked, and Most Commented Posts.
    - expect: The active feed mode changes and results or empty-state content correspond to that mode.

#### 1.4. Share supported photo and video media

**File:** `tests/buzz/media-post.spec.ts`

**Steps:**
  1. Upload a supported small image and then a supported video in separate test cases.
    - expect: The selected media is previewed and the published post displays the uploaded media.
