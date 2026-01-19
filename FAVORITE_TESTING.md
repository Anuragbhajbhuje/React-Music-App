<!-- # Favorite Feature Testing Guide

## Step 1: Start JSON Server
Open Command Prompt (CMD) and run:
```cmd
cd react-music-app
npm run server
```

You should see:
```
JSON Server started on PORT :3005
```

**Keep this terminal running!**

## Step 2: Start React App
Open a NEW Command Prompt and run:
```cmd
cd react-music-app
npm run dev
```

You should see:
```
Local: http://localhost:5173/
```

## Step 3: Test Favorite Feature

1. Open browser at http://localhost:5173/
2. Login with: Username: Admin, Password: Admin@123
3. You'll see song cards on Home page
4. Each card has a WHITE HEART (🤍) in top-right corner
5. Click the heart icon
6. Open browser console (Press F12) to see debug messages
7. Heart should turn RED (❤️)
8. Click "Favorites" in sidebar
9. The song should appear in Favorites page

## Troubleshooting

### If heart doesn't change color:
1. Check browser console (F12) for errors
2. Make sure JSON server is running on port 3005
3. Check Network tab in browser - should see PUT request to http://localhost:3005/songs/{id}

### If song doesn't appear in Favorites:
1. Check db.json file - isFavorite should be true for that song
2. Refresh the Favorites page
3. Check console for any errors

### Common Issues:
- **Port 3005 already in use**: Close other JSON server instances
- **CORS errors**: Make sure both servers are running
- **Network errors**: Check if JSON server is accessible at http://localhost:3005/songs

## Debug Console Messages
When you click the heart, you should see:
```
Favorite button clicked!
Current favorite status: false
Song ID: 1
New favorite status will be: true
Song updated successfully: {id: 1, title: "Kesariya", ..., isFavorite: true}
```

## Manual Database Check
Open `react-music-app/db.json` and check if `isFavorite` changed to `true` for the song you clicked. -->
