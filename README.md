# Satz

Minimalist offline gym log for the Mudita Kompakt and other E Ink phones.

*Satz* is German for a set at the gym. It is also the word for typesetting, which suits an E Ink screen.

![Workout, routine, exercise and history screens](docs/screens.png)

> **100% clauded.** All code, exercise texts and this README were written by Claude, Anthropic's AI model. A human came up with the idea, made the decisions and asked for a nicer beep. Read the code before you trust it, and please report bugs.

## Features

- **Last time, right next to today:** every set shows what you lifted last time and is filled in for you.
- **168 exercises:** barbell, dumbbell, machine, cable, bodyweight, kettlebell and band, each with instructions and primary and secondary muscles. You can add your own.
- **Assisted exercises:** for assisted pull-ups and dips, less help counts as progress.
- **Routines:** build, reorder and start them. Push, Pull and Legs are included.
- **Rest timer:** one soft tone and one vibration, designed to work with the screen off.
- **History:** past workouts, all sets per exercise, best set and a simple line chart.
- **German and English:** switch in Settings. Exercise names are English, and search understands German too.
- **Offline:** no account, no ads, no tracking and no internet permission.

## Made for E Ink

Pure black on white, no animations and large buttons. Long lists turn pages. The countdown updates every ten seconds and only counts single seconds at the end, to reduce flicker.

## Install on the Mudita Kompakt

1. Download the APK from **Releases**.
2. Connect the phone and open Mudita Center.
3. Go to **Manage Files > App installers**, add the APK and install it.
4. In Satz, open **Settings > Background timer** and tap **Allow**.

If the rest signal stays silent with the screen off, search for "DuraSpeed" in the phone's settings and exclude Satz there.

Satz needs Android 6 or newer. Mudita does not support sideloaded apps, so you install it at your own risk.

## Backup

**Settings > Back up now** writes `Documents/Satz-Backup.txt`. The top is a readable log, the end holds the data for restoring. Copy it to your computer over USB.

## Build

The interface is plain HTML, CSS and JavaScript in `web/`, with no dependencies. A small Java shell in `apk/` adds storage, the timer and backups.

- **Try it in a browser:** open `web/index.html`. It starts with sample data.
- **Build the APK:** run `apk/build.sh` on Debian or Ubuntu. The required packages are listed at the top of the script.

An APK you sign with your own key cannot update the one from Releases. Back up first, then uninstall and reinstall.

## Not affiliated with Mudita

This is an independent hobby project. It is not made, endorsed or supported by Mudita. Mudita and Kompakt are names of their respective owner.

The exercise descriptions are general information, not medical or training advice.

## License

[MIT](LICENSE)
