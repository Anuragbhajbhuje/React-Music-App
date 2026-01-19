# Songs Folder

This folder is where you should place your audio files for the music app.

## How to add songs:

1. Place your MP3, WAV, or OGG audio files in this folder
2. In the app, use the path format: `/songs/your-filename.mp3`
3. Make sure the filename matches exactly (case-sensitive)

## Supported formats:
- MP3 (.mp3) - Recommended
- WAV (.wav) 
- OGG (.ogg)
- M4A (.m4a)
- AAC (.aac)

## Example:
If you have a file called `my-song.mp3` in this folder, use `/songs/my-song.mp3` as the audio URL in the app.

## For External URLs:
- Use direct links to audio files (ending with .mp3, .wav, etc.)
- Avoid streaming service links (YouTube, Spotify, etc.) as they won't work
- Free audio hosting services like Internet Archive or direct file hosting work best
- Example working external URL: `https://www.soundjay.com/misc/sounds/bell-ringing-05.wav`

## Image URLs:
- Use direct image links (ending with .jpg, .png, .webp, etc.)
- Unsplash URLs work well: `https://images.unsplash.com/photo-ID?w=300&h=300&fit=crop`
- Make sure the URL points directly to an image file

## Troubleshooting:
- If images don't load: Check if the URL is a direct image link
- If audio doesn't play: Ensure it's a direct audio file link or local file in this folder
- CORS errors: Use CORS-enabled hosting or local files