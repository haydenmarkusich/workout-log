# Workout log

A phone-first strength training tracker that I use at the gym. It walks through a session one exercise at a time, suggests when to go up in weight, flags new personal records as sets are logged, and runs my abs routine on an interval timer.

**Try it:** [haydenmarkusich.github.io/workout-log](https://haydenmarkusich.github.io/workout-log/) (on a phone, add it to your Home Screen for the full-screen app).

I built it with [Claude Code](https://claude.com/claude-code) to get hands-on with AI-assisted development. I made the product decisions, tested it in real workouts, and iterated on feedback from friends and family.

## Features

**Logging**
- One exercise per screen, with large plus and minus buttons for weight and reps, so it can be used mid-set
- Training days load in one tap (Chest & Bicep, Back & Tricep, Legs & Shoulders by default) and are fully editable in the app: rename, add or delete days, add, reorder or remove exercises
- Two set styles: 2 sets to failure (default) or 3 sets × 10 reps
- Change the order of exercises during a workout or in a saved one, and save any workout as your default for that day
- Drop sets: turn any set into a drop set, before or after logging it, and log each lighter weight
- Supersets: link two exercises and logging a set jumps to the other one, resting only after both
- Rest timer that starts when you log a set, beeps when it's over, and stays correct if the phone locks; each exercise can have its own rest time
- Mark a set as easy, hard or failure; the marks shape the next weight suggestion
- Typo check: log 1350 instead of 135 and it asks first, with a one-tap fix. It covers weight, reps, tested maxes and body weight
- Pull-ups, dips and push-ups take added weight (+25) or assistance (−40), and your logged body weight counts toward weight lifted and estimated maxes
- Plate calculator that draws what to load on each side of the bar, with warm-up sets worked out from your weight
- Swap an exercise mid-workout when a machine is taken; sets already logged are kept
- Short on time: pick how many minutes you have and it trims the workout, keeping the big lifts
- Something hurts: mark a sore spot and exercises that load it are swapped or left out until you say it's better (general guidance, not medical advice)
- My equipment: pick what you have, and swaps, new exercises, programs and the coach stick to it
- Notes that stick to an exercise, such as seat height or grip
- Every muscle is split into parts, such as upper, mid and lower chest: browse exercises by part, and change which part an exercise counts for
- Search across every exercise when adding one
- Form tips for every exercise that has a drawing: what to do and what to watch out for
- Hold timer for planks, wall sits and other timed holds
- Cardio with time, distance and pace
- Share a training day as a link that others can add to their own app
- Exit a workout at any time; if anything is logged it asks first, and either way you can undo
- Weights fill in from last time, and "last time" results are shown on every exercise
- Automatic workout timer, plus a field for calories from a smartwatch

**Getting stronger**
- Five ready-made programs that set up your days, sets and reps and say what each week is for; your own days come back when you stop
- Program builder: make your own with your days, main lifts, and sets and reps for each week
- Weekly schedule: plan which day you train what, with reminders through your phone's calendar
- Max test guide: walks you through the warm-ups, rests and jumps to a new one-rep max, then saves it
- Strength levels for the bench press, squat, deadlift and overhead press at your body weight, based on [Strength Level](https://strengthlevel.com/strength-standards) (hidden until you turn it on)
- Recovery map: a rough estimate of which muscles are ready to train again
- Stuck lift alerts: when a lift hasn't moved for weeks, it offers ways to get past it
- Weekly sets per muscle against targets you can change, with a count for each part
- Skipped muscles: when a part you'd expect to train, such as lower chest, goes two weeks without work, it suggests an exercise and adds it to the right day in one tap
- Progressive overload: when you hit your rep goal at a weight, the next session suggests and pre-fills a heavier weight, a bigger jump if every set was marked easy, and a lighter one after failing below the goal twice
- Easy weeks: after 6, 7 or 8 weeks of training in a row (8 by default) it offers a lighter week, then picks up where you left off
- Time off: mark a vacation or sick week and your streak and program wait for you, and the first workout back starts 10 to 20% lighter
- Strength goals with an optional date, a goal line on the chart, and an estimate of when you'll get there
- Body weight and body measurements, each with a chart
- Live personal records: logging a set that beats your heaviest weight, best reps at a weight, or best estimated max shows "New best!" immediately
- PRs tab with heaviest set, estimated one-rep max, and tested one-rep maxes you can enter by hand
- Weekly goal with a streak, and milestones for workouts, sets, weight lifted and streaks
- Progress overview: this week against last week, a front-and-back muscle map of the last 7 days, and weight lifted per week
- Cardio charts for time, distance and pace, with best times
- Progress charts per exercise for weight, reps, estimated max or volume, and an overview of how much every lift has changed

**Abs, warm-ups and stretches**
- Abs interval timer: 8 named exercises, 30 seconds each by default, a 3-second "get in position" buffer, and a break after every two
- More ab routines to pick from, your own ones, and your own work time
- Guided warm-ups and stretches matched to the muscles of the day, with a short how-to for each move, read out loud like the abs timer
- An animated drawing for every warm-up move and stretch
- Break length of 10 to 30 seconds, and a choice to keep going or pause after each break
- Reads the next exercise out loud so you don't have to look at your phone (can be turned off)
- An animated drawing of the current exercise, or the next one during a break
- Beeps for the last three seconds and at every change; finishing marks abs as done for that workout

**Everything else**
- Choose which buttons show on the start screen; the rest sit under More options
- Simple mode: only logging, the rest timer and history, for anyone who wants less on the screen
- Month calendar of training days; tap an empty day to log a workout you missed
- Share any workout as a picture, and a monthly or yearly recap too
- Backup and restore as a file (restoring only adds what is missing), and a spreadsheet export
- Opens and logs without a connection on the GitHub Pages copy
- History with search, muscle-group filters, edit, repeat and delete with undo
- Suggests which day is up next based on the last workout
- lb or kg, converted correctly across workouts logged in either
- A photo-led design with motion throughout and a workout-complete summary; animations switch off when the phone is set to reduce motion
- Twenty-five color schemes, which can follow the phone's light or dark mode, and eight layouts built on photos: Pro, Reel with swipeable cards, Poster with huge type, Glass with the photo behind everything, Slim with small thumbnails, Tiles with everything in rounded blocks, Scoreboard with giant lit numbers, Magazine with serif headlines

**Only in the Claude artifact**
- Coach: Claude reads your logged training and answers questions about it, using your own Claude account and only when you tap. It can also build your next workout from it, for the time you have
- Friends leaderboard: opt in with a nickname to compare days trained, streaks and weight lifted. It works for people invited to edit the artifact and members of the owner's Claude organization
- Monthly challenge on that board, such as most days trained or most cardio minutes, with last month's winner

## How it's built

- **One main file.** `index.html` holds the HTML, CSS and plain JavaScript, `voice.mp3` holds the recorded exercise names for the abs timer, and `voice-warm.mp3` holds the ones for warm-ups and stretches. `photos/` holds the gym photos, in the public domain, from rawpixel, [WordPress Photos](https://wordpress.org/photos/photo/151654b0ae/) (shoulders) and Wikimedia Commons ([chest](https://commons.wikimedia.org/wiki/File:Bench_press,_deadlift_competition_strengthens_bonds,_muscles_(4112612).jpg), [arms](https://commons.wikimedia.org/wiki/File:BicepsFromSIte.jpg)). The legs photo is by [Nenad Stojkovic](https://www.flickr.com/photos/nenadstojkovic/48937505313), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), cropped and made black and white. `moves/` holds the animated exercise drawings: by [Everkinetic](https://github.com/everkinetic/data), [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/) (some from Wikimedia Commons under 3.0), with the start and end positions combined, recolored and animated (face pull, hanging leg raise, Russian twist, sit-up, dead bug, in and out crunch, leg flutters, starfish crunch, toe taps, hip dips, plank and wrist curl are assembled from parts of several Everkinetic drawings) here. The adapted drawings are under the same license. The warm-up and stretch figures were drawn for this app. There is no framework, build step or dependency apart from Google Fonts.
- **Storage.** It runs as a Claude artifact and saves each person's workouts, training days and maxes privately to their account through the artifact runtime's database. Opened anywhere else, it falls back to saving in the browser.
- **Offline.** `sw.js` keeps a copy of the app for the GitHub Pages version. The page is always fetched from the network first, so updates are never held back; if the connection takes more than 2.5 seconds, the saved copy opens instead and the update is ready next time.
- **Nothing lost mid-workout.** The workout in progress is saved on every change, so a reload or a locked phone doesn't lose sets.
- **Accurate timers.** The abs timer counts down from timestamps rather than ticking a counter, so it stays correct when the phone sleeps.
- **Estimated one-rep max** uses the Epley formula: weight × (1 + reps / 30). For pull-ups, dips and similar moves it includes body weight and shows how much you could add.

## Running it

- **GitHub Pages:** the link above. Workouts save in that browser only.
- **Locally:** download the repository and open `index.html` in a browser.
- **Claude artifact:** my own copy runs inside Claude, where workouts sync across my devices through my account.

## What's next

- A native iPhone app that reads workout time and calories from Apple Watch through HealthKit
